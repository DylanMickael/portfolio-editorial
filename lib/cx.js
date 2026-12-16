/** Joins class names, skipping empty ones. */
export const cx = (...c) => c.filter(Boolean).join(' ');
