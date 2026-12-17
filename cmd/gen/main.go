package main

import (
	"bytes"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"text/template"
)

// --- Minimal Swagger 2.0 Schema Types ---

type SwaggerSpec struct {
	Paths       map[string]map[string]Operation `json:"paths"`
	Definitions map[string]Schema               `json:"definitions"`
}

type Operation struct {
	Tags        []string            `json:"tags"`
	OperationID string              `json:"operationId"`
	Summary     string              `json:"summary"`
	Description string              `json:"description"`
	Deprecated  bool                `json:"deprecated"`
	Parameters  []Parameter         `json:"parameters"`
	Responses   map[string]Response `json:"responses"`
}

type Parameter struct {
	Name        string  `json:"name"`
	In          string  `json:"in"` // "path", "query", "body", "header"
	Required    bool    `json:"required"`
	Type        string  `json:"type"`
	Format      string  `json:"format"`
	Description string  `json:"description"`
	Enum        []any   `json:"enum"`
	Default     any     `json:"default"`
	Schema      *Schema `json:"schema"`
	Items       *Items  `json:"items"`
}

type Response struct {
	Description string  `json:"description"`
	Schema      *Schema `json:"schema"`
}

type Schema struct {
	Ref                  string                `json:"$ref"`
	Type                 string                `json:"type"`
	Format               string                `json:"format"`
	Description          string                `json:"description"`
	Default              any                   `json:"default"`
	ReadOnly             bool                  `json:"readOnly"`
	Minimum              *float64              `json:"minimum"`
	Maximum              *float64              `json:"maximum"`
	Items                *Schema               `json:"items"`
	Properties           map[string]Schema     `json:"properties"`
	Required             []string              `json:"required"`
	AdditionalProperties *AdditionalProperties `json:"additionalProperties"`
	AllOf                []Schema              `json:"allOf"`
	Enum                 []any                 `json:"enum"`
}

// AdditionalProperties handles Swagger 2.0 additionalProperties which can be
// either a boolean or a Schema object.
type AdditionalProperties struct {
	Schema *Schema
}

func (a *AdditionalProperties) UnmarshalJSON(data []byte) error {
	var b bool
	if err := json.Unmarshal(data, &b); err == nil {
		return nil
	}
	var s Schema
	if err := json.Unmarshal(data, &s); err != nil {
		return err
	}
	a.Schema = &s
	return nil
}

type Items struct {
	Type   string `json:"type"`
	Format string `json:"format"`
	Ref    string `json:"$ref"`
	Enum   []any  `json:"enum"`
}

// --- Intermediate Model for JS + DTS Templates ---

type PagedData struct {
	FuncName           string
	PageNumberRequired bool
	HasPageCount       bool
	HasPageNumberField bool
	EntitiesTSType     string // e.g. "User[]" or "unknown[]"
}

type ParamData struct {
	JSName   string
	WireName string
	TSType   string
	IsArray  bool
	Required bool
	DocLines []string
}

type OptionFieldData struct {
	Kind     string // "query" or "header"
	JSName   string
	WireName string
	TSType   string
	IsArray  bool
	DocLines []string
}

type EndpointData struct {
	FuncName            string
	Method              string
	Path                string
	PathParams          []ParamData
	RequiredQueryParams []ParamData
	OptionFields        []OptionFieldData
	HasBody             bool
	BodyTSType          string
	BodyDoc             []string
	HasReturn           bool
	ReturnRefName       string
	ReturnTSType        string
	ReturnDoc           []string
	DocLines            []string
	Deprecated          bool
	Paged               *PagedData
}

type TSPropertyData struct {
	Name     string
	Optional bool
	TSType   string
	DocLines []string
}

type TSInterfaceData struct {
	Name       string
	DocLines   []string
	Properties []TSPropertyData
}

type ModuleData struct {
	ModuleName string
	Endpoints  []EndpointData
	Interfaces []TSInterfaceData
}

func main() {
	specPath := flag.String("spec", "swagger.json", "path to Genesys Cloud swagger.json")
	outDir := flag.String("out", "./dist", "output directory for generated JS SDK")
	tagsCSV := flag.String("tags", "", "comma-separated Swagger tags to generate (empty = all)")
	flag.Parse()

	raw, err := os.ReadFile(*specPath)
	if err != nil {
		fatalf("read spec: %v", err)
	}

	var spec SwaggerSpec
	if err := json.Unmarshal(raw, &spec); err != nil {
		fatalf("parse spec: %v", err)
	}

	allowedTags := parseTagFilter(*tagsCSV)

	if err := os.MkdirAll(*outDir, 0o755); err != nil {
		fatalf("mkdir out: %v", err)
	}

	if err := os.WriteFile(filepath.Join(*outDir, "client.js"), []byte(clientJSSource), 0o644); err != nil {
		fatalf("write client.js: %v", err)
	}
	if err := os.WriteFile(filepath.Join(*outDir, "client.d.ts"), []byte(clientDTSSource), 0o644); err != nil {
		fatalf("write client.d.ts: %v", err)
	}

	opsByTag := make(map[string][]EndpointData)
	refsByTag := make(map[string]map[string]bool)

	paths := make([]string, 0, len(spec.Paths))
	for path := range spec.Paths {
		paths = append(paths, path)
	}
	sort.Strings(paths)

	for _, path := range paths {
		methods := spec.Paths[path]
		methodNames := make([]string, 0, len(methods))
		for method := range methods {
			methodNames = append(methodNames, method)
		}
		sort.Strings(methodNames)

		for _, method := range methodNames {
			op := methods[method]
			httpMethod := strings.ToUpper(method)
			if !isHTTPMethod(httpMethod) {
				continue
			}

			tag := "default"
			if len(op.Tags) > 0 {
				tag = op.Tags[0]
			}
			if len(allowedTags) > 0 && !allowedTags[strings.ToLower(tag)] {
				continue
			}

			modName := sanitizeModuleName(tag)
			if refsByTag[modName] == nil {
				refsByTag[modName] = make(map[string]bool)
			}

			ep, usedDefs := buildEndpoint(httpMethod, path, op, spec.Definitions)
			opsByTag[modName] = append(opsByTag[modName], ep)
			for defName := range usedDefs {
				refsByTag[modName][defName] = true
			}
		}
	}

	modNames := make([]string, 0, len(opsByTag))
	for modName := range opsByTag {
		modNames = append(modNames, modName)
	}
	sort.Strings(modNames)

	for _, modName := range modNames {
		endpoints := opsByTag[modName]
		closure := expandDefinitionClosure(refsByTag[modName], spec.Definitions)
		interfaces := buildTSInterfaces(closure, spec.Definitions)

		reserved := make(map[string]bool, len(endpoints)*2+len(interfaces))
		for _, iface := range interfaces {
			reserved[iface.Name] = true
		}

		for i := range endpoints {
			fn := endpoints[i].FuncName
			for reserved[fn] {
				fn += "Op"
			}
			endpoints[i].FuncName = fn
			reserved[fn] = true
		}

		for i := range endpoints {
			endpoints[i].Paged = detectPagedEndpoint(endpoints[i], spec.Definitions)
			if endpoints[i].Paged != nil {
				allFn := endpoints[i].FuncName + "AllPages"
				for reserved[allFn] {
					allFn += "Op"
				}
				endpoints[i].Paged.FuncName = allFn
				reserved[allFn] = true
			}
		}

		sort.Slice(endpoints, func(i, j int) bool {
			return endpoints[i].FuncName < endpoints[j].FuncName
		})

		data := ModuleData{
			ModuleName: modName,
			Endpoints:  endpoints,
			Interfaces: interfaces,
		}

		jsFile := filepath.Join(*outDir, modName+".js")
		if err := renderToFile(jsFile, moduleJSTmpl, data); err != nil {
			fatalf("render %s: %v", jsFile, err)
		}

		dtsFile := filepath.Join(*outDir, modName+".d.ts")
		if err := renderToFile(dtsFile, moduleDTSTmpl, data); err != nil {
			fatalf("render %s: %v", dtsFile, err)
		}
	}

	fmt.Printf("Generated %d JS + .d.ts modules into %s\n", len(opsByTag), *outDir)
}

