/** Small axonometric line sketches for the illustrative project cards. */
export default function Sketch({ variant }: { variant: 'casa' | 'torre' | 'galpao' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' as const };
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`g-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".08" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#g-${variant})`} />
      {variant === 'casa' && (
        <g {...common}>
          <path d="M60 220 L200 260 L340 220 L200 180 Z" />
          <path d="M90 214 V150 L200 182 V246" /><path d="M200 182 L320 148 V214" />
          <path d="M90 150 L210 116 L320 148" /><path d="M150 118 L270 86 L330 104 L210 138" />
          <path d="M240 172 V230 M280 160 V220" stroke="var(--accent)" />
          <path d="M120 175 L170 189 V215 L120 201 Z" />
        </g>
      )}
      {variant === 'torre' && (
        <g {...common}>
          <path d="M120 270 L200 290 L280 270 L200 250 Z" />
          <path d="M140 265 V60 L200 76 V285" /><path d="M200 76 L260 60 V265" /><path d="M140 60 L200 44 L260 60" />
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M140 ${80 + i * 19} L200 ${96 + i * 19} L260 ${80 + i * 19}`} strokeOpacity={i % 3 === 0 ? 1 : 0.45} />)}
          <path d="M200 76 V285" stroke="var(--accent)" />
        </g>
      )}
      {variant === 'galpao' && (
        <g {...common}>
          <path d="M40 230 L210 270 L360 220 L190 185 Z" />
          <path d="M60 226 V140 L210 176 V264" /><path d="M210 176 L345 140 V222" />
          <path d="M60 140 L135 105 L210 176" /><path d="M135 105 L275 72 L345 140" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${232 + i * 28} ${170 - i * 7} V${250 - i * 9}`} strokeOpacity=".5" />)}
          <path d="M100 236 V190 L160 204 V250" stroke="var(--accent)" />
        </g>
      )}
    </svg>
  );
}
