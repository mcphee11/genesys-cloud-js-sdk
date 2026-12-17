import type { GenesysPKCEClient } from './client.min.js';

export interface ADFS {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface CustomerInteractionCenter {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface IdentityNow {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface IdentityProvider {
  disabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface OneLogin {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface PingIdentity {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface PureCloud {
  disabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  nativeLoginExceptionGroupIds?: string[];
  nativeLoginExceptionsEnabled?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PureEngage {
  autoProvisionUsers?: boolean;
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface SAMLProvider {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

export interface Salesforce {
  certificate?: string;
  certificates?: string[];
  disabled?: boolean;
  displayOnLogin?: boolean;
  forceAuthn?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  issuerURI?: string;
  logoImageData?: string;
  metadataURL?: string;
  name?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified, urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress, urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName, urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName, urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos, urn:oasis:names:tc:SAML:2.0:nameid-format:entity, urn:oasis:names:tc:SAML:2.0:nameid-format:persistent, urn:oasis:names:tc:SAML:2.0:nameid-format:transient
   */
  nameIdentifierFormat?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName" | "urn:oasis:names:tc:SAML:1.1:nameid-format:WindowsDomainQualifiedName" | "urn:oasis:names:tc:SAML:2.0:nameid-format:kerberos" | "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient";
  providerName?: string;
  relyingPartyIdentifier?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  signAuthnRequests?: boolean;
  sloBinding?: string;
  sloURI?: string;
  /**
   * Allowed values: urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST, urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect
   */
  ssoBinding?: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" | "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect";
  ssoTargetURI?: string;
}

/** Options for {@link deleteIdentityprovider}. */
export interface deleteIdentityproviderOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovider calls the DELETE /api/v2/identityproviders/{providerId} endpoint. Delete Identity Provider
 */
export declare function deleteIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  options?: deleteIdentityproviderOptions
): Promise<void>;

/** Options for {@link deleteIdentityprovidersAdfs}. */
export interface deleteIdentityprovidersAdfsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersAdfs calls the DELETE /api/v2/identityproviders/adfs endpoint. Delete ADFS Identity Provider
 */
export declare function deleteIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersAdfsOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersCic}. */
export interface deleteIdentityprovidersCicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersCic calls the DELETE /api/v2/identityproviders/cic endpoint. Delete Customer Interaction Center (CIC) Identity Provider
 */
export declare function deleteIdentityprovidersCic(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersCicOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersGeneric}. */
export interface deleteIdentityprovidersGenericOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersGeneric calls the DELETE /api/v2/identityproviders/generic endpoint. Delete Generic SAML Identity Provider
 */
export declare function deleteIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersGenericOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersGsuite}. */
export interface deleteIdentityprovidersGsuiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersGsuite calls the DELETE /api/v2/identityproviders/gsuite endpoint. Delete G Suite Identity Provider
 */
export declare function deleteIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersGsuiteOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersIdentitynow}. */
export interface deleteIdentityprovidersIdentitynowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersIdentitynow calls the DELETE /api/v2/identityproviders/identitynow endpoint. Delete IdentityNow Provider
 */
export declare function deleteIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersIdentitynowOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersOkta}. */
export interface deleteIdentityprovidersOktaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersOkta calls the DELETE /api/v2/identityproviders/okta endpoint. Delete Okta Identity Provider
 */
export declare function deleteIdentityprovidersOkta(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersOktaOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersOnelogin}. */
export interface deleteIdentityprovidersOneloginOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersOnelogin calls the DELETE /api/v2/identityproviders/onelogin endpoint. Delete OneLogin Identity Provider
 */
export declare function deleteIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersOneloginOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersPing}. */
export interface deleteIdentityprovidersPingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersPing calls the DELETE /api/v2/identityproviders/ping endpoint. Delete Ping Identity Provider
 */
export declare function deleteIdentityprovidersPing(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPingOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersPurecloud}. */
export interface deleteIdentityprovidersPurecloudOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersPurecloud calls the DELETE /api/v2/identityproviders/purecloud endpoint. Delete PureCloud Identity Provider
 */
export declare function deleteIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPurecloudOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersPureengage}. */
export interface deleteIdentityprovidersPureengageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersPureengage calls the DELETE /api/v2/identityproviders/pureengage endpoint. Delete PureEngage Identity Provider
 */
export declare function deleteIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersPureengageOptions
): Promise<Empty>;

/** Options for {@link deleteIdentityprovidersSalesforce}. */
export interface deleteIdentityprovidersSalesforceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIdentityprovidersSalesforce calls the DELETE /api/v2/identityproviders/salesforce endpoint. Delete Salesforce Identity Provider
 */
export declare function deleteIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  options?: deleteIdentityprovidersSalesforceOptions
): Promise<Empty>;

