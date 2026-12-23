import fs from 'node:fs';
import path from 'node:path';
import joi from 'joi';

// Backend root (…/backend), independent of the process working directory.
export const ROOT_DIR = path.resolve(import.meta.dirname, '../..');

// Load backend/.env for local development. On Vercel the variables are injected directly.
const envFile = path.join(ROOT_DIR, '.env');
if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const schema = joi
  .object({
    PORT: joi.number().port().default(5000),
    NODE_ENV: joi.string().valid('development', 'production', 'test').default('development'),
    FRONTEND_URL: joi.string().required(),

    DB_HOST: joi.string().required(),
    DB_PORT: joi.number().port().default(5432),
    DB_USER: joi.string().required(),
    DB_PASSWORD: joi.string().required(),
    DB_NAME: joi.string().required(),
    DB_SSL: joi.boolean().default(true),
    // Optional CA certificate for verified TLS: a PEM string or a path to a .pem file.
    DB_SSL_CA: joi.string().allow('').optional(),

    JWT_SECRET: joi.string().min(32).required(),
    JWT_EXPIRES_IN: joi.string().default('7d'),

    GMAIL_USER: joi.string().email().required(),
    GMAIL_APP_PASSWORD: joi.string().required(),

    ADMIN_EMAIL: joi.string().email().required(),
    ADMIN_NAME: joi.string().required(),

    MAX_FILE_SIZE: joi.number().integer().positive().default(5 * 1024 * 1024),
    UPLOAD_PATH: joi.string().default('uploads'),

    PORTFOLIO_URL: joi.string().uri().required(),
    RESUME_URL: joi.string().uri().required(),
  })
  .unknown();

const { value: vars, error } = schema.validate(process.env, { abortEarly: false });

if (error) {
  throw new Error(`Invalid environment configuration: ${error.message}`);
}

/** DB_SSL_CA may hold the certificate itself (Vercel) or a path to it (local .env). */
const readCa = (value) => {
  if (!value) return undefined;
  if (value.includes('BEGIN CERTIFICATE')) return value.replace(/\\n/g, '\n');
  const file = path.resolve(ROOT_DIR, value);
  if (!fs.existsSync(file)) {
    throw new Error(
      `DB_SSL_CA points to a file that does not exist (${value}). On Vercel, set DB_SSL_CA to the certificate text itself (from -----BEGIN CERTIFICATE----- to -----END CERTIFICATE-----).`,
    );
  }
  return fs.readFileSync(file, 'utf8');
};

export const env = {
  port: vars.PORT,
  nodeEnv: vars.NODE_ENV,
  isProduction: vars.NODE_ENV === 'production',
  frontendUrl: vars.FRONTEND_URL,
  db: {
    host: vars.DB_HOST,
    port: vars.DB_PORT,
    user: vars.DB_USER,
    password: vars.DB_PASSWORD,
    name: vars.DB_NAME,
    ssl: vars.DB_SSL,
    sslCa: readCa(vars.DB_SSL_CA),
  },
  jwt: {
    secret: vars.JWT_SECRET,
    expiresIn: vars.JWT_EXPIRES_IN,
  },
  gmail: {
    user: vars.GMAIL_USER,
    password: vars.GMAIL_APP_PASSWORD,
  },
  admin: {
    email: vars.ADMIN_EMAIL,
    name: vars.ADMIN_NAME,
  },
  upload: {
    maxSize: vars.MAX_FILE_SIZE,
    // Absolute path so multer (writes) and express.static (reads) always agree.
    dir: path.resolve(ROOT_DIR, vars.UPLOAD_PATH),
  },
  urls: {
    portfolio: vars.PORTFOLIO_URL,
    resume: vars.RESUME_URL,
  },
};
