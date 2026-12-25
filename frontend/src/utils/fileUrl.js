/**
 * Turns a stored file path into a URL the browser can load:
 * - full URLs (Cloudinary) are used as-is;
 * - local "/uploads/..." paths are served by the backend at its origin, not under /api.
 *   With the default same-origin setup (VITE_API_URL=/api, Vite proxy / Vercel) that's just the path.
 */
const apiUrl = import.meta.env.VITE_API_URL || '/api'
const backendOrigin = /^https?:\/\//.test(apiUrl) ? new URL(apiUrl).origin : ''

export const fileUrl = (path) => {
  if (!path) return null
  if (/^https?:\/\//.test(path)) return path
  return `${backendOrigin}${path.startsWith('/') ? path : `/${path}`}`
}
