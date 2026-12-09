import type { GenesysPKCEClient } from './client.min.js';

export interface ADFS {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface CustomProvider {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  endpointCompression?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface CustomerInteractionCenter {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface Empty {
}

export interface GSuite {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface GenericSAML {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  endpointCompression?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface IdentityNow {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface IdentityProvider {
  disabled?: boolean;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface IdentityProviderEntityListing {
  entities?: SAMLProvider[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface Okta {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface OneLogin {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface PingIdentity {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface PureCloud {
  disabled?: boolean;
  id?: string;
  name?: string;
  nativeLoginExceptionGroupIds?: string[];
  nativeLoginExceptionsEnabled?: boolean;
  selfUri?: string;
}

export interface PureEngage {
  autoProvisionUsers?: boolean;
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface SAMLProvider {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface Salesforce {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface deleteIdentityproviderOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  options?: deleteIdentityproviderOptions
): Promise<void>;

export interface deleteIdentityprovidersAdfsOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersAdfsOptions
): Promise<Empty>;

export interface deleteIdentityprovidersCicOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersCic(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersCicOptions
): Promise<Empty>;

export interface deleteIdentityprovidersGenericOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersGenericOptions
): Promise<Empty>;

export interface deleteIdentityprovidersGsuiteOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersGsuiteOptions
): Promise<Empty>;

export interface deleteIdentityprovidersIdentitynowOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersIdentitynowOptions
): Promise<Empty>;

export interface deleteIdentityprovidersOktaOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersOkta(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersOktaOptions
): Promise<Empty>;

export interface deleteIdentityprovidersOneloginOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersOneloginOptions
): Promise<Empty>;

export interface deleteIdentityprovidersPingOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersPing(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPingOptions
): Promise<Empty>;

export interface deleteIdentityprovidersPurecloudOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPurecloudOptions
): Promise<Empty>;

export interface deleteIdentityprovidersPureengageOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPureengageOptions
): Promise<Empty>;

export interface deleteIdentityprovidersSalesforceOptions {
  signal?: AbortSignal;
}
export declare function deleteIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersSalesforceOptions
): Promise<Empty>;

export interface getIdentityproviderOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  options?: getIdentityproviderOptions
): Promise<CustomProvider>;

export interface getIdentityprovidersOptions {
  signal?: AbortSignal;
}
export declare function getIdentityproviders(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOptions
): Promise<IdentityProviderEntityListing>;

export interface getIdentityprovidersAdfsOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersAdfsOptions
): Promise<ADFS>;

export interface getIdentityprovidersCicOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersCic(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersCicOptions
): Promise<CustomerInteractionCenter>;

export interface getIdentityprovidersGenericOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersGenericOptions
): Promise<GenericSAML>;

export interface getIdentityprovidersGsuiteOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersGsuiteOptions
): Promise<GSuite>;

export interface getIdentityprovidersIdentitynowOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersIdentitynowOptions
): Promise<IdentityNow>;

export interface getIdentityprovidersOktaOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersOkta(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOktaOptions
): Promise<Okta>;

export interface getIdentityprovidersOneloginOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOneloginOptions
): Promise<OneLogin>;

export interface getIdentityprovidersPingOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersPing(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPingOptions
): Promise<PingIdentity>;

export interface getIdentityprovidersPurecloudOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPurecloudOptions
): Promise<PureCloud>;

export interface getIdentityprovidersPureengageOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPureengageOptions
): Promise<PureEngage>;

export interface getIdentityprovidersSalesforceOptions {
  signal?: AbortSignal;
}
export declare function getIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersSalesforceOptions
): Promise<Salesforce>;

export interface postIdentityprovidersOptions {
  signal?: AbortSignal;
}
export declare function postIdentityproviders(
  client: GenesysPKCEClient,
  body: CustomProvider,
  options?: postIdentityprovidersOptions
): Promise<CustomProvider>;

export interface putIdentityproviderOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  body: CustomProvider,
  options?: putIdentityproviderOptions
): Promise<CustomProvider>;

export interface putIdentityprovidersAdfsOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  body: ADFS,
  options?: putIdentityprovidersAdfsOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersCicOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersCic(
  client: GenesysPKCEClient,
  body: CustomerInteractionCenter,
  options?: putIdentityprovidersCicOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersGenericOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  body: GenericSAML,
  options?: putIdentityprovidersGenericOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersGsuiteOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  body: GSuite,
  options?: putIdentityprovidersGsuiteOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersIdentitynowOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  body: IdentityNow,
  options?: putIdentityprovidersIdentitynowOptions
): Promise<IdentityNow>;

export interface putIdentityprovidersOktaOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersOkta(
  client: GenesysPKCEClient,
  body: Okta,
  options?: putIdentityprovidersOktaOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersOneloginOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  body: OneLogin,
  options?: putIdentityprovidersOneloginOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersPingOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersPing(
  client: GenesysPKCEClient,
  body: PingIdentity,
  options?: putIdentityprovidersPingOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersPurecloudOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  body: PureCloud,
  options?: putIdentityprovidersPurecloudOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersPureengageOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  body: PureEngage,
  options?: putIdentityprovidersPureengageOptions
): Promise<IdentityProvider>;

export interface putIdentityprovidersSalesforceOptions {
  signal?: AbortSignal;
}
export declare function putIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  body: Salesforce,
  options?: putIdentityprovidersSalesforceOptions
): Promise<IdentityProvider>;

