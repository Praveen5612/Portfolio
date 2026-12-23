/**
 * Every API response uses the same envelope, which the frontend's axios client unwraps:
 *   { success: true,  message, data, meta? }
 *   { success: false, message, error? }
 */
export const successResponse = (res, statusCode = 200, message = 'Success', data = {}, meta) =>
  res.status(statusCode).json({ success: true, message, data, ...(meta && { meta }) });

export const errorResponse = (res, statusCode = 500, message = 'Internal Server Error', error) =>
  res.status(statusCode).json({
    success: false,
    message,
    ...(error && { error: error instanceof Error ? error.message : error }),
  });
