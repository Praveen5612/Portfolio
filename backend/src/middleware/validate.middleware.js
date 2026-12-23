import { errorResponse } from '../core/response.js';

/**
 * Validates req[source] against a Joi schema, strips unknown keys and applies defaults.
 * Express 5 makes req.query a read-only getter, so the cleaned value is redefined on the request.
 */
export const validateRequest = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source] ?? {}, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join(', ');
    return errorResponse(res, 400, 'Validation Error', message);
  }

  Object.defineProperty(req, source, { value, writable: true, enumerable: true, configurable: true });
  next();
};