func detectPagedEndpoint(ep EndpointData, defs map[string]Schema) *PagedData {
	if ep.Method != "GET" || !ep.HasReturn || ep.ReturnRefName == "" {
		return nil
	}

	schema, ok := defs[ep.ReturnRefName]
	if !ok {
		return nil
	}

	var hasEntities, hasPageCount, hasPageNumField bool
	entitiesTSType := "unknown[]"

	inspectSchemaFields(schema, defs, func(propName string, prop Schema) {
		switch propName {
		case "entities":
			if prop.Type == "array" {
				hasEntities = true
				if prop.Items != nil {
					entitiesTSType = resolveSchemaTSType(prop.Items, defs, nil) + "[]"
				}
			}
		case "pageCount":
			if prop.Type == "integer" || prop.Type == "number" {
				hasPageCount = true
			}
		case "pageNumber":
			if prop.Type == "integer" || prop.Type == "number" {
				hasPageNumField = true
			}
		}
	})

	if !hasEntities || !hasPageCount {
		return nil
	}

	for _, qp := range ep.RequiredQueryParams {
		if qp.WireName == "pageNumber" {
			return &PagedData{
				PageNumberRequired: true,
				HasPageCount:       hasPageCount,
				HasPageNumberField: hasPageNumField,
				EntitiesTSType:     entitiesTSType,
			}
		}
	}

	for _, opt := range ep.OptionFields {
		if opt.Kind == "query" && opt.WireName == "pageNumber" {
			return &PagedData{
				PageNumberRequired: false,
				HasPageCount:       hasPageCount,
				HasPageNumberField: hasPageNumField,
				EntitiesTSType:     entitiesTSType,
			}
		}
	}

	return nil
}

func inspectSchemaFields(s Schema, defs map[string]Schema, visit func(name string, prop Schema)) {
	for _, sub := range s.AllOf {
		if sub.Ref != "" {
			if parent, ok := defs[refToName(sub.Ref)]; ok {
				inspectSchemaFields(parent, defs, visit)
			}
		}
		inspectSchemaFields(sub, defs, visit)
	}
	for name, prop := range s.Properties {
		visit(name, prop)
	}
}

func buildEndpoint(method, path string, op Operation, defs map[string]Schema) (EndpointData, map[string]bool) {
	usedDefs := make(map[string]bool)
	usedParams := make(map[string]bool)
	usedOpts := make(map[string]bool)

	fnName := sanitizeJSIdent(op.OperationID)
	if fnName == "" {
		fnName = sanitizeJSIdent(method + "_" + path)
	}

	ep := EndpointData{
		FuncName:   fnName,
		Method:     method,
		Path:       path,
		DocLines:   buildDocLines(op.Summary, op.Description),
		Deprecated: op.Deprecated,
	}

	for _, p := range op.Parameters {
		switch p.In {
		case "path":
			tsType := swaggerPrimitiveToTS(p.Type, p.Format)
			if u := enumUnion(p.Enum); u != "" && p.Type == "string" {
				tsType = u
			}
			ep.PathParams = append(ep.PathParams, ParamData{
				JSName:   safeJSParamName(p.Name, usedParams),
				WireName: p.Name,
				TSType:   tsType,
				IsArray:  p.Type == "array",
				Required: true,
				DocLines: paramDocLines(p),
			})
		case "query":
			isArray := p.Type == "array"
			tsType := swaggerPrimitiveToTS(p.Type, p.Format)
			if !isArray && p.Type == "string" {
				if u := enumUnion(p.Enum); u != "" {
					tsType = u
				}
			}
			if isArray {
				elemTS := "unknown"
				if p.Items != nil {
					if p.Items.Ref != "" {
						refName := refToName(p.Items.Ref)
						usedDefs[refName] = true
						elemTS = sanitizeTSIdent(refName)
					} else {
						elemTS = swaggerPrimitiveToTS(p.Items.Type, p.Items.Format)
						if p.Items.Type == "string" {
							if u := enumUnion(p.Items.Enum); u != "" {
								elemTS = "(" + u + ")"
							}
						}
					}
				}
				tsType = elemTS + "[]"
			}
			docs := paramDocLines(p)
			if isArray && p.Items != nil && len(p.Enum) == 0 {
				docs = appendEnumLines(docs, p.Items.Enum)
			}
			if p.Required {
				ep.RequiredQueryParams = append(ep.RequiredQueryParams, ParamData{
					JSName:   safeJSParamName(p.Name, usedParams),
					WireName: p.Name,
					TSType:   tsType,
					IsArray:  isArray,
					Required: true,
					DocLines: docs,
				})
			} else {
				ep.OptionFields = append(ep.OptionFields, OptionFieldData{
					Kind:     "query",
					JSName:   safeJSOptionName(p.Name, usedOpts),
					WireName: p.Name,
					TSType:   tsType,
					IsArray:  isArray,
					DocLines: docs,
				})
			}
		case "header":
			tsType := swaggerPrimitiveToTS(p.Type, p.Format)
			if u := enumUnion(p.Enum); u != "" && p.Type == "string" {
				tsType = u
			}
			ep.OptionFields = append(ep.OptionFields, OptionFieldData{
				Kind:     "header",
				JSName:   safeJSOptionName(p.Name, usedOpts),
				WireName: p.Name,
				TSType:   tsType,
				DocLines: paramDocLines(p),
			})
		case "body":
			if p.Schema != nil {
				ep.HasBody = true
				ep.BodyTSType = resolveSchemaTSType(p.Schema, defs, usedDefs)
				ep.BodyDoc = buildDocLines("", p.Description)
			}
		}
	}

	if schema := selectSuccessSchema(op.Responses); schema != nil {
		ep.HasReturn = true
		if schema.Ref != "" {
			ep.ReturnRefName = refToName(schema.Ref)
		}
		ep.ReturnTSType = resolveSchemaTSType(schema, defs, usedDefs)
		ep.ReturnDoc = buildDocLines("", selectSuccessDescription(op.Responses))
	} else {
		ep.ReturnTSType = "void"
	}

	return ep, usedDefs
}

