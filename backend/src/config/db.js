import pg from 'pg';
import { env } from './env.js';
import logger from '../core/logger.js';

/*
 * PostgreSQL pool behind a small adapter, so every model uses one calling convention:
 *
 *   const [rows] = await pool.execute('SELECT * FROM x WHERE id = ?', [id]);
 *   const [result] = await pool.execute('INSERT INTO x (a, b) VALUES (?, ?)', [a, b]);
 *   result.insertId, result.affectedRows
 *
 * What the adapter does: `?` placeholders become $1, $2, ...; JS booleans are sent as 1/0 (flag
 * columns are SMALLINT); INSERTs get `RETURNING id` so insertId works.
 */

// Counts (BIGINT) and AVG (NUMERIC) come back as numbers, not strings. Values here stay far below 2^53.
pg.types.setTypeParser(pg.types.builtins.INT8, Number);
pg.types.setTypeParser(pg.types.builtins.NUMERIC, Number);
// DATE columns stay 'YYYY-MM-DD' so no time zone can shift them by a day.
pg.types.setTypeParser(pg.types.builtins.DATE, (value) => value);
// JS Date parameters are sent as UTC (pg defaults to the machine's local zone, which shifts dates).
pg.defaults.parseInputDatesAsUTC = true;

// Network drops plus Postgres "admin shutdown" / "connection failure" SQLSTATEs.
const TRANSIENT_CODES = new Set(['ENOTFOUND', 'ECONNRESET', 'ETIMEDOUT', 'EPIPE', '57P01', '57P05', '08006', '08003']);

const isTransientError = (err) =>
  Boolean(err) &&
  (TRANSIENT_CODES.has(err.code) || /ECONNRESET|Connection terminated/.test(err.message ?? ''));

/** Convert `?` placeholders to `$n`, leaving quoted text and $$-bodies alone. */
const toPgPlaceholders = (sql) => {
  if (!sql.includes('?')) return sql;
  let index = 0;
  let quote = null;
  let out = '';
  for (const ch of sql) {
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === "'" || ch === '"') {
      quote = ch;
    } else if (ch === '?') {
      out += `$${++index}`;
      continue;
    }
    out += ch;
  }
  return out;
};

const toPgValue = (value) => {
  if (typeof value === 'boolean') return value ? 1 : 0;
  return value === undefined ? null : value;
};

const isInsert = (sql) => /^\s*INSERT\s/i.test(sql);

/** Run on a pool or client; returns [rows, fields] for reads, [{ insertId, affectedRows }] for writes. */
const run = async (target, sql, params = []) => {
  let text = toPgPlaceholders(sql);
  if (isInsert(text) && !/\bRETURNING\b/i.test(text)) text = `${text.trimEnd().replace(/;$/, '')} RETURNING id`;

  const result = await target.query(text, params.map(toPgValue));

  if (result.command === 'SELECT') return [result.rows, result.fields];
  return [{ insertId: result.rows?.[0]?.id ?? null, affectedRows: result.rowCount ?? 0, rows: result.rows }];
};

const withRetry = (fn) =>
  async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      if (!isTransientError(err)) throw err;
      logger.warn(`[DB] Transient error (${err.code || err.message}); retrying`);
      await new Promise((resolve) => setTimeout(resolve, 250));
      return fn(...args);
    }
  };

const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

const createPool = () => {
  const pgPool = new pg.Pool({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.name,
    // Serverless (Vercel) runs many short-lived copies of the app, each with its own pool, and a
    // frozen copy keeps its connections open. Small cloud databases allow few connections (Aiven
    // free: ~20), so there each copy holds one connection and drops it after a few idle seconds.
    max: isServerless ? 1 : 10,
    idleTimeoutMillis: isServerless ? 5_000 : 30_000,
    connectionTimeoutMillis: 20_000,
    keepAlive: true,
    // Sessions run in UTC so local dev and Vercel agree. The server also closes idle sessions itself:
    // Vercel freezes idle instances, so the client-side idle timer can't run and a frozen instance
    // would otherwise hold its connection until the database runs out of slots.
    options: `-c timezone=UTC -c idle_session_timeout=${isServerless ? 20_000 : 300_000} -c idle_in_transaction_session_timeout=60000`,
    // With a CA certificate the server is verified; without one the link is encrypted but unverified.
    ssl: env.db.ssl ? (env.db.sslCa ? { ca: env.db.sslCa, rejectUnauthorized: true } : { rejectUnauthorized: false }) : false,
  });

  // A dropped idle connection must not crash the process; the pool replaces it.
  pgPool.on('error', (err) => logger.warn(`[DB] Idle client error: ${err.message}`));

  const query = withRetry((sql, params) => run(pgPool, sql, params));

  return {
    query,
    execute: query,
    /** One dedicated connection, for transactions. Always release() it. */
    async getConnection() {
      const client = await pgPool.connect();
      const clientQuery = (sql, params) => run(client, sql, params);
      return {
        query: clientQuery,
        execute: clientQuery,
        beginTransaction: () => client.query('BEGIN'),
        commit: () => client.query('COMMIT'),
        rollback: () => client.query('ROLLBACK'),
        release: () => client.release(),
      };
    },
    end: () => pgPool.end(),
  };
};

// Reuse one pool across hot reloads and warm serverless invocations.
globalThis.__portfolioPool ??= createPool();
const pool = globalThis.__portfolioPool;

export default pool;
