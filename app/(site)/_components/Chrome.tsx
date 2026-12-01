import { linkExt, site, waLink } from '../../../lib/site';

export const home = linkExt ? 'index.html' : './';

export function WaIcon() {
  return <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 2.9 2.9 0 00-.9 2.2 5 5 0 001 2.7 11.5 11.5 0 004.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.2-1.2c-.1-.1-.3-.2-.6-.3z"/></svg>;
}

export function GhIcon() {
  return <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden><path fill="currentColor" d="M12 .5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0012 .5z"/></svg>;
}

export const ghUrl = `https://github.com/${site.github}`;

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
      <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden><rect width="28" height="28" rx="8" fill={dark ? 'var(--paper)' : 'var(--ink)'} /><path d="M8 7h6.5a7 7 0 010 14H8z" fill="none" stroke={dark ? 'var(--ink)' : 'var(--paper)'} strokeWidth="2.4" /><circle cx="21.5" cy="20.5" r="2.2" fill="var(--accent)" /></svg>
      <span>danthe<span className="text-[var(--accent)]">.</span>dev</span>
    </span>
  );
}

const nav = [['#projetos', 'Projetos'], ['#sites', 'Sites'], ['#stack', 'Stack'], ['#sobre', 'Sobre'], ['#contato', 'Contato']];

export function Header({ base = '' }: { base?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ink)]/[.07] bg-[var(--paper)]/80 backdrop-blur-md">
      <nav aria-label="Principal" className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href={base || home} aria-label="Danthe Dev, início"><Logo /></a>
        <ul className="hidden items-center gap-8 text-[15px] text-[var(--ink)]/70 md:flex">
          {nav.map(([h, l]) => <li key={h}><a href={`${base}${h}`} className="transition-colors hover:text-[var(--ink)]">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={ghUrl} target="_blank" rel="noopener" aria-label="GitHub do Danthe" className="grid h-11 w-11 place-items-center rounded-full text-xl text-[var(--ink)]/75 transition-colors hover:bg-[var(--ink)]/[.06] hover:text-[var(--ink)]"><GhIcon /></a>
          <a href={waLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-2.5 text-[15px] font-medium text-[var(--paper)] transition-colors hover:bg-[#1FA855]"><WaIcon /><span className="hidden sm:inline">Chamar no</span> WhatsApp</a>
        </div>
      </nav>
    </header>
  );
}

export function WaFloat() {
  return (
    <a href={waLink()} target="_blank" rel="noopener" aria-label="Chamar o Danthe no WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-[1.7rem] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.45)] transition-transform hover:scale-105"><WaIcon /></a>
  );
}

export function Footer({ base = '' }: { base?: string }) {
  return (
    <>
    <WaFloat />
    <footer className="bg-[var(--ink)] text-[var(--paper)]">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-20 md:px-8">
        <p className="max-w-4xl text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[.95] tracking-[-.045em]">
          Tem um projeto em mente? Me chama que a gente conversa.
        </p>
        <a href={waLink()} target="_blank" rel="noopener" className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-lg font-medium text-[#08210F] transition-transform hover:-translate-y-0.5"><WaIcon />Chamar no WhatsApp</a>
        <div className="mt-20 grid gap-8 border-t border-white/15 pt-8 text-sm text-white/65 sm:grid-cols-3">
          <div><Logo dark /><p className="mt-3">Desenvolvimento web, do design ao banco de dados<br />{site.city} · atendimento em todo o Brasil</p></div>
          <ul className="grid gap-2">
            {nav.map(([h, l]) => <li key={h}><a href={`${base}${h}`} className="hover:text-white">{l}</a></li>)}
          </ul>
          <ul className="grid gap-2">
            {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-white">WhatsApp (35) 99913-7202</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>}
            <li><a href={ghUrl} className="hover:text-white">github.com/{site.github}</a></li>
            {site.instagram && <li><a href={`https://instagram.com/${site.instagram}`} className="hover:text-white">@{site.instagram}</a></li>}
            <li><a href={`${base}privacidade${linkExt}`} className="hover:text-white">Política de privacidade</a></li>
            <li>© {new Date().getFullYear()} Danthe Dev</li>
          </ul>
        </div>
      </div>
    </footer>
    </>
  );
}
