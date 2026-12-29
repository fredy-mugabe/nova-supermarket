import type { ReactNode } from "react";
import Icon from "./Icons";

const W = "#fafaf8", O = "#ff6a13", K = "#0b0b0b";

const ART: Record<string, ReactNode> = {
  rice: <><path d="M28 22h44l-4-9H32z" fill="#e2e2dc" /><rect x="28" y="22" width="44" height="62" rx="6" fill={W} /><rect x="28" y="44" width="44" height="22" fill={O} />{[38, 50, 62].map((x) => <ellipse key={x} cx={x} cy="55" rx="4.5" ry="2.2" fill={W} transform={`rotate(-30 ${x} 55)`} />)}</>,
  sugar: <><path d="M28 22h44l-4-9H32z" fill="#e2e2dc" /><rect x="28" y="22" width="44" height="62" rx="6" fill="#f1e8d6" /><rect x="28" y="44" width="44" height="22" fill={K} />{[36, 47, 58].map((x) => <rect key={x} x={x} y="49" width="9" height="9" rx="1.5" fill={W} />)}</>,
  oil: <><rect x="43" y="14" width="14" height="8" rx="2" fill={K} /><rect x="44" y="20" width="12" height="16" fill="#ffd23f" /><rect x="34" y="34" width="32" height="52" rx="9" fill="#ffd23f" /><rect x="34" y="52" width="32" height="20" fill={W} /><path d="M50 55c-4 5-5 7-5 9a5 5 0 0010 0c0-2-1-4-5-9z" fill={O} /></>,
  "tomato-paste": <><rect x="28" y="30" width="44" height="50" rx="5" fill="#e63b2e" /><ellipse cx="50" cy="30" rx="22" ry="6" fill="#c4c4bd" /><ellipse cx="50" cy="80" rx="22" ry="6" fill="#b52a20" /><rect x="28" y="46" width="44" height="18" fill={W} /><circle cx="50" cy="55" r="6" fill="#e63b2e" /><path d="M50 48l-3 3 3-1 3 1z" fill="#2f9e44" /></>,
  flour: <><path d="M32 26q18-6 36 0l6 56q-24 8-48 0z" fill="#ead9b6" /><rect x="40" y="18" width="20" height="10" rx="3" fill="#c89b5f" /><ellipse cx="50" cy="58" rx="9" ry="14" fill={O} /><path d="M50 44v28M41 52q9 6 18 0" stroke="#2f9e44" strokeWidth="2.5" fill="none" /></>,
  potato: <>{[[38, 62, 19, 13, -20], [64, 62, 18, 12, 15], [51, 44, 17, 12, -5]].map(([x, y, rx, ry, r], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#c89b5f" transform={`rotate(${r} ${x} ${y})`} />)}{[[32, 62], [44, 66], [60, 60], [70, 66], [48, 42], [56, 47]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#a87b44" />)}</>,
  banana: <><rect x="20" y="24" width="9" height="14" rx="3" fill="#6b8e23" />{[0, 7, 14].map((d) => <path key={d} d="M25 38Q41 80 82 62Q52 70 31 34Z" fill="#ffd23f" stroke="#e0aa00" strokeWidth="1.2" transform={`translate(${d} ${-d * 1.1})`} />)}</>,
  avocado: <><path d="M50 12c-11 0-15 15-15 25 0 20-9 26-9 37a24 24 0 0048 0c0-11-9-17-9-37 0-10-4-25-15-25z" fill="#2f7d32" /><path d="M50 22c-8 0-11 12-11 20 0 16-7 21-7 30a18 18 0 0036 0c0-9-7-14-7-30 0-8-3-20-11-20z" fill="#c5e08a" /><circle cx="50" cy="66" r="10" fill="#8b5a2b" /></>,
  milk: <><path d="M32 34l8-15h20l8 15z" fill="#e2e2dc" /><rect x="32" y="34" width="36" height="52" fill={W} /><rect x="32" y="52" width="36" height="16" fill={O} /><path d="M50 54c-3 4-4 5-4 7a4 4 0 008 0c0-2-1-3-4-7z" fill={W} /></>,
  eggs: <>{[[40, 42], [60, 42]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="9" ry="12" fill="#f1e3c8" />)}{[[30, 54], [50, 54], [70, 54]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="9.5" ry="12.5" fill={W} />)}<path d="M15 58h70l-8 24H23z" fill="#c89b5f" /><path d="M24 66h52" stroke="#a87b44" strokeWidth="2" /></>,
  bread: <><path d="M18 60c0-16 13-27 32-27s32 11 32 27v22H18z" fill="#d98e3f" /><path d="M18 60c0-3 .5-6 1.5-8h61c1 2 1.500 5 1.500 8z" fill="#c27a2e" /><path d="M36 44l7 13M50 40l7 15M64 44l-7 13" stroke="#f1c27d" strokeWidth="4" strokeLinecap="round" /></>,
  water: <><rect x="43" y="10" width="14" height="9" rx="2" fill={K} /><rect x="44" y="18" width="12" height="16" fill="#5ab4f0" /><rect x="35" y="32" width="30" height="54" rx="9" fill="#5ab4f0" /><rect x="35" y="50" width="30" height="18" fill={W} /><path d="M39 59q3.500-5 7 0t7 0 7 0" stroke="#5ab4f0" strokeWidth="2.500" fill="none" /></>,
  juice: <><path d="M32 34l8-14h20l8 14z" fill="#e67800" /><rect x="32" y="34" width="36" height="52" fill="#ff8a00" /><path d="M56 22l6-12h7" stroke={W} strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="50" cy="62" r="12" fill={W} /><circle cx="50" cy="62" r="8.500" fill="#ffb02e" /><path d="M42 62h17M50 54v16" stroke={W} strokeWidth="1.500" /></>,
  soap: <><rect x="20" y="42" width="60" height="34" rx="9" fill={W} /><rect x="20" y="42" width="60" height="9" rx="4.500" fill="#e2e2dc" /><rect x="30" y="52" width="40" height="17" rx="5" fill="none" stroke={O} strokeWidth="3" />{[[74, 28, 7], [63, 19, 4.500], [85, 38, 3.500]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={W} strokeWidth="2" />)}</>,
};

// Products (or flavours) without photos yet borrow a matching drawing.
ART.fruitville = ART.juice;

export default function ProductArt({ id, className = "" }: { id: string; className?: string }) {
  const art = ART[id];
  if (!art) return <Icon name="cart" className={`text-[#ff6a13] ${className}`} />;
  return <svg viewBox="0 0 100 100" className={className} aria-hidden>{art}</svg>;
}
