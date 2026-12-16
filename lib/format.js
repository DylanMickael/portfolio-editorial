// Links and number formats; safe to use in client components (no content imported here).

/** Locale-prefixed site path: href('en', '/services/') -> '/en/services/'. External links pass through. */
export const href = (l, path) => (path.startsWith('/') && l !== 'fr' ? `/${l}${path}` : path);

/** Fills {name} placeholders. */
export const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');

const group = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const ar = n => `${group(n)} Ar`;
export const eur = (l, n) => (l === 'en' ? `€${n}` : `${n} €`);

/** "Label: value", with the no-break space French puts before a colon. */
export const labelled = (l, label, value) => `${label}${l === 'fr' ? '\u00a0' : ''}: ${value}`;

/** WhatsApp link with an optional pre-filled message. */
export const whatsapp = (number, text) => `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
