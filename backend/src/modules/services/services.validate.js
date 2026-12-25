import joi from 'joi';

export const serviceSchema = joi.object({
  title: joi.string().trim().max(255).required(),
  description: joi.string().trim().max(2000).required(),
  icon: joi.string().valid('code', 'server', 'cloud', 'cpu', 'layout', 'chart', 'lock', 'database').default('code'),
  tags: joi.array().items(joi.string().trim().max(50)).max(12).default([]),
  sort_order: joi.number().integer().min(0).default(0),
  is_active: joi.boolean().truthy('1', 1).falsy('0', 0).default(true),
});
