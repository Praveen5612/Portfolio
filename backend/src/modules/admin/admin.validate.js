import joi from 'joi';

export const updateProfileSchema = joi.object({
  name: joi.string().trim().min(2).max(100).required(),
  email: joi.string().email().max(255).required(),
});

export const updatePasswordSchema = joi.object({
  currentPassword: joi.string().required(),
  newPassword: joi.string().min(8).max(128).required(),
});
