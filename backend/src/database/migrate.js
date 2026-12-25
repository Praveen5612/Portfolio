/**
 * Brings the PostgreSQL database up to the schema in schema.js, then makes sure an admin exists.
 * Every step checks the current state first, so it is safe to run any number of times.
 *
 *   npm run db:migrate
 */
import crypto from 'node:crypto';
import pool from '../config/db.js';
import { env } from '../config/env.js';
import logger from '../core/logger.js';
import { ROLES } from '../core/constants.js';
import { hashPassword } from '../utils/hash.js';
import { schemas, COLUMNS, INDEXES, FOREIGN_KEYS, RETIRED_TABLES } from './schema.js';

const q = (sql, params) => pool.query(sql, params).then(([rows]) => rows);

const tableName = (statement) => statement.match(/CREATE TABLE IF NOT EXISTS (\w+)/)[1];

const foreignKeyExists = async (name) =>
  (await q(`SELECT 1 FROM pg_constraint WHERE conname = ? AND contype = 'f'`, [name])).length > 0;

const createTables = async () => {
  for (const statement of schemas) await q(statement);
  logger.info(`Tables: ${schemas.length} checked`);
};

/** Postgres has no ON UPDATE CURRENT_TIMESTAMP; a trigger keeps updated_at current instead. */
const updatedAtTriggers = async () => {
  await q(`CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
    BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
    $$ LANGUAGE plpgsql`);
  const tables = schemas.filter((s) => /\bupdated_at\b/.test(s)).map(tableName);
  for (const table of tables) {
    await q(`CREATE OR REPLACE TRIGGER trg_${table}_updated_at BEFORE UPDATE ON ${table}
             FOR EACH ROW EXECUTE FUNCTION set_updated_at()`);
  }
  logger.info(`updated_at triggers: ${tables.length} tables`);
};

const addColumns = async () => {
  for (const [table, column, definition] of COLUMNS) {
    await q(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS ${column} ${definition}`);
  }
  logger.info(`Columns: ${COLUMNS.length} checked`);
};

const createIndexes = async () => {
  for (const [table, name, columns] of INDEXES) {
    await q(`CREATE INDEX IF NOT EXISTS ${name} ON ${table} (${columns})`);
  }
  logger.info(`Indexes: ${INDEXES.length} checked`);
};

const createForeignKeys = async () => {
  let added = 0;
  for (const fk of FOREIGN_KEYS) {
    if (await foreignKeyExists(fk.name)) continue;
    const [refTable, refColumn] = fk.references;

    // Rows pointing at parents that no longer exist would make the ALTER fail; resolve them the
    // same way the key will from now on.
    const orphanFilter = `${fk.column} IS NOT NULL AND NOT EXISTS (SELECT 1 FROM ${refTable} p WHERE p.${refColumn} = ${fk.table}.${fk.column})`;
    const [fixed] = await pool.query(
      fk.onDelete === 'CASCADE'
        ? `DELETE FROM ${fk.table} WHERE ${orphanFilter}`
        : `UPDATE ${fk.table} SET ${fk.column} = NULL WHERE ${orphanFilter}`,
    );
    if (fixed.affectedRows) logger.warn(`${fk.table}.${fk.column}: resolved ${fixed.affectedRows} orphaned row(s) (${fk.onDelete})`);

    await q(
      `ALTER TABLE ${fk.table} ADD CONSTRAINT ${fk.name} FOREIGN KEY (${fk.column})
       REFERENCES ${refTable} (${refColumn}) ON DELETE ${fk.onDelete}`,
    );
    added++;
  }
  logger.info(`Foreign keys: ${added} added, ${FOREIGN_KEYS.length - added} already present`);
};

const dropRetiredTables = async () => {
  for (const table of RETIRED_TABLES) {
    const [{ exists }] = await q('SELECT to_regclass(?) IS NOT NULL AS exists', [`public.${table}`]);
    if (!exists) continue;
    const [{ total }] = await q(`SELECT COUNT(*) AS total FROM ${table}`);
    if (total > 0) {
      logger.warn(`Kept retired table ${table}: it still has ${total} row(s).`);
      continue;
    }
    await q(`DROP TABLE ${table}`);
    logger.info(`Dropped retired table ${table} (empty)`);
  }
};

const ensureAdmin = async () => {
  const [{ total }] = await q('SELECT COUNT(*) AS total FROM admins');
  if (total > 0) return;

  const password = crypto.randomBytes(12).toString('base64url');
  await q('INSERT INTO admins (email, password, name, role) VALUES (?,?,?,?)', [
    env.admin.email,
    await hashPassword(password),
    env.admin.name,
    ROLES.SUPERADMIN,
  ]);
  logger.warn(`Created admin ${env.admin.email} with temporary password: ${password}`);
  logger.warn('Log in and change this password now. It will not be shown again.');
};

try {
  logger.info(`Migrating ${env.db.name} on ${env.db.host}:${env.db.port}`);
  await createTables();
  await addColumns();
  await updatedAtTriggers();
  await createIndexes();
  await createForeignKeys();
  await dropRetiredTables();
  await ensureAdmin();
  logger.info('Database is up to date.');
} catch (err) {
  logger.error(`Migration failed: ${err.code ?? ''} ${err.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
