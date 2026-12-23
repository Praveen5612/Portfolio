import joi from 'joi';

export const serviceSchema = joi.object({
  title: joi.string().max(255).required(),
  description: joi.string().required(),
  icon: joi.string().max(100).default('code'),
  tags: joi.array().items(joi.string()).default([]),
  sort_order: joi.number().integer().default(0),
  is_active: joi.boolean().truthy('1', 1).falsy('0', 0).default(true),
});
