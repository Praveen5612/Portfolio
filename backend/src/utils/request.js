/**
 * Client IP address. Relies on app.set('trust proxy', 1), so req.ip is the address
 * reported by the (single) trusted proxy rather than a spoofable X-Forwarded-For entry.
 */
export const getClientIp = (req) => (req.ip || req.socket?.remoteAddress || '127.0.0.1').replace(/^::ffff:/, '');

export const getUserAgent = (req) => req.headers['user-agent'] || 'Unknown';