func resolveSchemaTSType(s *Schema, defs map[string]Schema, usedDefs map[string]bool) string {
	if s == nil {
		return "unknown"
	}
	if s.Ref != "" {
		defName := refToName(s.Ref)
		if usedDefs != nil {
			usedDefs[defName] = true
		}
		return sanitizeTSIdent(defName)
	}
	if s.Type == "array" && s.Items != nil {
		return resolveSchemaTSType(s.Items, defs, usedDefs) + "[]"
	}
	if s.AdditionalProperties != nil && s.AdditionalProperties.Schema != nil {
		return "Record<string, " + resolveSchemaTSType(s.AdditionalProperties.Schema, defs, usedDefs) + ">"
	}
	if s.Type == "object" {
		return "Record<string, unknown>"
	}
	return swaggerPrimitiveToTS(s.Type, s.Format)
}

func expandDefinitionClosure(seeds map[string]bool, defs map[string]Schema) map[string]bool {
	visited := make(map[string]bool)
	queue := make([]string, 0, len(seeds))
	for name := range seeds {
		if !visited[name] {
			visited[name] = true
			queue = append(queue, name)
		}
	}

	for len(queue) > 0 {
		curr := queue[0]
		queue = queue[1:]

		schema, ok := defs[curr]
		if !ok {
			continue
		}

		for _, childRef := range collectSchemaRefs(schema) {
			if !visited[childRef] {
				visited[childRef] = true
				queue = append(queue, childRef)
			}
		}
	}
	return visited
}

func collectSchemaRefs(s Schema) []string {
	var refs []string
	if s.Ref != "" {
		refs = append(refs, refToName(s.Ref))
	}
	if s.Items != nil {
		refs = append(refs, collectSchemaRefs(*s.Items)...)
	}
	if s.AdditionalProperties != nil && s.AdditionalProperties.Schema != nil {
		refs = append(refs, collectSchemaRefs(*s.AdditionalProperties.Schema)...)
	}
	for _, prop := range s.Properties {
		refs = append(refs, collectSchemaRefs(prop)...)
	}
	for _, sub := range s.AllOf {
		refs = append(refs, collectSchemaRefs(sub)...)
	}
	return refs
}

func buildTSInterfaces(defNames map[string]bool, defs map[string]Schema) []TSInterfaceData {
	sortedDefs := make([]string, 0, len(defNames))
	for defName := range defNames {
		sortedDefs = append(sortedDefs, defName)
	}
	sort.Strings(sortedDefs)

	var out []TSInterfaceData
	for _, defName := range sortedDefs {
		schema, ok := defs[defName]
		if !ok {
			continue
		}

		reqSet := make(map[string]bool)
		collectRequiredSet(schema, defs, reqSet)

		propsMap := make(map[string]TSPropertyData)
		collectTSProperties(schema, defs, reqSet, propsMap)

		props := make([]TSPropertyData, 0, len(propsMap))
		for _, p := range propsMap {
			props = append(props, p)
		}
		sort.Slice(props, func(i, j int) bool {
			return props[i].Name < props[j].Name
		})

		out = append(out, TSInterfaceData{
			Name:       sanitizeTSIdent(defName),
			DocLines:   buildDocLines("", schema.Description),
			Properties: props,
		})
	}
	return out
}

func collectRequiredSet(s Schema, defs map[string]Schema, reqSet map[string]bool) {
	for _, sub := range s.AllOf {
		if sub.Ref != "" {
			if parent, ok := defs[refToName(sub.Ref)]; ok {
				collectRequiredSet(parent, defs, reqSet)
			}
		}
		collectRequiredSet(sub, defs, reqSet)
	}
	for _, name := range s.Required {
		reqSet[name] = true
	}
}

func collectTSProperties(s Schema, defs map[string]Schema, reqSet map[string]bool, out map[string]TSPropertyData) {
	for _, sub := range s.AllOf {
		if sub.Ref != "" {
			if parent, ok := defs[refToName(sub.Ref)]; ok {
				collectTSProperties(parent, defs, reqSet, out)
			}
		}
		collectTSProperties(sub, defs, reqSet, out)
	}

	propNames := make([]string, 0, len(s.Properties))
	for name := range s.Properties {
		propNames = append(propNames, name)
	}
	sort.Strings(propNames)

	for _, propName := range propNames {
		propSchema := s.Properties[propName]
		tsType := resolveSchemaTSType(&propSchema, defs, nil)
		if len(propSchema.Enum) > 0 && propSchema.Type == "string" {
			var lits []string
			for _, ev := range propSchema.Enum {
				if es, ok := ev.(string); ok && es != "" {
					lits = append(lits, fmt.Sprintf("%q", es))
				}
			}
			if len(lits) > 0 && len(lits) <= 12 {
				tsType = strings.Join(lits, " | ")
			}
		}
		formattedKey := formatTSPropertyName(propName)
		out[formattedKey] = TSPropertyData{
			Name:     formattedKey,
			Optional: !reqSet[propName],
			TSType:   tsType,
			DocLines: schemaDocLines(propSchema),
		}
	}
}

func formatTSPropertyName(raw string) string {
	if isValidTSPropIdent(raw) {
		return raw
	}
	return fmt.Sprintf("%q", raw)
}

