const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes user-supplied text before it goes into an HTML email. */
export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ENTITIES[ch]);

/** Escapes text and keeps its line breaks. */
export const textToHtml = (value = '') => escapeHtml(value).replace(/\r?\n/g, '<br>');