/** Options for {@link getIdentityprovider}. */
export interface getIdentityproviderOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovider calls the GET /api/v2/identityproviders/{providerId} endpoint. Get Identity Provider
 */
export declare function getIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  options?: getIdentityproviderOptions
): Promise<CustomProvider>;

/** Options for {@link getIdentityproviders}. */
export interface getIdentityprovidersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityproviders calls the GET /api/v2/identityproviders endpoint. The list of identity providers
 */
export declare function getIdentityproviders(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOptions
): Promise<IdentityProviderEntityListing>;

/** Options for {@link getIdentityprovidersAdfs}. */
export interface getIdentityprovidersAdfsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersAdfs calls the GET /api/v2/identityproviders/adfs endpoint. Get ADFS Identity Provider
 */
export declare function getIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersAdfsOptions
): Promise<ADFS>;

/** Options for {@link getIdentityprovidersCic}. */
export interface getIdentityprovidersCicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersCic calls the GET /api/v2/identityproviders/cic endpoint. Get Customer Interaction Center (CIC) Identity Provider
 */
export declare function getIdentityprovidersCic(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersCicOptions
): Promise<CustomerInteractionCenter>;

/** Options for {@link getIdentityprovidersGeneric}. */
export interface getIdentityprovidersGenericOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersGeneric calls the GET /api/v2/identityproviders/generic endpoint. Get Generic SAML Identity Provider
 */
export declare function getIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersGenericOptions
): Promise<GenericSAML>;

/** Options for {@link getIdentityprovidersGsuite}. */
export interface getIdentityprovidersGsuiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersGsuite calls the GET /api/v2/identityproviders/gsuite endpoint. Get G Suite Identity Provider
 */
export declare function getIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersGsuiteOptions
): Promise<GSuite>;

/** Options for {@link getIdentityprovidersIdentitynow}. */
export interface getIdentityprovidersIdentitynowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersIdentitynow calls the GET /api/v2/identityproviders/identitynow endpoint. Get IdentityNow Provider
 */
export declare function getIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersIdentitynowOptions
): Promise<IdentityNow>;

/** Options for {@link getIdentityprovidersOkta}. */
export interface getIdentityprovidersOktaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersOkta calls the GET /api/v2/identityproviders/okta endpoint. Get Okta Identity Provider
 */
export declare function getIdentityprovidersOkta(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOktaOptions
): Promise<Okta>;

/** Options for {@link getIdentityprovidersOnelogin}. */
export interface getIdentityprovidersOneloginOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersOnelogin calls the GET /api/v2/identityproviders/onelogin endpoint. Get OneLogin Identity Provider
 */
export declare function getIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersOneloginOptions
): Promise<OneLogin>;

/** Options for {@link getIdentityprovidersPing}. */
export interface getIdentityprovidersPingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersPing calls the GET /api/v2/identityproviders/ping endpoint. Get Ping Identity Provider
 */
export declare function getIdentityprovidersPing(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPingOptions
): Promise<PingIdentity>;

/** Options for {@link getIdentityprovidersPurecloud}. */
export interface getIdentityprovidersPurecloudOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersPurecloud calls the GET /api/v2/identityproviders/purecloud endpoint. Get PureCloud Identity Provider
 */
export declare function getIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPurecloudOptions
): Promise<PureCloud>;

/** Options for {@link getIdentityprovidersPureengage}. */
export interface getIdentityprovidersPureengageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersPureengage calls the GET /api/v2/identityproviders/pureengage endpoint. Get PureEngage Identity Provider
 */
export declare function getIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersPureengageOptions
): Promise<PureEngage>;

/** Options for {@link getIdentityprovidersSalesforce}. */
export interface getIdentityprovidersSalesforceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIdentityprovidersSalesforce calls the GET /api/v2/identityproviders/salesforce endpoint. Get Salesforce Identity Provider
 */
export declare function getIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  options?: getIdentityprovidersSalesforceOptions
): Promise<Salesforce>;

/** Options for {@link postIdentityproviders}. */
export interface postIdentityprovidersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIdentityproviders calls the POST /api/v2/identityproviders endpoint. Create Identity Provider
 */
export declare function postIdentityproviders(
  client: GenesysPKCEClient,
  body: CustomProvider,
  options?: postIdentityprovidersOptions
): Promise<CustomProvider>;