func isValidTSPropIdent(s string) bool {
	if s == "" {
		return false
	}
	for i, r := range s {
		if i == 0 {
			if !((r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || r == '_' || r == '$') {
				return false
			}
		} else {
			if !((r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') || r == '_' || r == '$') {
				return false
			}
		}
	}
	return true
}

func swaggerPrimitiveToTS(swaggerType, format string) string {
	_ = format
	switch swaggerType {
	case "integer", "number":
		return "number"
	case "boolean":
		return "boolean"
	case "string":
		return "string"
	case "object":
		return "Record<string, unknown>"
	default:
		return "unknown"
	}
}

func sanitizeTSIdent(raw string) string {
	var b strings.Builder
	upperNext := true
	for _, r := range raw {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') {
			if upperNext {
				b.WriteString(strings.ToUpper(string(r)))
				upperNext = false
			} else {
				b.WriteRune(r)
			}
		} else {
			upperNext = true
		}
	}
	res := b.String()
	if res == "" {
		return "Model"
	}
	if res[0] >= '0' && res[0] <= '9' {
		return "T" + res
	}
	return res
}

// --- Documentation helpers ---

func buildDocLines(summary, description string) []string {
	s := strings.TrimSpace(summary)
	d := strings.TrimSpace(description)

	var combined string
	switch {
	case s != "" && d != "":
		if strings.HasPrefix(d, s) {
			combined = d
		} else {
			combined = s + "\n\n" + d
		}
	case s != "":
		combined = s
	case d != "":
		combined = d
	}

	if combined == "" {
		return nil
	}

	rawLines := strings.Split(strings.ReplaceAll(combined, "\r\n", "\n"), "\n")
	lines := make([]string, 0, len(rawLines))
	prevBlank := false

	for _, line := range rawLines {
		trimmed := strings.TrimSpace(line)
		if trimmed == "" {
			if len(lines) > 0 && !prevBlank {
				lines = append(lines, "")
				prevBlank = true
			}
			continue
		}
		trimmed = strings.ReplaceAll(trimmed, "*/", "* /")
		lines = append(lines, trimmed)
		prevBlank = false
	}

	// drop a trailing blank line
	for len(lines) > 0 && lines[len(lines)-1] == "" {
		lines = lines[:len(lines)-1]
	}

	return lines
}

func escapeDoc(s string) string {
	return strings.ReplaceAll(s, "*/", "* /")
}

func stringEnumValues(enum []any) []string {
	var vals []string
	for _, ev := range enum {
		if es, ok := ev.(string); ok && es != "" {
			vals = append(vals, es)
		}
	}
	return vals
}

// enumUnion returns a TS string-literal union for small string enums, else "".
func enumUnion(enum []any) string {
	vals := stringEnumValues(enum)
	if len(vals) == 0 || len(vals) > 12 {
		return ""
	}
	lits := make([]string, len(vals))
	for i, v := range vals {
		lits[i] = fmt.Sprintf("%q", v)
	}
	return strings.Join(lits, " | ")
}

func appendEnumLines(lines []string, enum []any) []string {
	vals := stringEnumValues(enum)
	if len(vals) == 0 {
		return lines
	}
	return append(lines, escapeDoc("Allowed values: "+strings.Join(vals, ", ")))
}

func paramDocLines(p Parameter) []string {
	lines := buildDocLines("", p.Description)
	lines = appendEnumLines(lines, p.Enum)
	if p.Default != nil {
		lines = append(lines, escapeDoc(fmt.Sprintf("Default: %v", p.Default)))
	}
	return lines
}

func schemaDocLines(s Schema) []string {
	lines := buildDocLines("", s.Description)
	lines = appendEnumLines(lines, s.Enum)
	if s.Default != nil {
		lines = append(lines, escapeDoc(fmt.Sprintf("Default: %v", s.Default)))
	}
	if s.Minimum != nil {
		lines = append(lines, fmt.Sprintf("Minimum: %v", *s.Minimum))
	}
	if s.Maximum != nil {
		lines = append(lines, fmt.Sprintf("Maximum: %v", *s.Maximum))
	}
	if s.ReadOnly {
		lines = append(lines, "@readonly")
	}
	return lines
}

func selectSuccessSchema(responses map[string]Response) *Schema {
	for _, code := range []string{"200", "201", "202", "206", "207"} {
		if resp, ok := responses[code]; ok && resp.Schema != nil {
			return resp.Schema
		}
	}

	var extra []string
	for code, resp := range responses {
		if strings.HasPrefix(code, "2") && resp.Schema != nil {
			extra = append(extra, code)
		}
	}
	sort.Strings(extra)
	if len(extra) > 0 {
		return responses[extra[0]].Schema
	}
	return nil
}

func selectSuccessDescription(responses map[string]Response) string {
	for _, code := range []string{"200", "201", "202", "206", "207"} {
		if resp, ok := responses[code]; ok && resp.Schema != nil {
			return resp.Description
		}
	}
	var extra []string
	for code, resp := range responses {
		if strings.HasPrefix(code, "2") && resp.Schema != nil {
			extra = append(extra, code)
		}
	}
	sort.Strings(extra)
	if len(extra) > 0 {
		return responses[extra[0]].Description
	}
	return ""
}

func refToName(ref string) string {
	parts := strings.Split(ref, "/")
	return parts[len(parts)-1]
}

func parseTagFilter(csv string) map[string]bool {
	out := make(map[string]bool)
	for _, part := range strings.Split(csv, ",") {
		t := strings.TrimSpace(strings.ToLower(part))
		if t != "" {
			out[t] = true
		}
	}
	return out
}

func isHTTPMethod(m string) bool {
	switch m {
	case "GET", "POST", "PUT", "PATCH", "DELETE":
		return true
	default:
		return false
	}
}

func sanitizeModuleName(raw string) string {
	var b strings.Builder
	prevDash := false
	for _, r := range strings.ToLower(raw) {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			b.WriteRune(r)
			prevDash = false
		} else if !prevDash && b.Len() > 0 {
			b.WriteByte('-')
			prevDash = true
		}
	}
	s := strings.Trim(b.String(), "-")
	if s == "" {
		return "api"
	}
	return s
}

func sanitizeJSIdent(raw string) string {
	var b strings.Builder
	upperNext := false
	hasChar := false
	for _, r := range raw {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') {
			if !hasChar {
				if r >= '0' && r <= '9' {
					b.WriteByte('_')
				}
				b.WriteString(strings.ToLower(string(r)))
				hasChar = true
				upperNext = false
			} else if upperNext {
				b.WriteString(strings.ToUpper(string(r)))
				upperNext = false
			} else {
				b.WriteRune(r)
			}
		} else if hasChar {
			upperNext = true
		}
	}
	res := b.String()
	if res == "" {
		return "op"
	}
	if isJSReservedWord(res) {
		return res + "Param"
	}
	return res
}

func safeJSParamName(raw string, used map[string]bool) string {
	name := sanitizeJSIdent(raw)
	switch name {
	case "client", "options", "query", "headers", "body", "path", "url", "signal":
		name = name + "Arg"
	}
	if isJSReservedWord(name) {
		name = name + "Arg"
	}
	base := name
	i := 2
	for used[name] {
		name = fmt.Sprintf("%s%d", base, i)
		i++
	}
	used[name] = true
	return name
}

func safeJSOptionName(raw string, used map[string]bool) string {
	name := sanitizeJSIdent(raw)
	if name == "signal" {
		name = "requestSignal"
	}
	base := name
	i := 2
	for used[name] {
		name = fmt.Sprintf("%s%d", base, i)
		i++
	}
	used[name] = true
	return name
}

func isJSReservedWord(s string) bool {
	switch s {
	case "break", "case", "catch", "class", "const", "continue", "debugger",
		"default", "delete", "do", "else", "enum", "export", "extends", "false",
		"finally", "for", "function", "if", "import", "in", "instanceof", "let",
		"new", "null", "return", "super", "switch", "this", "throw", "true",
		"try", "typeof", "var", "void", "while", "with", "yield", "await":
		return true
	default:
		return false
	}
}

// join concatenates non-empty doc lines onto one line.
func joinDoc(lines []string, sep string) string {
	parts := make([]string, 0, len(lines))
	for _, l := range lines {
		if strings.TrimSpace(l) != "" {
			parts = append(parts, l)
		}
	}
	return strings.Join(parts, sep)
}

func renderToFile(path, tmplText string, data any) error {
	tmpl, err := template.New("jsgen").Funcs(template.FuncMap{
		"join": joinDoc,
	}).Parse(tmplText)
	if err != nil {
		return err
	}
	var buf bytes.Buffer
	if err := tmpl.Execute(&buf, data); err != nil {
		return err
	}
	return os.WriteFile(path, buf.Bytes(), 0o644)
}

func fatalf(msg string, args ...any) {
	fmt.Fprintf(os.Stderr, "error: "+msg+"\n", args...)
	os.Exit(1)
}

// --- TypeScript Declarations for Runtime Client ---

