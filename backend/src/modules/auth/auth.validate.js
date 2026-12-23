import joi from 'joi';

export const loginSchema = joi.object({
  email: joi.string().email().max(255).required(),
  password: joi.string().max(128).required(),
});
