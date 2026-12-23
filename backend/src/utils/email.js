import { transporter } from '../config/mail.js';
import { env } from '../config/env.js';
import logger from '../core/logger.js';

/**
 * Sends an email from the admin account. Never throws: returns true on success, false on failure,
 * so a mail outage cannot break the request that triggered it.
 */
export const sendEmail = async ({ to, subject, html, replyTo }) => {
  try {
    const info = await transporter.sendMail({
      // Address object: nodemailer 11 refuses hand-built "Name <addr>" strings that are malformed.
      from: { name: env.admin.name, address: env.gmail.user },
      to,
      subject,
      html,
      ...(replyTo && { replyTo }),
    });
    logger.info(`Email sent: ${info.messageId}`);
    return true;
  } catch (error) {
    logger.error(`Error sending email: ${error.message}`);
    return false;
  }
};