const clientDTSSource = `export declare const DEFAULT_REGION: string;

export type StorageMode = 'local' | 'session' | 'memory';

export interface RegionURLs {
  region: string;
  baseUrl: string;
  authBaseUrl: string;
  authorizeUrl: string;
  tokenUrl: string;
}

export interface PopupLoginOptions {
  redirectUri?: string;
  state?: string;
  windowFeatures?: string;
  timeoutMs?: number;
}

export interface RedirectLoginOptions {
  redirectUri?: string;
  state?: string;
}

export interface CallbackInput {
  code?: string;
  state?: string;
  callbackUrl?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  [key: string]: unknown;
}

export interface RequestOptions {
  query?: Record<string, unknown> | URLSearchParams;
  headers?: Record<string, unknown>;
  body?: unknown;
  signal?: AbortSignal;
}

export interface GenesysPKCEClientConfig {
  region?: string;
  baseUrl?: string;
  authorizeUrl?: string;
  tokenUrl?: string;
  clientId: string;
  redirectUri?: string;
  scope?: string;
  maxRetries?: number;
  maxConcurrency?: number;
  storageType?: StorageMode;
  storage?: Storage | null;
  onAuthRequired?: (err: Error) => void | Promise<void>;
  fetch?: typeof fetch;
}

export declare class APIError extends Error {
  readonly status: number;
  readonly body: string;
  readonly url: string;
  constructor(status: number, body: string, url: string);
}

export declare function resolveRegionURLs(region?: string): RegionURLs;

export declare class GenesysPKCEClient {
  readonly baseUrl: string;
  readonly authorizeUrl: string;
  readonly tokenUrl: string;
  readonly clientId: string;
  readonly redirectUri: string;
  readonly scope: string;
  readonly maxRetries: number;

  constructor(cfg: GenesysPKCEClientConfig);

  hasValidSession(): boolean;
  clearSession(): void;
  startLogin(opts?: RedirectLoginOptions): Promise<string>;
  loginPopup(opts?: PopupLoginOptions): Promise<TokenResponse>;
  handleCallback(input?: CallbackInput): Promise<TokenResponse>;
  getToken(opts?: { forceRefresh?: boolean; staleToken?: string }): Promise<string>;
  request<T = unknown>(method: string, path: string, opts?: RequestOptions): Promise<T>;
}
`

// --- Client-Side Browser Runtime (Zero External Dependencies, OAuth PKCE + Popup + Caching) ---

