/**
 * Read-only database check: connection, server, and how far the schema is from schema.js.
 *
 *   npm run db:check
 */
import pool from '../config/db.js';
import { env } from '../config/env.js';
import { schemas, INDEXES, FOREIGN_KEYS } from './schema.js';

// Postgres error codes (SQLSTATE) and Node network/TLS codes → what to change.
const HINTS = {
  ENOTFOUND: 'DB_HOST does not resolve. Copy the host exactly from your provider (no "postgres://", no port).',
  EAI_AGAIN: 'DNS lookup failed. Check your internet connection and DB_HOST.',
  ECONNREFUSED: 'Nothing is listening on DB_HOST:DB_PORT. Check DB_PORT (Aiven uses a custom port, not 5432) and that the service is running.',
  ETIMEDOUT: 'Connection timed out. Check DB_PORT, that the service is powered on, and any IP allow-list on the database.',
  '28P01': 'Wrong DB_USER or DB_PASSWORD.',
  '28000': 'Login rejected. Check DB_USER, and set DB_SSL=true for cloud databases.',
  '3D000': 'DB_NAME does not exist on this server. Names are case-sensitive. Create it (Aiven: Databases tab) or use "defaultdb".',
  DEPTH_ZERO_SELF_SIGNED_CERT: 'Certificate not trusted. Point DB_SSL_CA at the CA certificate from your provider (Aiven: "CA certificate" download).',
  SELF_SIGNED_CERT_IN_CHAIN: 'Certificate not trusted. Point DB_SSL_CA at the CA certificate from your provider (Aiven: "CA certificate" download).',
  ERR_TLS_CERT_ALTNAME_INVALID: 'Certificate does not match DB_HOST. Use the exact hostname from your provider.',
  'does not support SSL': 'The server does not support TLS. Set DB_SSL=false (local Postgres only).',
  'no encryption': 'The server requires TLS. Set DB_SSL=true.',
};

const line = (ok, text) => console.log(`${ok ? '  ✔' : '  ✘'} ${text}`);
const q = (sql, params) => pool.query(sql, params).then(([rows]) => rows);

console.log(`\nDatabase: ${env.db.user}@${env.db.host}:${env.db.port}/${env.db.name}`);
console.log(`TLS: ${!env.db.ssl ? 'off' : env.db.sslCa ? 'on, server certificate verified' : 'on, certificate NOT verified (set DB_SSL_CA to verify)'}\n`);

try {
  const [server] = await q(`SELECT current_setting('server_version') AS version, current_setting('TimeZone') AS tz,
                                   pg_encoding_to_char(encoding) AS charset
                            FROM pg_database WHERE datname = current_database()`);
  line(true, `Connected: PostgreSQL ${server.version}, encoding ${server.charset}, session time zone ${server.tz}`);
  if (server.charset !== 'UTF8') line(false, 'Database encoding is not UTF8; emoji and some characters will not store correctly.');

  const tables = new Set((await q(`SELECT table_name AS t FROM information_schema.tables WHERE table_schema = current_schema()`)).map((r) => r.t));
  const expected = schemas.map((s) => s.match(/CREATE TABLE IF NOT EXISTS (\w+)/)[1]);
  const missingTables = expected.filter((t) => !tables.has(t));
  line(!missingTables.length, `Tables: ${expected.length - missingTables.length}/${expected.length} present${missingTables.length ? ` (missing: ${missingTables.join(', ')})` : ''}`);

  const indexes = new Set((await q(`SELECT indexname AS n FROM pg_indexes WHERE schemaname = current_schema()`)).map((r) => r.n));
  const missingIdx = INDEXES.filter(([, n]) => !indexes.has(n));
  line(!missingIdx.length, `Indexes: ${INDEXES.length - missingIdx.length}/${INDEXES.length} present`);

  const fks = new Set((await q(`SELECT conname AS n FROM pg_constraint WHERE contype = 'f'`)).map((r) => r.n));
  const missingFk = FOREIGN_KEYS.filter((f) => !fks.has(f.name));
  line(!missingFk.length, `Foreign keys: ${FOREIGN_KEYS.length - missingFk.length}/${FOREIGN_KEYS.length} present`);

  const triggers = (await q(`SELECT COUNT(*) AS n FROM pg_trigger WHERE tgname LIKE 'trg\\_%\\_updated_at'`))[0].n;
  const expectedTriggers = schemas.filter((s) => /\bupdated_at\b/.test(s)).length;
  line(triggers >= expectedTriggers, `updated_at triggers: ${triggers}/${expectedTriggers}`);

  if (tables.has('admins')) {
    const [{ n }] = await q('SELECT COUNT(*) AS n FROM admins WHERE is_active = 1');
    line(n > 0, `Active admins: ${n}`);
  }

  const needsMigrate = missingTables.length || missingIdx.length || missingFk.length || triggers < expectedTriggers;
  console.log(needsMigrate ? '\n→ Run "npm run db:migrate" to apply the missing pieces.\n' : '\nAll good.\n');
} catch (err) {
  line(false, `Connection failed: ${err.code ?? ''} ${err.message}`);
  const hint = HINTS[err.code] ?? Object.entries(HINTS).find(([key]) => err.message?.includes(key))?.[1];
  if (hint) console.log(`\n  Hint: ${hint}\n`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
