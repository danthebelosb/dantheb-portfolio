/** Browser and phone frames around real screenshots of the demos. */
export function BrowserFrame({ src, alt, url, className = '', children, priority = false }: { src?: string; alt: string; url: string; className?: string; children?: React.ReactNode; priority?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-[#1a1a1c] shadow-[0_40px_80px_-30px_rgba(10,10,30,.55),0_0_0_1px_rgba(0,0,0,.08)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-1 text-[11px] text-white/60">{url}</span>
      </div>
      {children ?? <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />}
    </div>
  );
}

export function PhoneFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[34px] bg-[#111] p-[7px] shadow-[0_30px_60px_-20px_rgba(10,10,30,.6)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="block aspect-[390/844] w-full rounded-[28px] object-cover object-top" />
    </div>
  );
}

/** Full-page screenshot that scrolls inside the browser frame on hover/focus. */
export function ScrollShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group/shot relative aspect-[16/10] overflow-hidden" tabIndex={0} aria-label={`${alt}. Passe o mouse para rolar a página.`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute left-0 top-0 w-full transition-transform duration-[6s] ease-in-out [transform:translateY(0)] group-hover/shot:[transform:translateY(calc(-100%+min(62.5vw,690px)*.6))] group-focus/shot:[transform:translateY(calc(-100%+min(62.5vw,690px)*.6))]" />
    </div>
  );
}
