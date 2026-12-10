type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Arrow = ({ className = "arrow h-4 w-4" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Chevron = ({ className = "h-3.5 w-3.5" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="m6 9 6 6 6-6" /></svg>
);
export const MenuIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="M4 8h16M4 16h16" /></svg>
);
export const CloseIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Instagram = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
);
export const Facebook = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" /></svg>
);
export const WhatsApp = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}><path d="M4 20l1.2-3.8A8 8 0 1 1 8 19z" /><path d="M9 9.5c.3 2 2.2 4 4.5 4.6l1.1-1.1 1.8.8-.3 1.5c-3.4.3-7.4-3.4-7.3-6.9l1.4-.4.9 1.7z" /></svg>
);
export const Star = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>
);
export const Stars = ({ className = "flex gap-0.5 text-sage-deep" }: P) => (
  <span className={className} role="img" aria-label="5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
);
