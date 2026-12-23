/** Plain-language fixes for common database connection errors (used by db:check and /api/test-db). */
// Postgres error codes (SQLSTATE) and Node network/TLS codes → what to change.
export const HINTS = {
  ENOTFOUND: 'DB_HOST does not resolve. Copy the host exactly from your provider (no "postgres://", no port).',
  EAI_AGAIN: 'DNS lookup failed. Check your internet connection and DB_HOST.',
  ECONNREFUSED: 'Nothing is listening on DB_HOST:DB_PORT. Check DB_PORT (Aiven uses a custom port, not 5432) and that the service is running.',
  ETIMEDOUT: 'Connection timed out. Check DB_PORT, that the service is powered on, and any IP allow-list on the database.',
  '53300': 'The database has no free connection slots. Close other connections (Aiven console → Current queries → terminate idle ones, or restart the service) and keep pool sizes small.',
  '28P01': 'Wrong DB_USER or DB_PASSWORD.',
  '28000': 'Login rejected. Check DB_USER, and set DB_SSL=true for cloud databases.',
  '3D000': 'DB_NAME does not exist on this server. Names are case-sensitive. Create it (Aiven: Databases tab) or use "defaultdb".',
  DEPTH_ZERO_SELF_SIGNED_CERT: 'Certificate not trusted. Point DB_SSL_CA at the CA certificate from your provider (Aiven: "CA certificate" download).',
  SELF_SIGNED_CERT_IN_CHAIN: 'Certificate not trusted. Point DB_SSL_CA at the CA certificate from your provider (Aiven: "CA certificate" download).',
  ERR_TLS_CERT_ALTNAME_INVALID: 'Certificate does not match DB_HOST. Use the exact hostname from your provider.',
  ERR_OSSL_PEM_NO_START_LINE: 'DB_SSL_CA is not a valid certificate. Paste the whole block from -----BEGIN CERTIFICATE----- to -----END CERTIFICATE-----.',
  UNABLE_TO_GET_ISSUER_CERT: 'DB_SSL_CA is not the CA for this database. Download the CA certificate from this Aiven service again.',
  UNABLE_TO_VERIFY_LEAF_SIGNATURE: 'DB_SSL_CA is not the CA for this database. Download the CA certificate from this Aiven service again.',
  'does not support SSL': 'The server does not support TLS. Set DB_SSL=false (local Postgres only).',
  'no encryption': 'The server requires TLS. Set DB_SSL=true.',
};

/** The hint for an error, matched by code first, then by a phrase in the message. */
export const dbHint = (err) =>
  HINTS[err?.code] ?? Object.entries(HINTS).find(([key]) => err?.message?.includes(key))?.[1];
