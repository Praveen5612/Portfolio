import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const generateToken = (payload) =>
  jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn });

/** Throws TokenExpiredError / JsonWebTokenError when invalid. */
export const verifyToken = (token) => jwt.verify(token, env.jwt.secret);
