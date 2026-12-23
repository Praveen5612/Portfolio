import joi from 'joi';

export const contactSchema = joi.object({
  name: joi.string().trim().max(255).required(),
  email: joi.string().email().max(255).required(),
  phone: joi.string().trim().max(50).allow('', null),
  subject: joi.string().trim().max(255).allow('', null),
  message: joi.string().trim().max(5000).required(),
  visitor_id: joi.string().max(64).allow('', null),
});

export const replySchema = joi.object({
  reply_text: joi.string().trim().max(10000).required(),
});

export const contactStatusSchema = joi.object({
  status: joi.string().valid('new', 'read', 'replied', 'archived').required(),
});