/** Options for {@link putIdentityprovider}. */
export interface putIdentityproviderOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovider calls the PUT /api/v2/identityproviders/{providerId} endpoint. Update Identity Provider
 */
export declare function putIdentityprovider(
  client: GenesysPKCEClient,
  providerId: string,
  body: CustomProvider,
  options?: putIdentityproviderOptions
): Promise<CustomProvider>;

/** Options for {@link putIdentityprovidersAdfs}. */
export interface putIdentityprovidersAdfsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersAdfs calls the PUT /api/v2/identityproviders/adfs endpoint. Update/Create ADFS Identity Provider
 */
export declare function putIdentityprovidersAdfs(
  client: GenesysPKCEClient,
  body: ADFS,
  options?: putIdentityprovidersAdfsOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersCic}. */
export interface putIdentityprovidersCicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersCic calls the PUT /api/v2/identityproviders/cic endpoint. Update/Create Customer Interaction Center (CIC) Identity Provider
 */
export declare function putIdentityprovidersCic(
  client: GenesysPKCEClient,
  body: CustomerInteractionCenter,
  options?: putIdentityprovidersCicOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersGeneric}. */
export interface putIdentityprovidersGenericOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersGeneric calls the PUT /api/v2/identityproviders/generic endpoint. Update/Create Generic SAML Identity Provider
 */
export declare function putIdentityprovidersGeneric(
  client: GenesysPKCEClient,
  body: GenericSAML,
  options?: putIdentityprovidersGenericOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersGsuite}. */
export interface putIdentityprovidersGsuiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersGsuite calls the PUT /api/v2/identityproviders/gsuite endpoint. Update/Create G Suite Identity Provider
 */
export declare function putIdentityprovidersGsuite(
  client: GenesysPKCEClient,
  body: GSuite,
  options?: putIdentityprovidersGsuiteOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersIdentitynow}. */
export interface putIdentityprovidersIdentitynowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersIdentitynow calls the PUT /api/v2/identityproviders/identitynow endpoint. Update/Create IdentityNow Provider
 */
export declare function putIdentityprovidersIdentitynow(
  client: GenesysPKCEClient,
  body: IdentityNow,
  options?: putIdentityprovidersIdentitynowOptions
): Promise<IdentityNow>;

/** Options for {@link putIdentityprovidersOkta}. */
export interface putIdentityprovidersOktaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersOkta calls the PUT /api/v2/identityproviders/okta endpoint. Update/Create Okta Identity Provider
 */
export declare function putIdentityprovidersOkta(
  client: GenesysPKCEClient,
  body: Okta,
  options?: putIdentityprovidersOktaOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersOnelogin}. */
export interface putIdentityprovidersOneloginOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersOnelogin calls the PUT /api/v2/identityproviders/onelogin endpoint. Update/Create OneLogin Identity Provider
 */
export declare function putIdentityprovidersOnelogin(
  client: GenesysPKCEClient,
  body: OneLogin,
  options?: putIdentityprovidersOneloginOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersPing}. */
export interface putIdentityprovidersPingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersPing calls the PUT /api/v2/identityproviders/ping endpoint. Update/Create Ping Identity Provider
 */
export declare function putIdentityprovidersPing(
  client: GenesysPKCEClient,
  body: PingIdentity,
  options?: putIdentityprovidersPingOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersPurecloud}. */
export interface putIdentityprovidersPurecloudOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersPurecloud calls the PUT /api/v2/identityproviders/purecloud endpoint. Update/Create PureCloud Identity Provider
 */
export declare function putIdentityprovidersPurecloud(
  client: GenesysPKCEClient,
  body: PureCloud,
  options?: putIdentityprovidersPurecloudOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersPureengage}. */
export interface putIdentityprovidersPureengageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersPureengage calls the PUT /api/v2/identityproviders/pureengage endpoint. Update/Create PureEngage Identity Provider
 */
export declare function putIdentityprovidersPureengage(
  client: GenesysPKCEClient,
  body: PureEngage,
  options?: putIdentityprovidersPureengageOptions
): Promise<IdentityProvider>;

/** Options for {@link putIdentityprovidersSalesforce}. */
export interface putIdentityprovidersSalesforceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIdentityprovidersSalesforce calls the PUT /api/v2/identityproviders/salesforce endpoint. Update/Create Salesforce Identity Provider
 */
export declare function putIdentityprovidersSalesforce(
  client: GenesysPKCEClient,
  body: Salesforce,
  options?: putIdentityprovidersSalesforceOptions
): Promise<IdentityProvider>;

