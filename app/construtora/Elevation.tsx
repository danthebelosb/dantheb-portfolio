/** Technical elevation drawing of a fictional building, animated line-by-line. */
export default function Elevation({ className = '' }: { className?: string }) {
  const floors = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 520 620" className={`draw ${className}`} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke">
        {/* ground */}
        <line x1="10" y1="560" x2="510" y2="560" pathLength={1} style={{ ['--dd' as string]: '0s' }} />
        {/* main volume */}
        <rect x="90" y="120" width="250" height="440" pathLength={1} style={{ ['--dd' as string]: '.2s' }} />
        {/* cantilever volume */}
        <rect x="340" y="250" width="140" height="170" pathLength={1} style={{ ['--dd' as string]: '.5s' }} />
        {/* roof slab */}
        <line x1="70" y1="120" x2="360" y2="120" pathLength={1} style={{ ['--dd' as string]: '.6s' }} />
        {floors.map((f) => (
          <line key={f} x1="90" y1={190 + f * 62} x2="340" y2={190 + f * 62} pathLength={1} style={{ ['--dd' as string]: `${0.8 + f * 0.08}s` }} />
        ))}
        {/* windows */}
        {floors.slice(0, 5).map((f) =>
          [0, 1, 2].map((c) => (
            <rect key={`${f}-${c}`} x={110 + c * 72} y={140 + f * 62} width="52" height="34" pathLength={1} style={{ ['--dd' as string]: `${1.1 + (f * 3 + c) * 0.04}s` }} />
          ))
        )}
        {/* cantilever glazing */}
        {[0, 1, 2, 3].map((c) => (
          <line key={c} x1={365 + c * 30} y1="262" x2={365 + c * 30} y2="408" pathLength={1} style={{ ['--dd' as string]: `${1.4 + c * 0.06}s` }} />
        ))}
        {/* entrance */}
        <rect x="180" y="490" width="70" height="70" pathLength={1} style={{ ['--dd' as string]: '1.6s' }} />
      </g>
      {/* dimension lines in accent */}
      <g stroke="var(--accent)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <line x1="40" y1="120" x2="40" y2="560" pathLength={1} style={{ ['--dd' as string]: '1.8s' }} />
        <line x1="32" y1="120" x2="48" y2="120" pathLength={1} style={{ ['--dd' as string]: '1.9s' }} />
        <line x1="32" y1="560" x2="48" y2="560" pathLength={1} style={{ ['--dd' as string]: '1.9s' }} />
        <line x1="90" y1="590" x2="480" y2="590" pathLength={1} style={{ ['--dd' as string]: '2s' }} />
        <line x1="90" y1="582" x2="90" y2="598" pathLength={1} style={{ ['--dd' as string]: '2.1s' }} />
        <line x1="480" y1="582" x2="480" y2="598" pathLength={1} style={{ ['--dd' as string]: '2.1s' }} />
        <circle cx="480" cy="250" r="6" pathLength={1} style={{ ['--dd' as string]: '2.2s' }} />
      </g>
      <g fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1">
        <text x="22" y="345" transform="rotate(-90 22 345)" className="fade-in">+21,40 m</text>
        <text x="285" y="612" textAnchor="middle" className="fade-in">39,00 m</text>
        <text x="490" y="246" className="fade-in">A</text>
      </g>
    </svg>
  );
}
