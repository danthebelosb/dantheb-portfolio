import { linkExt, site } from '../../../lib/site';

export const home = linkExt ? 'index.html' : './';

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
      <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden><rect width="28" height="28" rx="8" fill={dark ? 'var(--paper)' : 'var(--ink)'} /><path d="M8 7h6.5a7 7 0 010 14H8z" fill="none" stroke={dark ? 'var(--ink)' : 'var(--paper)'} strokeWidth="2.4" /><circle cx="21.5" cy="20.5" r="2.2" fill="var(--accent)" /></svg>
      <span>danthe<span className="text-[var(--accent)]">.</span>dev</span>
    </span>
  );
}

const nav = [['#trabalhos', 'Trabalhos'], ['#servicos', 'Serviços'], ['#processo', 'Processo'], ['#sobre', 'Sobre']];

export function Header({ base = '' }: { base?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ink)]/[.07] bg-[var(--paper)]/80 backdrop-blur-md">
      <nav aria-label="Principal" className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href={base || home} aria-label="Danthe Dev, início"><Logo /></a>
        <ul className="hidden items-center gap-8 text-[15px] text-[var(--ink)]/70 md:flex">
          {nav.map(([h, l]) => <li key={h}><a href={`${base}${h}`} className="transition-colors hover:text-[var(--ink)]">{l}</a></li>)}
        </ul>
        <a href={`${base}#contato`} className="whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-2.5 text-[15px] font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent)]">Pedir orçamento</a>
      </nav>
    </header>
  );
}

export function Footer({ base = '' }: { base?: string }) {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)]">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-20 md:px-8">
        <p className="max-w-4xl text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[.95] tracking-[-.045em]">
          Vamos fazer sua empresa <span className="font-serif font-normal italic text-[var(--accent-soft)]">parecer o que ela é.</span>
        </p>
        <a href={`${base}#contato`} className="mt-10 inline-flex rounded-full bg-[var(--accent)] px-7 py-4 text-lg font-medium text-white transition-transform hover:-translate-y-0.5">Pedir orçamento</a>
        <div className="mt-20 grid gap-8 border-t border-white/15 pt-8 text-sm text-white/65 sm:grid-cols-3">
          <div><Logo dark /><p className="mt-3">Design e desenvolvimento de sites<br />{site.city} · atendimento em todo o Brasil</p></div>
          <ul className="grid gap-2">
            {nav.map(([h, l]) => <li key={h}><a href={`${base}${h}`} className="hover:text-white">{l}</a></li>)}
          </ul>
          <ul className="grid gap-2">
            {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-white">WhatsApp (35) 99913-7202</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>}
            {site.instagram && <li><a href={`https://instagram.com/${site.instagram}`} className="hover:text-white">@{site.instagram}</a></li>}
            <li><a href={`${base}privacidade${linkExt}`} className="hover:text-white">Política de privacidade</a></li>
            <li>© {new Date().getFullYear()} Danthe Dev</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
