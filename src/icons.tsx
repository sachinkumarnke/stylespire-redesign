// Inline SVG icons (24px, 1.75 stroke, currentColor) — no emoji icons.
const P: Record<string, React.ReactNode> = {
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="M6 6l12 12M18 6L6 18"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></>,
  heart: <path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7Z"/>,
  cart: <><path d="M3 4h2.5l2.2 11.5a2 2 0 0 0 2 1.5h8.4a2 2 0 0 0 2-1.6L21.5 8H6"/><circle cx="10" cy="20.5" r="1.4"/><circle cx="18" cy="20.5" r="1.4"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/></>,
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>,
  home: <><path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></>,
  phone: <path d="M5 4h4l1.5 5L8 11a13 13 0 0 0 5 5l2-2.5 5 1.5v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7 12 13l8.5-6"/></>,
  pin: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.8"/></>,
  truck: <><path d="M2.5 6h12v11h-12zM14.5 10h4l3 3.5V17h-7"/><circle cx="6.5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></>,
  cash: <><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5h.01M18 14.5h.01"/></>,
  return: <><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 4 4 9l4 5"/></>,
  check: <path d="M4.5 12.5 10 18 19.5 6.5"/>,
  shield: <><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/></>,
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>,
  chat: <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"/>,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></>,
  box: <><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  tag: <><path d="M3.5 3.5H12l8.5 8.5-8.5 8.5L3.5 12Z"/><circle cx="8" cy="8" r="1.6"/></>,
  ticket: <><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1a2.5 2.5 0 0 0 0-5Z"/><path d="M13 6v2M13 11v2M13 16v2"/></>,
  users: <><circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c1.2-3.4 3.8-5 6.5-5s5.3 1.6 6.5 5M16 5.6a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .7 3.4 2.2 4.2 4.7"/></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" transform="translate(-1 0)"/></>,
  shirt: <path d="M8.5 4 3 7.5 5.5 11 8 9.5V20h8V9.5L18.5 11 21 7.5 15.5 4a3.5 3.5 0 0 1-7 0Z"/>,
  settings: <><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></>,
  printer: <><path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M7 13.5h10v7H7Z"/></>,
  newspaper: <><path d="M4 5h13v15H6a2 2 0 0 1-2-2Z"/><path d="M17 8h2.5a1.5 1.5 0 0 1 1.5 1.5V18a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 13h6M7.5 17h4"/></>,
  spark: <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4Z"/>,
  chevD: <path d="m6 9.5 6 6 6-6"/>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></>,
  alert: <><path d="M12 4 2.8 20h18.4Z"/><path d="M12 10v4.5M12 17.2h.01"/></>,
  facebook: <path d="M14.5 8.5H17V5h-2.5A3.5 3.5 0 0 0 11 8.5V11H8.5v3H11v6h3.5v-6H17l.5-3h-3Z"/>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10.5 9.5 5 2.5-5 2.5Z"/></>,
  tiktok: <path d="M14.5 4v10.5a4 4 0 1 1-3.2-3.9M14.5 4c.4 2.8 2.3 4.6 5 5"/>,
  telegram: <path d="M21 4 3.5 11l6.5 2.5L12.5 20l3-4 4.5 3Z M10 13.5 21 4"/>,
  whatsapp: <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm4.2 11.6c-.2.6-1.2 1.1-1.7 1.2-.4 0-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .2 0 .7-.3 1Z"/>,
  // --- 004 Emerald Noir additions (aliases + new) ---
  sparkle: <><path d="M11 3l1.7 5L17.5 9.5 12.7 11 11 16l-1.7-5L4.5 9.5 9.3 8Z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/></>,
  cube: <><path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2M7.8 5.1l8.5 4.7"/></>,
  refresh: <><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.5V8h-4.5"/></>,
  x: <><path d="M6 6l12 12M18 6L6 18"/></>,
  chevU: <path d="m6 14.5 6-6 6 6"/>,
  chevL: <path d="m14.5 6-6 6 6 6"/>,
  chevR: <path d="m9.5 6 6 6-6 6"/>,
  arrowRight: <><path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5"/></>,
  arrowLeft: <><path d="M20 12H5M10.5 5.5 4 12l6.5 6.5"/></>,
  edit: <><path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4Z"/><path d="m14.5 6.5 3 3"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3.2"/></>,
  eyeOff: <><path d="M4 4l16 16M9.9 6.2A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17.6 17.6 0 0 1-3.3 3.7M6.1 8A16.9 16.9 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6M9.9 9.9a3.2 3.2 0 0 0 4.2 4.2"/></>,
  download: <><path d="M12 3.5v11M7 10l5 5 5-5M4 19.5h16"/></>,
  upload: <><path d="M12 14.5v-11M7 8l5-5 5 5M4 19.5h16"/></>,
  logout: <><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14M10 8l-4 4 4 4M6 12h11"/></>,
  layers: <><path d="m12 3 9 4.7-9 4.7-9-4.7Z"/><path d="m3.5 12.5 8.5 4.4 8.5-4.4M3.5 16.8l8.5 4.4 8.5-4.4"/></>,
  percent: <><path d="M18.5 5.5 5.5 18.5"/><circle cx="7.5" cy="7.5" r="2.8"/><circle cx="16.5" cy="16.5" r="2.8"/></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.6-4.8A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></>,
  mapPin: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.8"/></>,
  bag: <><path d="M5 8h14l-1.2 12.5H6.2Z"/><path d="M8.5 10.5V6.5a3.5 3.5 0 0 1 7 0v4"/></>,
  filter: <path d="M4 5h16l-6.2 7.2V19l-3.6 2v-8.8Z"/>,
  calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>,
  wallet: <><path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h12.5V7"/><path d="M3.5 7v10.5A2.5 2.5 0 0 0 6 20h14.5a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6A2.5 2.5 0 0 1 3.5 6.5Z"/><circle cx="16.8" cy="14" r="1.1"/></>,
  send: <><path d="M21 3.5 10.5 14M21 3.5 14 21l-3.5-7L3.5 10.5Z"/></>,
  external: <><path d="M14 4h6v6M20 4l-9 9M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7A1.5 1.5 0 0 1 5.5 5.5H11"/></>,
  checkCircle: <><circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.4"/></>,
  gift: <><rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v8.5h13V12M12 8v12.5M12 8s-4.5.2-4.5-2.3C7.5 3.4 12 3.8 12 8Zm0 0s4.5.2 4.5-2.3C16.5 3.4 12 3.8 12 8Z"/></>,
  flame: <path d="M12 21c-3.9 0-6.5-2.7-6.5-6.3 0-2.6 1.6-4.4 3-6.2.4 1 1 1.8 1.9 2.3C10.1 7.9 11.2 4.8 14 2.8c-.2 3 .8 4.7 2.1 6.4 1.2 1.6 2.4 3.2 2.4 5.5C18.5 18.3 15.9 21 12 21Z"/>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9Z"/></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2"/></>,
};
export const ICON_NAMES = Object.keys(P);
export function Icon({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg className={`ic-svg ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[name] || P.spark}
    </svg>
  );
}
export function StarRow({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="rating" aria-label={`${n} star rating`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
          fill={i <= Math.round(n) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round">
          {P.star}
        </svg>
      ))}
      <span className="rating-num">{n}</span>
    </span>
  );
}
