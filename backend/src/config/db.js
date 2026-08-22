import mysql from 'mysql2/promise';
import { env } from './env.js';

const poolConfig = {
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.name,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 30000,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  connectTimeout: 20000,
};

if (env.db.ssl) {
  poolConfig.ssl = { rejectUnauthorized: false };
}

let pool;

if (!global.pool) {
  pool = mysql.createPool(poolConfig);

  // Helper to check for transient connection/DNS errors
  const isTransientError = (err) => {
    if (!err) return false;
    const code = err.code || '';
    const msg = err.message || '';
    return (
      code === 'ENOTFOUND' ||
      code === 'ECONNRESET' ||
      code === 'PROTOCOL_CONNECTION_LOST' ||
      code === 'ETIMEDOUT' ||
      code === 'EPIPE' ||
      code === 'ER_NET_READ_INTERRUPTED' ||
      msg.includes('ENOTFOUND') ||
      msg.includes('ECONNRESET') ||
      msg.includes('Connection lost')
    );
  };

  // Wrap query with single auto-retry for transient cloud database connection drops
  const rawQuery = pool.query.bind(pool);
  pool.query = async function (...args) {
    try {
      return await rawQuery(...args);
    } catch (err) {
      if (isTransientError(err)) {
        console.warn(`[MySQL Warning] Transient network error (${err.code || err.message}). Retrying query...`);
        await new Promise((resolve) => setTimeout(resolve, 250));
        return await rawQuery(...args);
      }
      throw err;
    }
  };

  // Wrap execute with single auto-retry
  const rawExecute = pool.execute.bind(pool);
  pool.execute = async function (...args) {
    try {
      return await rawExecute(...args);
    } catch (err) {
      if (isTransientError(err)) {
        console.warn(`[MySQL Warning] Transient network error (${err.code || err.message}). Retrying execute...`);
        await new Promise((resolve) => setTimeout(resolve, 250));
        return await rawExecute(...args);
      }
      throw err;
    }
  };

  global.pool = pool;
} else {
  pool = global.pool;
}

export const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Database connected successfully');
    conn.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
    throw err;
  }
};

export default pool;