const clientJSSource = `export const DEFAULT_REGION = 'mypurecloud.com';

const STORAGE_PREFIX = 'gc_pkce_v1:';

export class APIError extends Error {
  /**
   * @param {number} status
   * @param {string} body
   * @param {string} url
   */
  constructor(status, body, url) {
    super('Genesys API error: status ' + status + ' on ' + url + ': ' + body);
    this.name = 'APIError';
    this.status = status;
    this.body = body;
    this.url = url;
  }
}

/**
 * @param {string} [region]
 */
export function resolveRegionURLs(region) {
  let r = (region || DEFAULT_REGION).trim();
  r = r.replace(/^https?:\/\//i, '');
  r = r.replace(/^(api|login)\./i, '');
  r = r.replace(/\/+$/, '');
  if (!r) r = DEFAULT_REGION;
  return {
    region: r,
    baseUrl: 'https://api.' + r,
    authBaseUrl: 'https://login.' + r,
    authorizeUrl: 'https://login.' + r + '/oauth/authorize',
    tokenUrl: 'https://login.' + r + '/oauth/token',
  };
}

function resolveStorage(cfg) {
  if (cfg && 'storage' in cfg) {
    return cfg.storage || null;
  }
  const mode = (cfg?.storageType || 'local').toLowerCase();
  if (mode === 'memory' || mode === 'none') {
    return null;
  }
  if (mode === 'session') {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  }
  if (typeof localStorage !== 'undefined') {
    return localStorage;
  }
  if (typeof sessionStorage !== 'undefined') {
    return sessionStorage;
  }
  return null;
}

function base64UrlEncode(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function createPKCEPair() {
  const verifierBytes = new Uint8Array(32);
  crypto.getRandomValues(verifierBytes);
  const codeVerifier = base64UrlEncode(verifierBytes);

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  const codeChallenge = base64UrlEncode(new Uint8Array(digest));

  const stateBytes = new Uint8Array(16);
  crypto.getRandomValues(stateBytes);
  const state = base64UrlEncode(stateBytes);

  return { codeVerifier, codeChallenge, state };
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason || new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(signal.reason || new DOMException('Aborted', 'AbortError'));
    };
    const cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function parseRetryAfterMs(headerVal) {
  if (!headerVal) return 0;
  const trimmed = headerVal.trim();
  const secs = Number(trimmed);
  if (Number.isFinite(secs) && secs > 0) {
    return Math.round(secs * 1000);
  }
  const dateMs = Date.parse(trimmed);
  if (!Number.isNaN(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }
  return 0;
}

function computeBackoffMs(attempt, retryAfterMs) {
  if (retryAfterMs > 0) return retryAfterMs;
  const maxBackoff = 30000;
  const shift = Math.min(Math.max(attempt, 0), 10);
  const base = Math.min(200 * (1 << shift), maxBackoff);
  const jitter = Math.floor(Math.random() * 150);
  return base + jitter;
}

class Semaphore {
  /** @param {number} max */
  constructor(max) {
    this.max = Math.max(1, max);
    this.active = 0;
    this.queue = [];
  }

  /** @param {AbortSignal} [signal] */
  acquire(signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason || new DOMException('Aborted', 'AbortError'));
        return;
      }
      const tryEnter = () => {
        if (this.active < this.max) {
          this.active++;
          resolve(() => this.release());
          return true;
        }
        return false;
      };
      if (tryEnter()) return;

      const entry = { resolve, reject, signal, onAbort: null };
      if (signal) {
        entry.onAbort = () => {
          const idx = this.queue.indexOf(entry);
          if (idx !== -1) this.queue.splice(idx, 1);
          reject(signal.reason || new DOMException('Aborted', 'AbortError'));
        };
        signal.addEventListener('abort', entry.onAbort, { once: true });
      }
      this.queue.push(entry);
    });
  }

  release() {
    this.active = Math.max(0, this.active - 1);
    while (this.queue.length > 0 && this.active < this.max) {
      const next = this.queue.shift();
      if (next.signal && next.onAbort) {
        next.signal.removeEventListener('abort', next.onAbort);
      }
      if (next.signal?.aborted) {
        next.reject(next.signal.reason || new DOMException('Aborted', 'AbortError'));
        continue;
      }
      this.active++;
      next.resolve(() => this.release());
    }
  }
}

export class GenesysPKCEClient {
  /**
   * @param {{
   *   region?: string,
   *   baseUrl?: string,
   *   authorizeUrl?: string,
   *   tokenUrl?: string,
   *   clientId: string,
   *   redirectUri?: string,
   *   scope?: string,
   *   maxRetries?: number,
   *   maxConcurrency?: number,
   *   storageType?: 'local' | 'session' | 'memory',
   *   storage?: Storage | null,
   *   onAuthRequired?: (err: Error) => void | Promise<void>,
   *   fetch?: typeof fetch,
   * }} cfg
   */
  constructor(cfg) {
    if (!cfg || !cfg.clientId) {
      throw new Error('GenesysPKCEClient requires clientId');
    }
    const urls = resolveRegionURLs(cfg.region);
    this.baseUrl = (cfg.baseUrl || urls.baseUrl).replace(/\/+$/, '');
    this.authorizeUrl = cfg.authorizeUrl || urls.authorizeUrl;
    this.tokenUrl = cfg.tokenUrl || urls.tokenUrl;
    this.clientId = cfg.clientId;
    this.redirectUri = cfg.redirectUri || (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '');
    this.scope = cfg.scope || '';
    this.maxRetries = cfg.maxRetries ?? 4;
    this.sem = new Semaphore(cfg.maxConcurrency ?? 12);
    this.storage = resolveStorage(cfg);
    this.onAuthRequired = cfg.onAuthRequired || null;
    this._fetch = cfg.fetch || (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : null);

    this._token = '';
    this._refreshToken = '';
    this._expiryMs = 0;
    this._refreshPromise = null;

    this._loadPersistedSession();
  }

  _storageKey(suffix) {
    return STORAGE_PREFIX + this.clientId + ':' + suffix;
  }

  _loadPersistedSession() {
    if (!this.storage) return;
    try {
      const raw = this.storage.getItem(this._storageKey('session'));
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.accessToken) this._token = data.accessToken;
      if (data.refreshToken) this._refreshToken = data.refreshToken;
      if (typeof data.expiryMs === 'number') this._expiryMs = data.expiryMs;
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }

  _persistSession() {
    if (!this.storage) return;
    try {
      this.storage.setItem(
        this._storageKey('session'),
        JSON.stringify({
          accessToken: this._token,
          refreshToken: this._refreshToken,
          expiryMs: this._expiryMs,
        })
      );
    } catch {
      // Ignore storage quota/access errors.
    }
  }

  hasValidSession() {
    if (!this._token) return false;
    return this._expiryMs === 0 || Date.now() + 15000 < this._expiryMs;
  }

  clearSession() {
    this._token = '';
    this._refreshToken = '';
    this._expiryMs = 0;
    if (!this.storage) return;
    try {
      this.storage.removeItem(this._storageKey('session'));
      this.storage.removeItem(this._storageKey('pkce'));
    } catch {
      // Ignore storage errors.
    }
  }

  async _prepareAuthorizeURL(opts = {}) {
    const pkce = await createPKCEPair();
    const state = opts.state || pkce.state;
    const redirectUri = opts.redirectUri || this.redirectUri;

    if (this.storage) {
      try {
        this.storage.setItem(
          this._storageKey('pkce'),
          JSON.stringify({
            codeVerifier: pkce.codeVerifier,
            state,
            redirectUri,
          })
        );
      } catch {
        // Ignore storage errors.
      }
    }

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: this.clientId,
      redirect_uri: redirectUri,
      code_challenge: pkce.codeChallenge,
      code_challenge_method: 'S256',
      state,
    });
    if (this.scope) {
      params.set('scope', this.scope);
    }

    return this.authorizeUrl + '?' + params.toString();
  }

  /**
   * Starts PKCE authorization redirect in the current browser window.
   * @param {{ redirectUri?: string, state?: string }} [opts]
   */
  async startLogin(opts = {}) {
    const authURL = await this._prepareAuthorizeURL(opts);
    if (typeof window !== 'undefined' && window.location) {
      window.location.assign(authURL);
    }
    return authURL;
  }

  /**
   * Starts PKCE authorization in a popup window using the gc_auth_popup message protocol.
   * @param {{
   *   redirectUri?: string,
   *   state?: string,
   *   windowFeatures?: string,
   *   timeoutMs?: number,
   * }} [opts]
   */
  async loginPopup(opts = {}) {
    if (typeof window === 'undefined' || typeof window.open !== 'function') {
      throw new Error('Popup login requires a browser window environment');
    }

    const redirectUri = opts.redirectUri || this.redirectUri;
    const authURL = await this._prepareAuthorizeURL({ ...opts, redirectUri });
    const timeoutMs = opts.timeoutMs ?? 120000;
    const features = opts.windowFeatures || 'popup=true,width=600,height=640';

    const popup = window.open(authURL, 'gc_pkce_popup', features);
    if (!popup) {
      throw new Error('Popup blocked by browser; allow popups for this site');
    }

    return new Promise((resolve, reject) => {
      let settled = false;
      let pollTimer = null;
      let timeoutTimer = null;

      const cleanup = () => {
        window.removeEventListener('message', onMessage);
        if (pollTimer) clearInterval(pollTimer);
        if (timeoutTimer) clearTimeout(timeoutTimer);
      };

      const fail = (err) => {
        if (settled) return;
        settled = true;
        cleanup();
        try {
          if (!popup.closed) popup.close();
        } catch {
          // Ignore close errors.
        }
        reject(err instanceof Error ? err : new Error(String(err)));
      };

      const onMessage = async (event) => {
        const msg = event.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.name !== 'gc_auth_popup' || msg.type !== 'message') return;
        if (settled) return;
        settled = true;
        cleanup();

        try {
          const searchStr = typeof msg.search === 'string' ? msg.search : '';
          const hashStr = typeof msg.hash === 'string' ? msg.hash : '';
          const searchParams = new URLSearchParams(searchStr.startsWith('?') ? searchStr.slice(1) : searchStr);
          const hashParams = new URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : hashStr);

          const oauthError = searchParams.get('error') || hashParams.get('error');
          if (oauthError) {
            const desc = searchParams.get('error_description') || hashParams.get('error_description') || oauthError;
            throw new Error('OAuth error (' + oauthError + '): ' + desc);
          }

          const code = searchParams.get('code') || hashParams.get('code') || '';
          const returnedState = searchParams.get('state') || hashParams.get('state') || '';

          const tokenData = await this.handleCallback({ code, state: returnedState });
          resolve(tokenData);
        } catch (err) {
          reject(err);
        }
      };

      window.addEventListener('message', onMessage);

      pollTimer = setInterval(() => {
        if (popup.closed) {
          setTimeout(() => {
            if (!settled) {
              fail(new Error('Authentication popup was closed before completing login'));
            }
          }, 250);
        }
      }, 400);

      timeoutTimer = setTimeout(() => {
        fail(new Error('Authentication popup timed out'));
      }, timeoutMs);
    });
  }

  /**
   * Exchanges the OAuth authorization code for tokens using the stored PKCE verifier.
   * @param {{ code?: string, state?: string, callbackUrl?: string }} [input]
   */
  async handleCallback(input = {}) {
    if (!this._fetch) {
      throw new Error('No fetch implementation available');
    }

    let code = input.code || '';
    let state = input.state || '';

    if ((!code || !state) && input.callbackUrl) {
      const u = new URL(input.callbackUrl);
      code = code || u.searchParams.get('code') || '';
      state = state || u.searchParams.get('state') || '';
    } else if ((!code || !state) && typeof window !== 'undefined' && window.location) {
      const u = new URL(window.location.href);
      code = code || u.searchParams.get('code') || '';
      state = state || u.searchParams.get('state') || '';
    }

    if (!code) {
      throw new Error('Missing authorization code in PKCE callback');
    }

    let stored = null;
    if (this.storage) {
      try {
        const raw = this.storage.getItem(this._storageKey('pkce'));
        if (raw) stored = JSON.parse(raw);
      } catch {
        // Ignore storage errors.
      }
    }

    if (stored?.state && state && stored.state !== state) {
      throw new Error('PKCE state mismatch');
    }
    if (!stored?.codeVerifier) {
      throw new Error('Missing PKCE code_verifier in storage');
    }

    const form = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: this.clientId,
      code,
      code_verifier: stored.codeVerifier,
      redirect_uri: stored.redirectUri || this.redirectUri,
    });

    const res = await this._fetch(this.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
    });

    const text = await res.text();
    if (!res.ok) {
      throw new APIError(res.status, text, this.tokenUrl);
    }

    const tokenData = JSON.parse(text);
    this._applyTokenResponse(tokenData);

    if (this.storage) {
      try {
        this.storage.removeItem(this._storageKey('pkce'));
      } catch {
        // Ignore storage errors.
      }
    }

    return tokenData;
  }

  _applyTokenResponse(tokenData) {
    if (tokenData.access_token) {
      this._token = tokenData.access_token;
    }
    if (tokenData.refresh_token) {
      this._refreshToken = tokenData.refresh_token;
    }
    if (typeof tokenData.expires_in === 'number' && tokenData.expires_in > 0) {
      this._expiryMs = Date.now() + tokenData.expires_in * 1000;
    } else {
      this._expiryMs = 0;
    }
    this._persistSession();
  }

  async _tryRefreshToken(staleToken) {
    if (this._refreshPromise) {
      return this._refreshPromise;
    }

    this._refreshPromise = (async () => {
      try {
        if (staleToken && this._token && this._token !== staleToken && this._expiryMs > Date.now() + 15000) {
          return this._token;
        }
        if (!this._refreshToken || !this._fetch) {
          return '';
        }

        const form = new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: this.clientId,
          refresh_token: this._refreshToken,
        });

        const res = await this._fetch(this.tokenUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: form.toString(),
        });

        if (!res.ok) {
          this._token = '';
          this._persistSession();
          return '';
        }

        const tokenData = JSON.parse(await res.text());
        this._applyTokenResponse(tokenData);
        return this._token;
      } finally {
        this._refreshPromise = null;
      }
    })();

    return this._refreshPromise;
  }

  /**
   * Returns a valid access token or throws if unauthenticated.
   * @param {{ forceRefresh?: boolean, staleToken?: string }} [opts]
   */
  async getToken(opts = {}) {
    const force = Boolean(opts.forceRefresh);
    const hasValidExpiry = this._expiryMs === 0 || Date.now() + 15000 < this._expiryMs;

    if (!force && this._token && hasValidExpiry) {
      return this._token;
    }

    if (this._token && hasValidExpiry && opts.staleToken && this._token !== opts.staleToken) {
      return this._token;
    }

    if (this._refreshToken) {
      const refreshed = await this._tryRefreshToken(opts.staleToken || this._token);
      if (refreshed) return refreshed;
    }

    if (this._token && !force && this._expiryMs === 0) {
      return this._token;
    }

    const err = new Error('Not authenticated with Genesys Cloud PKCE session');
    if (this.onAuthRequired) {
      await this.onAuthRequired(err);
    }
    throw err;
  }

  /**
   * Executes a JSON request against Genesys Cloud with auth, 429/5xx retry, and concurrency control.
   * @param {string} method
   * @param {string} path
   * @param {{
   *   query?: Record<string, any> | URLSearchParams,
   *   headers?: Record<string, any>,
   *   body?: any,
   *   signal?: AbortSignal,
   * }} [opts]
   */
  async request(method, path, opts = {}) {
    if (!this._fetch) {
      throw new Error('No fetch implementation available');
    }

    const release = await this.sem.acquire(opts.signal);
    try {
      let url = this.baseUrl + path;
      if (opts.query instanceof URLSearchParams) {
        const qs = opts.query.toString();
        if (qs) url += '?' + qs;
      } else if (opts.query && typeof opts.query === 'object') {
        const params = new URLSearchParams();
        for (const [k, v] of Object.entries(opts.query)) {
          if (v === undefined || v === null) continue;
          if (Array.isArray(v)) {
            for (const item of v) {
              if (item !== undefined && item !== null) params.append(k, String(item));
            }
          } else {
            params.append(k, String(v));
          }
        }
        const qs = params.toString();
        if (qs) url += '?' + qs;
      }

      const serializedBody = opts.body !== undefined && opts.body !== null ? JSON.stringify(opts.body) : undefined;

      let forceRefresh = false;
      let refreshedOn401 = false;
      let lastToken = '';
      let lastRes = null;

      for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
        const token = await this.getToken({ forceRefresh, staleToken: lastToken });
        lastToken = token;
        forceRefresh = false;

        const headers = new Headers();
        headers.set('Authorization', 'Bearer ' + token);
        if (serializedBody !== undefined) {
          headers.set('Content-Type', 'application/json');
        }
        if (opts.headers && typeof opts.headers === 'object') {
          for (const [k, v] of Object.entries(opts.headers)) {
            if (v !== undefined && v !== null) headers.set(k, String(v));
          }
        }

        let res;
        try {
          res = await this._fetch(url, {
            method,
            headers,
            body: serializedBody,
            signal: opts.signal,
          });
        } catch (err) {
          if (opts.signal?.aborted || err?.name === 'AbortError') {
            throw err;
          }
          if (attempt === this.maxRetries) {
            throw err;
          }
          await sleep(computeBackoffMs(attempt, 0), opts.signal);
          continue;
        }

        if (res.status === 401 && !refreshedOn401 && attempt < this.maxRetries) {
          lastRes = res;
          forceRefresh = true;
          refreshedOn401 = true;
          continue;
        }

        if (res.status === 429 || res.status >= 500) {
          if (attempt === this.maxRetries) {
            lastRes = res;
            break;
          }
          const retryAfterMs = parseRetryAfterMs(res.headers.get('Retry-After'));
          await sleep(computeBackoffMs(attempt, retryAfterMs), opts.signal);
          continue;
        }

        if (res.status === 204) {
          return undefined;
        }

        const rawText = await res.text();
        if (!res.ok) {
          throw new APIError(res.status, rawText, url);
        }

        if (!rawText) {
          return undefined;
        }

        try {
          return JSON.parse(rawText);
        } catch {
          return rawText;
        }
      }

      if (lastRes) {
        const rawText = await lastRes.text().catch(() => '');
        throw new APIError(lastRes.status, rawText, url);
      }
      throw new Error('Request failed after retries');
    } finally {
      release();
    }
  }
}
`

