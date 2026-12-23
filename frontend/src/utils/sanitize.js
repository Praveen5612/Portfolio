import DOMPurify from 'dompurify'

/**
 * Clean HTML before it is rendered with dangerouslySetInnerHTML. Admin-written content (hero title,
 * about text, blog posts) may contain formatting, but never scripts, event handlers or javascript: links,
 * so a stolen admin session can't plant code that runs for every visitor.
 */
export const safeHtml = (html) => ({ __html: DOMPurify.sanitize(html ?? '', { USE_PROFILES: { html: true } }) })
