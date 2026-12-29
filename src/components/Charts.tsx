"use client";
import { useInView } from "@/lib/useInView";

// Charts with example numbers say "Sample data". Pass live when the numbers come from the database.
export function ChartCard({ title, note, live = false, children }: { title: string; note: string; live?: boolean; children: React.ReactNode }) {
  return (
    <div className="card rounded-3xl bg-white p-6 text-[#111111] ring-1 ring-[#0b0b0b]/10">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold">{title}</h3>
          <p className="text-sm text-[#111111]/60">{note}</p>
        </div>
        {!live && <span className="shrink-0 rounded-full bg-[#0b0b0b] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ff6a13]">Sample data</span>}
      </div>
      {children}
    </div>
  );
}

export function BarChart({ data, unit = "" }: { data: { l: string; v: number }[]; unit?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div ref={ref} className="flex items-end gap-2" style={{ height: 210 }}>
      {data.map((d, i) => (
        <div key={d.l} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <span className="text-xs font-semibold">{d.v}{unit}</span>
          <div style={{ height: seen ? (d.v / max) * 150 : 0, transitionDelay: `${i * 70}ms` }}
            className={`w-full rounded-t-lg transition-all duration-700 ${d.v === max ? "bg-[#ff6a13]" : "bg-[#0b0b0b]"}`} />
          <span className="text-xs text-[#111111]/70">{d.l}</span>
        </div>
      ))}
    </div>
  );
}

export function LineChart({ data, labels }: { data: number[]; labels: string[] }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const min = Math.min(...data) * 0.9, max = Math.max(...data) * 1.05;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * 280 + 10, 105 - ((v - min) / (max - min)) * 95]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return (
    <div ref={ref}>
      <svg viewBox="0 0 300 120" className="w-full">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff6a13" stopOpacity=".35" /><stop offset="1" stopColor="#ff6a13" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 55, 85].map((y) => <line key={y} x1="10" x2="290" y1={y} y2={y} stroke="#111" strokeOpacity=".08" />)}
        <path d={`${line} L290,115 L10,115 Z`} fill="url(#lg)" style={{ opacity: seen ? 1 : 0, transition: "opacity 1s .6s" }} />
        <path d={line} fill="none" stroke="#ff6a13" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={seen ? 0 : 1} style={{ transition: "stroke-dashoffset 1.6s ease" }} />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#0b0b0b" style={{ opacity: seen ? 1 : 0, transition: `opacity .4s ${0.3 + i * 0.15}s` }} />)}
      </svg>
      <div className="flex justify-between text-xs text-[#111111]/70">{labels.map((l) => <span key={l}>{l}</span>)}</div>
    </div>
  );
}

export function Donut({ data }: { data: { l: string; v: number; c: string }[] }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const C = 2 * Math.PI * 40;
  const total = data.reduce((a, d) => a + d.v, 0);
  let acc = 0;
  return (
    <div ref={ref} className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 100 100" className="h-36 w-36 -rotate-90">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#111" strokeOpacity=".08" strokeWidth="14" />
        {data.map((d) => {
          const len = (d.v / total) * C, off = -acc;
          acc += len;
          return <circle key={d.l} cx="50" cy="50" r="40" fill="none" stroke={d.c} strokeWidth="14"
            strokeDasharray={`${seen ? Math.max(len - 1, 0) : 0} ${C}`} strokeDashoffset={off} style={{ transition: "stroke-dasharray 1.2s ease" }} />;
        })}
      </svg>
      <ul className="space-y-2 text-sm">
        {data.map((d) => (
          <li key={d.l} className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm" style={{ background: d.c }} />{d.l} <b>{d.v}%</b></li>
        ))}
      </ul>
    </div>
  );
}