const moduleJSTmpl = `import { GenesysPKCEClient } from './client.js';
{{ range .Endpoints }}{{ $ep := . }}
/**
{{- if $ep.DocLines }}{{- range $ep.DocLines }}
 * {{ . }}
{{- end }}{{- end }}
{{- if $ep.Deprecated }}
 * @deprecated
{{- end }}
 * @param {GenesysPKCEClient} client
{{- range $ep.PathParams }}
 * @param {*} {{ .JSName }}
{{- end }}
{{- range $ep.RequiredQueryParams }}
 * @param {*} {{ .JSName }}
{{- end }}
{{- if $ep.HasBody }}
 * @param {*} body
{{- end }}
 * @param {{ "{" }}{{ range $ep.OptionFields }} {{ .JSName }}?: *,{{ end }} signal?: AbortSignal {{ "}" }} [options]
 */
export async function {{ $ep.FuncName }}(client, {{ range $ep.PathParams }}{{ .JSName }}, {{ end }}{{ range $ep.RequiredQueryParams }}{{ .JSName }}, {{ end }}{{ if $ep.HasBody }}body, {{ end }}options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { {{ range $ep.OptionFields }}{{ .JSName }}, {{ end }}signal } = options || {};
{{- if $ep.PathParams }}
  let _path = '{{ $ep.Path }}';
{{- range $ep.PathParams }}
  _path = _path.replace('{' + '{{ .WireName }}' + '}', encodeURIComponent(String({{ .JSName }})));
{{- end }}
{{- else }}
  const _path = '{{ $ep.Path }}';
{{- end }}

  const _query = new URLSearchParams();
{{- range $ep.RequiredQueryParams }}{{- if .IsArray }}
  if (Array.isArray({{ .JSName }})) {
    for (const item of {{ .JSName }}) {
      if (item !== undefined && item !== null) _query.append('{{ .WireName }}', String(item));
    }
  }
{{- else }}
  if ({{ .JSName }} !== undefined && {{ .JSName }} !== null) {
    _query.set('{{ .WireName }}', String({{ .JSName }}));
  }
{{- end }}{{- end }}
{{- range $ep.OptionFields }}{{- if eq .Kind "query" }}{{- if .IsArray }}
  if (Array.isArray({{ .JSName }})) {
    for (const item of {{ .JSName }}) {
      if (item !== undefined && item !== null) _query.append('{{ .WireName }}', String(item));
    }
  }
{{- else }}
  if ({{ .JSName }} !== undefined && {{ .JSName }} !== null) {
    _query.set('{{ .WireName }}', String({{ .JSName }}));
  }
{{- end }}{{- end }}{{- end }}

  const _headers = {};
{{- range $ep.OptionFields }}{{- if eq .Kind "header" }}
  if ({{ .JSName }} !== undefined && {{ .JSName }} !== null) {
    _headers['{{ .WireName }}'] = String({{ .JSName }});
  }
{{- end }}{{- end }}

  return client.request('{{ $ep.Method }}', _path, {
    query: _query,
    headers: _headers,
{{- if $ep.HasBody }}
    body,
{{- end }}
    signal,
  });
}
{{ if $ep.Paged }}
/**
 * Fetches all pages for {{ $ep.FuncName }} and returns the combined entities array.
 * @param {GenesysPKCEClient} client
{{- range $ep.PathParams }}
 * @param {*} {{ .JSName }}
{{- end }}
{{- range $ep.RequiredQueryParams }}
 * @param {*} {{ .JSName }}
{{- end }}
{{- if $ep.HasBody }}
 * @param {*} body
{{- end }}
 * @param {{ "{" }}{{ range $ep.OptionFields }} {{ .JSName }}?: *,{{ end }} signal?: AbortSignal {{ "}" }} [options]
 */
export async function {{ $ep.Paged.FuncName }}(client, {{ range $ep.PathParams }}{{ .JSName }}, {{ end }}{{ range $ep.RequiredQueryParams }}{{ .JSName }}, {{ end }}{{ if $ep.HasBody }}body, {{ end }}options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await {{ $ep.FuncName }}(client, {{ range $ep.PathParams }}{{ .JSName }}, {{ end }}{{ range $ep.RequiredQueryParams }}{{ .JSName }}, {{ end }}{{ if $ep.HasBody }}body, {{ end }}nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}
{{ end }}{{ end }}
`

