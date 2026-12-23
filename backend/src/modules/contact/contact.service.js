import { ApiError } from '../../core/ApiError.js';
import contactModel from './contact.model.js';
import { sendEmail } from '../../utils/email.js';
import { env } from '../../config/env.js';
import { buildPaginationMeta } from '../../utils/pagination.js';
import { escapeHtml, textToHtml } from '../../utils/html.js';
import logger from '../../core/logger.js';

class ContactService {
  async createMessage(data, ip) {
    const id = await contactModel.createMessage(data, ip);

    // Admin notification (fire-and-forget: sendEmail never throws)
    sendEmail({
      to: env.admin.email,
      subject: `New Contact: ${data.subject || 'No Subject'}`,
      html: `<h3>New message from ${escapeHtml(data.name)}</h3>
             <p>Email: ${escapeHtml(data.email)}${data.phone ? `<br>Phone: ${escapeHtml(data.phone)}` : ''}</p>
             <p>${textToHtml(data.message)}</p>`,
      replyTo: data.email,
    }).then((sent) => sent || logger.warn(`Contact notification email failed for message ${id}`));

    return id;
  }

  async getMessages(status, page, limit, offset) {
    const { messages, total } = await contactModel.getMessages(status, limit, offset);
    return { data: messages, meta: buildPaginationMeta(total, page, limit) };
  }

  async getMessage(id) {
    const msg = await contactModel.getMessageById(id);
    if (!msg) {
      throw new ApiError(404, 'Message not found');
    }
    
    await contactModel.markAsRead(id);
    const replies = await contactModel.getReplies(id);
    
    return { ...msg, replies };
  }

  async replyToMessage(id, adminId, replyText) {
    const msg = await contactModel.getMessageById(id);
    if (!msg) {
      throw new ApiError(404, 'Message not found');
    }

    await contactModel.createReply(id, adminId, replyText);

    const emailSent = await sendEmail({
      to: msg.email,
      subject: `Re: ${msg.subject || 'Your contact message'}`,
      html: `<p>${textToHtml(replyText)}</p><br><hr><small>In reply to your message:</small><blockquote>${textToHtml(msg.message)}</blockquote>`
    });

    return emailSent;
  }

  async updateStatus(id, status) {
    await contactModel.updateStatus(id, status);
    return true;
  }

  async deleteMessage(id) {
    await contactModel.deleteMessage(id);
    return true;
  }
}

export default new ContactService();
