import type { ReactNode } from "react";

const P: Record<string, ReactNode> = {
  phone: <><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/><path d="M14 3.4a7.6 7.6 0 016.6 6.6M14 7.2a3.8 3.8 0 012.8 2.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
  user: <><circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 21c0-4.7 3.8-7.5 8.5-7.5s8.5 2.8 8.5 7.5z"/></>,
  globe: <><g fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></g></>,
  pin: <><path fillRule="evenodd" d="M12 22s7-6.6 7-12a7 7 0 10-14 0c0 5.4 7 12 7 12zm0-9.2a2.8 2.8 0 110-5.6 2.8 2.8 0 010 5.6z"/></>,
  mail: <><path d="M2 5h20L12 13z"/><path d="M2 6.9L12 15l10-8.1V19a1 1 0 01-1 1H3a1 1 0 01-1-1z"/></>,
  mobile: <><path fillRule="evenodd" d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm.5 3v11h9V5z"/><rect x="9.5" y="17.6" width="5" height="1.6" rx=".8"/></>,
  home: <><path fillRule="evenodd" d="M12 2.5L1.5 12H5v9h14v-9h3.5zM10 21v-5.5h4V21z"/></>,
  cart: <><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></>,
  truck: <><path d="M2 5a1 1 0 011-1h11a1 1 0 011 1v10H2zM16 8h3.4l2.6 3.5V15h-6z"/><circle cx="7" cy="17.6" r="2.3"/><circle cx="18" cy="17.6" r="2.3"/></>,
  card: <><path fillRule="evenodd" d="M3 4.5h18a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H3A1.5 1.5 0 011.5 18V6A1.5 1.5 0 013 4.5zM1.5 8.5v3h21v-3z"/></>,
  leaf: <><path d="M20.5 3.5C10 4 4.5 9.5 4.5 17c0 1 .1 1.8.3 2.5.8.2 1.7.3 2.7.3 8 0 13-6 13-16.3z"/><path d="M3 21.5c2-6 5-10 9-13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>,
  tag: <><path fillRule="evenodd" d="M2 12.2V3.5A1.5 1.5 0 013.5 2h8.7a1.5 1.5 0 011.06.44l8.3 8.3a1.5 1.5 0 010 2.12l-8.4 8.4a1.5 1.5 0 01-2.12 0l-8.3-8.3A1.5 1.5 0 012 12.2zM7.5 9.4a1.9 1.9 0 100-3.8 1.9 1.9 0 000 3.8z"/></>,
  users: <><circle cx="9" cy="8" r="3.8"/><path d="M1.5 20c0-3.8 3.2-6.2 7.5-6.2s7.5 2.4 7.5 6.2z"/><circle cx="17.5" cy="9" r="3"/><path d="M17.5 14c3 0 5 1.8 5 4.6V20h-4.2c0-2.3-.7-4.3-2-5.4.4-.4.8-.6 1.2-.6z"/></>,
  clock: <><path fillRule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 4h2v5.8l3.6 2.2-1 1.7-4.6-2.8z"/></>,
  box: <><path d="M12 2.5l8.5 4.2-8.5 4.3-8.5-4.3z"/><path d="M3.5 8.5L11 12.2V21l-7.5-3.8z"/><path d="M20.5 8.5L13 12.2V21l7.5-3.8z"/></>,
  building: <><path fillRule="evenodd" d="M3 21V4a1 1 0 011-1h9a1 1 0 011 1v4h6a1 1 0 011 1v12zM6 6h2v2H6zm4 0h2v2h-2zM6 10.5h2v2H6zm4 0h2v2h-2zM6 15h2v2H6zm4 0h2v2h-2zm6.5-4.5h2v2h-2zm0 4.5h2v2h-2z"/></>,
  bread: <><path fillRule="evenodd" d="M5.5 8.5A4 4 0 019.5 5h5a4 4 0 014 3.5v.4c.9.3 1.5 1.1 1.5 2 0 .9-.5 1.6-1.2 2V19a1 1 0 01-1 1H6.2a1 1 0 01-1-1v-6.1C4.5 12.5 4 11.800 4 10.900c0-.9.600-1.700 1.500-2zM9 9l1 3 1.200-.5-1-3zm4 0l1 3 1.200-.5-1-3z"/></>,
  chat: <><path fillRule="evenodd" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zM7.5 10.7a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zm4.5 0a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zm4.5 0a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z"/></>,
};

export default function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      {P[name]}
    </svg>
  );
}