const moduleDTSTmpl = `import type { GenesysPKCEClient } from './client.js';
{{ range .Interfaces }}
{{- if .DocLines }}
/**
{{- range .DocLines }}
 * {{ . }}
{{- end }}
 */
{{- end }}
export interface {{ .Name }} {
{{- range .Properties }}
{{- if .DocLines }}
  /**
{{- range .DocLines }}
   * {{ . }}
{{- end }}
   */
{{- end }}
  {{ .Name }}{{ if .Optional }}?{{ end }}: {{ .TSType }};
{{- end }}
}
{{ end }}{{ range .Endpoints }}{{ $ep := . }}
/** Options for {@link {{ $ep.FuncName }}}. */
export interface {{ $ep.FuncName }}Options {
{{- range $ep.OptionFields }}
{{- if .DocLines }}
  /**
{{- range .DocLines }}
   * {{ . }}
{{- end }}
   */
{{- end }}
  {{ .JSName }}?: {{ .TSType }};
{{- end }}
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * {{ $ep.FuncName }} calls the {{ $ep.Method }} {{ $ep.Path }} endpoint.{{ with $ep.DocLines }} {{ index . 0 }}{{ end }}
{{- range $i, $l := $ep.DocLines }}{{ if gt $i 0 }}
 * {{ $l }}
{{- end }}{{ end }}
{{- if $ep.Deprecated }}
 * @deprecated
{{- end }}
 */
export declare function {{ $ep.FuncName }}(
  client: GenesysPKCEClient,
{{- range $ep.PathParams }}
  {{ .JSName }}: {{ .TSType }},
{{- end }}
{{- range $ep.RequiredQueryParams }}
  {{ .JSName }}: {{ .TSType }},
{{- end }}
{{- if $ep.HasBody }}
  body: {{ $ep.BodyTSType }},
{{- end }}
  options?: {{ $ep.FuncName }}Options
): Promise<{{ $ep.ReturnTSType }}>;
{{ if $ep.Paged }}
/**
 * {{ $ep.Paged.FuncName }} calls the {{ $ep.Method }} {{ $ep.Path }} endpoint for every page and returns all entities.{{ with $ep.DocLines }} {{ index . 0 }}{{ end }}
{{- range $i, $l := $ep.DocLines }}{{ if gt $i 0 }}
 * {{ $l }}
{{- end }}{{ end }}
{{- if $ep.Deprecated }}
 * @deprecated
{{- end }}
 */
export declare function {{ $ep.Paged.FuncName }}(
  client: GenesysPKCEClient,
{{- range $ep.PathParams }}
  {{ .JSName }}: {{ .TSType }},
{{- end }}
{{- range $ep.RequiredQueryParams }}
  {{ .JSName }}: {{ .TSType }},
{{- end }}
{{- if $ep.HasBody }}
  body: {{ $ep.BodyTSType }},
{{- end }}
  options?: {{ $ep.FuncName }}Options
): Promise<{{ $ep.Paged.EntitiesTSType }}>;
{{ end }}{{ end }}
`
