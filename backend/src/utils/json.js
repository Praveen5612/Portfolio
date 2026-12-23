/**
 * Normalises a JSON column or form field into an array.
 * Accepts an array, a JSON string, or a comma-separated string; anything else becomes [].
 */
export const toArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== 'string' || value.trim() === '') return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return value.split(',').map((item) => item.trim()).filter(Boolean);
  }
};

/** Returns a copy of `row` with each named field normalised by toArray. */
export const parseArrayFields = (row, fields) => {
  if (!row) return row;
  const copy = { ...row };
  for (const field of fields) copy[field] = toArray(row[field]);
  return copy;
};
