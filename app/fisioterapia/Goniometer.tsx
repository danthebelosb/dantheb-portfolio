/** Goniometer (range-of-motion arc): the tool physios use to measure movement. Pure SVG + CSS. */
export default function Goniometer({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 37 }, (_, i) => i * 5);
  const R = 220;
  const pt = (deg: number, r: number) => {
    const a = (Math.PI * (180 - deg)) / 180;
    return [260 + r * Math.cos(a), 260 - r * Math.sin(a)];
  };
  return (
    <svg viewBox="0 0 520 300" className={className} aria-hidden="true">
      <style>{`
        .gn-arm{transform-origin:260px 260px;animation:gn-sweep 7s cubic-bezier(.45,.05,.25,1) infinite}
        .gn-fill{stroke-dasharray:691;stroke-dashoffset:691;animation:gn-fill 7s cubic-bezier(.45,.05,.25,1) infinite}
        @keyframes gn-sweep{0%,8%{transform:rotate(0deg)}45%,62%{transform:rotate(128deg)}95%,100%{transform:rotate(0deg)}}
        @keyframes gn-fill{0%,8%{stroke-dashoffset:691}45%,62%{stroke-dashoffset:200}95%,100%{stroke-dashoffset:691}}
      `}</style>
      <path d={`M40 260 A${R} ${R} 0 0 1 480 260`} fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="1" />
      <path className="gn-fill" d={`M40 260 A${R} ${R} 0 0 1 480 260`} fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
      {ticks.map((t) => {
        const long = t % 30 === 0;
        const [x1, y1] = pt(t, R - 18);
        const [x2, y2] = pt(t, R - (long ? 40 : 28));
        return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={long ? 0.7 : 0.3} strokeWidth="1" />;
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((t) => {
        const [x, y] = pt(t, R - 60);
        return <text key={t} x={x} y={t === 0 || t === 180 ? y - 10 : y + 4} textAnchor="middle" fontSize="12" fill="currentColor" fillOpacity=".55" fontFamily="Manrope Variable, sans-serif">{t}°</text>;
      })}
      <line x1="260" y1="260" x2="40" y2="260" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <g className="gn-arm">
        <line x1="260" y1="260" x2="40" y2="260" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="260" r="7" fill="var(--accent)" />
      </g>
      <circle cx="260" cy="260" r="12" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
      <circle cx="260" cy="260" r="3" fill="currentColor" />
    </svg>
  );
}
