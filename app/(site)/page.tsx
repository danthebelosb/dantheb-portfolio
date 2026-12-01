import Reveal from '../../components/Reveal';
import { projects } from '../../lib/projects';
import { linkExt, site, waLink } from '../../lib/site';
import { stack, work } from '../../lib/work';
import { Footer, GhIcon, Header, WaIcon, ghUrl } from './_components/Chrome';
import ContactForm from './_components/ContactForm';
import Deck from './_components/Deck';
import { BrowserFrame, PhoneFrame } from './_components/Frames';

const servicos = [
  { t: 'Landing page', d: 'Uma página focada em uma oferta e uma ação: pedir orçamento, agendar ou chamar no WhatsApp.' },
  { t: 'Site institucional', d: 'Até cinco páginas com direção de arte sob medida, pronto para o Google e para o celular.' },
  { t: 'Redesign', d: 'Seu site já existe, mas não representa mais a empresa. Refaço sem perder o que funciona.' },
];

const host = (u: string) => u.replace(/^https?:\/\//, '');

const h2 = 'text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1] tracking-[-.045em]';

export default function Home() {
  return (
    <>
      <Reveal />
      <Header />
      <main className="overflow-x-clip">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[var(--accent)] opacity-[.10] blur-[120px]" />
          <div className="relative mx-auto max-w-[1320px] px-5 pt-14 md:px-8 md:pt-20">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--ink)]/10 bg-white/50 px-3.5 py-1.5 text-sm text-[var(--ink)]/75">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
              Aberto a novos projetos
            </p>
            <h1 className="mt-7 text-[clamp(3.4rem,10vw,9.5rem)] font-semibold leading-[.88] tracking-[-.06em]">
              Danthe <span className="font-serif font-normal italic tracking-[-.02em] text-[var(--accent)]">Belo</span>
            </h1>
            <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
              <p className="max-w-[34ch] text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-[1.2] tracking-[-.02em] md:col-span-7">
                Desenvolvedor full-stack em Poços de Caldas. Crio produtos web inteiros, do layout ao banco de dados, do pagamento ao app Android.
              </p>
              <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
                <a href="#projetos" className="rounded-full bg-[var(--ink)] px-7 py-4 text-lg font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent)]">Ver projetos</a>
                <a href={ghUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 rounded-full border border-[var(--ink)]/20 px-7 py-4 text-lg font-medium transition-colors hover:border-[var(--ink)]"><GhIcon />GitHub</a>
              </div>
            </div>
          </div>
          <div className="relative mx-auto mt-16 max-w-[1320px] px-5 pb-20 md:px-8">
            <Deck items={[...work.map((w) => ({ demo: w.shot, name: w.name, href: `#${w.id}`, url: host(w.url) })), ...projects.filter((p) => p.demo === 'pousada').map((p) => ({ demo: p.demo, name: p.name, href: '#sites' }))]} />
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="scroll-mt-20 border-t border-[var(--ink)]/10">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className={`${h2} max-w-3xl`}>Projetos</h2>
              <p className="max-w-md text-lg text-[var(--ink)]/65">Produtos que eu desenhei, programei e coloquei no ar, com usuários, login, banco de dados e pagamento de verdade.</p>
            </div>
            <div className="mt-16 grid gap-28">
              {work.map((w, i) => (
                <article key={w.id} id={w.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-12 [&>*]:min-w-0">
                  <div data-reveal className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`}>
                    <p className="text-sm text-[var(--ink)]/65">{w.context}</p>
                    <h3 className="mt-2 text-4xl font-semibold tracking-[-.04em] md:text-5xl">{w.name}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-[var(--ink)]/75">{w.summary}</p>
                    <h4 className="mt-8 text-sm font-medium text-[var(--ink)]/65">O que eu construí</h4>
                    <ul className="mt-3 grid gap-2.5 text-[15.5px] leading-snug">
                      {w.built.map((b) => <li key={b} className="flex gap-3"><span aria-hidden className="mt-[.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />{b}</li>)}
                    </ul>
                    <ul className="mt-7 flex flex-wrap gap-2 text-sm" aria-label="Tecnologias">
                      {w.stack.map((t) => <li key={t} className="rounded-full border border-[var(--ink)]/15 px-3 py-1">{t}</li>)}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href={w.url} target="_blank" rel="noopener" className="rounded-full bg-[var(--ink)] px-6 py-3 font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent)]">{w.urlLabel}</a>
                      {w.repo && <a href={w.repo} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/20 px-6 py-3 font-medium transition-colors hover:border-[var(--ink)]"><GhIcon />Ver o código</a>}
                    </div>
                  </div>
                  <div data-reveal className={`relative lg:col-span-7 ${i % 2 ? 'lg:order-1 lg:col-start-1' : ''}`}>
                    <div className="rounded-[28px] p-5 md:p-10" style={{ background: w.bg }}>
                      <BrowserFrame src={`shots/${w.shot}-desk.webp`} alt={`Tela do ${w.name} no computador`} url={host(w.url)} />
                    </div>
                    <PhoneFrame src={`shots/${w.shot}-mob.webp`} alt={`Tela do ${w.name} no celular`} className={`absolute -bottom-10 w-[24%] max-w-[180px] ${i % 2 ? '-left-3 md:-left-6' : '-right-3 md:-right-6'}`} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SITES CONCEITUAIS */}
        <section id="sites" className="scroll-mt-20 bg-[var(--ink)] text-[var(--paper)]">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className={`${h2} max-w-3xl`}>Sites para empresas</h2>
              <p className="max-w-md text-lg text-white/65">Três sites completos para negócios locais, cada um com identidade própria. As empresas são fictícias; o design e o código são reais e navegáveis.</p>
            </div>
            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
              {projects.map((p) => (
                <article key={p.slug} className="group">
                  <a href={`${p.demo}${linkExt}`} className="block overflow-hidden rounded-[18px] p-3 transition-transform duration-500 group-hover:-translate-y-1" style={{ background: p.bg }} aria-label={`Abrir o site ${p.name}`}>
                    <BrowserFrame src={`shots/${p.demo}-desk.webp`} alt="" url={`${p.demo}.exemplo.com.br`} />
                  </a>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-.03em]">{p.name}</h3>
                  <p className="mt-1 text-white/60">{p.segment}</p>
                  <div className="mt-4 flex gap-5 text-[15px]">
                    <a href={`${p.demo}${linkExt}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">Ver o site</a>
                    <a href={`cases/${p.slug}${linkExt}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">Ler o case</a>
                  </div>
                </article>
              ))}
            </div>

            <div id="servicos" className="mt-24 grid scroll-mt-24 gap-10 border-t border-white/15 pt-14 md:grid-cols-12">
              <div className="md:col-span-4">
                <h3 className="text-3xl font-semibold tracking-[-.035em]">Precisa de um site?</h3>
                <p className="mt-3 leading-relaxed text-white/65">Faço sites para pequenas empresas, com WhatsApp, formulário de contato, SEO técnico e publicação no seu domínio. Prazo e valor sob orçamento.</p>
                <a href={waLink()} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 font-medium text-[#08210F] transition-transform hover:-translate-y-0.5"><WaIcon />Pedir orçamento</a>
              </div>
              <dl className="grid gap-8 md:col-span-7 md:col-start-6 md:grid-cols-3">
                {servicos.map((s) => (
                  <div key={s.t}>
                    <dt className="text-xl font-semibold tracking-tight">{s.t}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-white/65">{s.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="mx-auto grid max-w-[1320px] scroll-mt-20 gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
          <div className="md:col-span-4">
            <h2 className={h2}>Com o que eu trabalho</h2>
            <p className="mt-5 max-w-sm text-lg text-[var(--ink)]/65">As ferramentas que uso nos projetos acima, no dia a dia.</p>
          </div>
          <dl className="md:col-span-8">
            {stack.map(([area, items]) => (
              <div key={area} className="grid gap-3 border-t border-[var(--ink)]/15 py-6 last:border-b sm:grid-cols-3">
                <dt className="font-medium text-[var(--ink)]/65">{area}</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-2 text-xl font-medium tracking-[-.02em] sm:col-span-2">
                  {items.map((t) => <span key={t}>{t}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="scroll-mt-20 border-y border-[var(--ink)]/10 bg-white/40">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
            <div className="md:col-span-4">
              <div className="relative aspect-square max-w-[360px] overflow-hidden rounded-[32px] bg-[var(--ink)]">
                <img src="img/danthe.webp" alt="Foto do Danthe" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <h2 className={h2}>Oi, eu sou o Danthe.</h2>
              <div className="mt-6 grid max-w-[62ch] gap-4 text-lg leading-relaxed text-[var(--ink)]/75">
                <p>Venho do design gráfico e estudo Ciência da Computação na PUC Minas. Juntei as duas coisas: penso na cara do produto e escrevo o código que faz ele funcionar.</p>
                <p>Gosto de levar uma ideia até o fim. No Welpet e no Fábula Mágica cuidei de tudo, da interface ao banco de dados, do login ao pagamento recorrente. Moro em Poços de Caldas e trabalho remoto com gente de qualquer lugar.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={ghUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 rounded-full border border-[var(--ink)]/20 px-6 py-3 font-medium transition-colors hover:border-[var(--ink)]"><GhIcon />github.com/{site.github}</a>
                <a href={`mailto:${site.email}`} className="rounded-full border border-[var(--ink)]/20 px-6 py-3 font-medium transition-colors hover:border-[var(--ink)]">{site.email}</a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="scroll-mt-20 px-3 py-3 md:px-5 md:py-5">
          <div className="mx-auto grid max-w-[1400px] gap-12 rounded-[36px] bg-white px-6 py-16 ring-1 ring-[var(--ink)]/10 md:grid-cols-12 md:px-14 md:py-24">
            <div className="md:col-span-5">
              <h2 className={h2}>Vamos conversar?</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--ink)]/70">Tem um projeto ou uma ideia? O jeito mais rápido é me chamar no WhatsApp. Eu respondo pessoalmente.</p>
              <a href={waLink('Olá, Danthe! Vi seu portfólio e quero conversar.')} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-medium text-[#08210F] transition-transform hover:-translate-y-0.5"><WaIcon />(35) 99913-7202</a>
              <p className="mt-8 text-[var(--ink)]/65">Prefere e-mail? <a href={`mailto:${site.email}`} className="text-[var(--ink)] underline underline-offset-4">{site.email}</a></p>
              <p className="mt-4 text-[var(--ink)]/65">{site.city}<br />Trabalho remoto em todo o Brasil</p>
            </div>
            <div className="md:col-span-6 md:col-start-7"><ContactForm whatsapp={site.whatsapp} email={site.email} /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
