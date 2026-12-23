import joi from 'joi';

export const leadSchema = joi.object({
  name: joi.string().trim().max(255).required(),
  email: joi.string().email().max(255).required(),
  phone: joi.string().trim().max(50).allow('', null),
  company: joi.string().trim().max(255).allow('', null),
  message: joi.string().trim().max(5000).allow('', null),
  reason: joi.string().max(100).default('other'),
  source: joi.string().max(100).default('popup'),
  visitor_id: joi.string().max(64).allow('', null),
});

export const leadStatusSchema = joi.object({
  status: joi.string().valid('new', 'contacted', 'replied', 'closed').required(),
});

export const leadNoteSchema = joi.object({
  note: joi.string().trim().max(5000).required(),
});
