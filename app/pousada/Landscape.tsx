/** Layered night landscape of the caldera hills with rising thermal steam. */
export default function Landscape() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#F4E9CF" /><stop offset=".6" stopColor="#F4E9CF" stopOpacity=".15" /><stop offset="1" stopColor="#F4E9CF" stopOpacity="0" /></radialGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1412" /><stop offset="1" stopColor="#1C2E28" /></linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <style>{`
        .pc-drift{animation:pc-drift 26s ease-in-out infinite alternate}
        .pc-drift2{animation:pc-drift 34s ease-in-out infinite alternate-reverse}
        .pc-steam{stroke-dasharray:6 14;animation:pc-steam 6s linear infinite}
        .pc-star{animation:pc-tw 4s ease-in-out infinite alternate}
        @keyframes pc-drift{from{transform:translateX(-40px)}to{transform:translateX(40px)}}
        @keyframes pc-steam{to{stroke-dashoffset:-200}}
        @keyframes pc-tw{from{opacity:.2}to{opacity:.9}}
      `}</style>
      <rect width="1440" height="900" fill="url(#sky)" />
      {Array.from({ length: 60 }).map((_, i) => (
        <circle key={i} className="pc-star" style={{ animationDelay: `${(i * 0.37) % 4}s` }} cx={(i * 397) % 1440} cy={(i * 131) % 420} r={i % 7 === 0 ? 1.6 : 0.9} fill="#F4E9CF" />
      ))}
      <circle cx="1080" cy="230" r="160" fill="url(#moon)" />
      <circle cx="1080" cy="230" r="46" fill="#F4E9CF" />
      {/* far ridge */}
      <path d="M0 560 C160 470 300 500 420 455 C560 400 640 470 760 440 C900 405 1000 380 1120 430 C1250 485 1350 450 1440 470 V900 H0Z" fill="#22382F" />
      <g className="pc-drift" filter="url(#blur)" opacity=".45"><ellipse cx="500" cy="560" rx="520" ry="40" fill="#C9D3C6" /></g>
      {/* mid ridge */}
      <path d="M0 640 C140 590 260 600 380 570 C520 535 600 600 740 590 C880 580 960 520 1100 560 C1240 600 1340 580 1440 600 V900 H0Z" fill="#17291F" />
      <g className="pc-drift2" filter="url(#blur)" opacity=".35"><ellipse cx="1000" cy="640" rx="600" ry="45" fill="#C9D3C6" /></g>
      {/* steam rising from the valley */}
      <g stroke="#E9DDC2" strokeOpacity=".35" strokeWidth="2" fill="none" strokeLinecap="round">
        {[1000, 1040, 1080, 1120].map((x, i) => (
          <path key={x} className="pc-steam" style={{ animationDelay: `${i * 0.8}s` }} d={`M${x} 700 C${x - 20} 650 ${x + 20} 620 ${x} 570 C${x - 20} 530 ${x + 10} 500 ${x} 460`} />
        ))}
      </g>
      {/* near hills */}
      <path d="M0 740 C200 690 360 720 520 700 C700 680 820 740 980 720 C1140 700 1300 690 1440 710 V900 H0Z" fill="#0E1C16" />
      {/* tiny lit windows of the pousada */}
      <g fill="#E8B866">
        <rect x="1180" y="696" width="5" height="7" /><rect x="1192" y="696" width="5" height="7" /><rect x="1204" y="694" width="5" height="9" opacity=".6" />
      </g>
      <path d="M1170 705 L1194 684 L1218 705" stroke="#E8B866" strokeOpacity=".5" fill="none" />
    </svg>
  );
}
