// One SVG sprite per page; icons reference its symbols.
const round = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="ck" viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" {...round} strokeWidth="2" /></symbol>
      <symbol id="ar" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" {...round} strokeWidth="1.6" /></symbol>
      <symbol id="pl" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></symbol>
      <symbol id="cp" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 3.5V3a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></symbol>
      <symbol id="gl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" fill="none" stroke="currentColor" strokeWidth="1.6" /></symbol>
      <symbol id="mn" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></symbol>
      <symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></symbol>
      <symbol id="wa" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 8.5c0 3.5 2.6 6.5 6.3 6.5l.9-1.6-2-1-1 .9c-1-.5-2-1.5-2.4-2.5l.9-1-.9-2L9.9 7.6c-.6.2-.9.5-.9.9z" fill="currentColor" /></symbol>
      <symbol id="sd" viewBox="0 0 16 16"><path d="M2.5 8l11-5-4 11-2-4.5z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></symbol>
      <symbol id="bot" viewBox="0 0 24 24"><g {...round} strokeWidth="1.6"><rect x="4" y="8" width="16" height="11" rx="4" /><path d="M12 4.5V8M9.5 13v1M14.5 13v1M2.5 12.5v2M21.5 12.5v2" /><circle cx="12" cy="4" r="1" fill="currentColor" /></g></symbol>
      <symbol id="su" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></g></symbol>
      <symbol id="mo" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></symbol>
    </svg>
  );
}

/** <Icon id="ar" /> draws a symbol of the sprite. */
export const Icon = ({ id, className }) => <svg aria-hidden="true" className={className}><use href={`#${id}`} /></svg>;
