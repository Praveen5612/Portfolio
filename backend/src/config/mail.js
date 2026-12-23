import nodemailer from 'nodemailer';
import { env } from './env.js';
import logger from '../core/logger.js';

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: env.gmail.user,
    pass: env.gmail.password,
  },
});

/** Non-fatal SMTP check, used at server start-up. */
export const verifyTransporter = async () => {
  try {
    await transporter.verify();
    logger.info('Mail server ready');
  } catch (error) {
    logger.warn(`Mail server connection failed: ${error.message}`);
  }
};
