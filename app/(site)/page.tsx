import Reveal from '../../components/Reveal';
import { projects } from '../../lib/projects';
import { linkExt, site, waLink } from '../../lib/site';
import { Footer, Header, WaIcon } from './_components/Chrome';
import ContactForm from './_components/ContactForm';
import Deck from './_components/Deck';
import { BrowserFrame, PhoneFrame, ScrollShot } from './_components/Frames';

const servicos = [
  { t: 'Landing page', d: 'Uma página focada em uma oferta e uma ação: pedir orçamento, agendar ou chamar no WhatsApp.', inc: ['Uma página longa e completa', 'Textos estruturados com você', 'Formulário ou botão de WhatsApp', 'SEO básico e métricas de acesso'] },
  { t: 'Site institucional', d: 'A casa digital da empresa: quem vocês são, o que fazem, onde estão e como falar com vocês.', inc: ['Até 5 páginas', 'Direção de arte sob medida', 'Página de serviços e contato', 'Pronto para o Google e o celular'], destaque: true },
  { t: 'Redesign', d: 'Seu site já existe, mas não representa mais o tamanho da empresa. Refazemos sem perder o que funciona.', inc: ['Diagnóstico do site atual', 'Nova direção visual', 'Reorganização do conteúdo', 'Migração cuidadosa'] },
];

const processo = [
  ['Conversa', 'Entendo seu negócio, seus clientes e o que o site precisa resolver.'],
  ['Proposta', 'Escopo, prazo e valor por escrito, antes de começar qualquer coisa.'],
  ['Direção de arte', 'Você aprova o visual em uma página real antes de seguirmos para o restante.'],
  ['Desenvolvimento', 'Site construído e testado no celular, no computador e na velocidade.'],
  ['Publicação', 'Domínio, hospedagem e ajustes finais. Você recebe tudo funcionando.'],
];

const faq = [
  ['Quanto custa um site?', 'Depende do tamanho e do que o site precisa fazer. Depois de uma conversa rápida, envio uma proposta com escopo, prazo e valor fechados, sem surpresa no meio do caminho.'],
  ['Preciso ter textos e fotos prontos?', 'Não. Organizamos o conteúdo juntos. Se você tiver fotos boas, usamos; se não, indico caminhos, de um ensaio a imagens licenciadas.'],
  ['O site vai funcionar bem no celular?', 'Sim. Cada página é desenhada e testada primeiro no celular, onde está a maior parte dos seus visitantes.'],
  ['E domínio e hospedagem?', 'Ajudo você a registrar o domínio (ex.: suaempresa.com.br) e a publicar o site. Os custos de domínio e hospedagem ficam no seu nome, para o site ser sempre seu.'],
  ['Vocês fazem loja virtual?', 'Não no momento. Meu foco é em sites institucionais, landing pages e redesign, onde consigo entregar com a qualidade que você está vendo aqui.'],
  ['Esses trabalhos do portfólio são de clientes?', 'Não. São projetos conceituais, com empresas fictícias, criados para mostrar como trabalho. Estão identificados assim em cada página.'],
];

export default function Home() {
  return (
    <>
      <Reveal />
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[var(--accent)] opacity-[.10] blur-[120px]" />
          <div className="relative mx-auto max-w-[1320px] px-5 pt-14 md:px-8 md:pt-20">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--ink)]/10 bg-white/50 px-3.5 py-1.5 text-sm text-[var(--ink)]/75">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
              Agenda aberta para novos projetos
            </p>
            <h1 className="mt-7 max-w-[16ch] text-[clamp(2.9rem,7.6vw,7.4rem)] font-semibold leading-[.92] tracking-[-.055em]">
              Seu site é a <span className="font-serif font-normal italic tracking-[-.02em] text-[var(--accent)]">primeira reunião</span> com o cliente.
            </h1>
            <div className="mt-9 flex flex-wrap items-end justify-between gap-8">
              <p className="max-w-xl text-lg leading-relaxed text-[var(--ink)]/70 md:text-xl">
                Crio sites para empresas que querem chegar a essa reunião bem apresentadas: direção de arte de designer gráfico, código moderno e tudo pensado para o cliente entrar em contato.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={waLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-4 text-lg font-medium text-white transition-transform hover:-translate-y-0.5"><WaIcon />Chamar no WhatsApp</a>
                <a href="#trabalhos" className="rounded-full border border-[var(--ink)]/20 px-7 py-4 text-lg font-medium transition-colors hover:border-[var(--ink)]">Ver trabalhos</a>
              </div>
            </div>
          </div>
          <div className="relative mx-auto mt-16 max-w-[1320px] px-5 pb-20 md:px-8">
            <Deck items={projects.map((p) => ({ demo: p.demo, name: p.name, href: `${p.demo}${linkExt}` }))} />
            <p className="mt-2 text-center text-xs text-[var(--ink)]/65">Projetos conceituais com empresas fictícias, criados para mostrar meu trabalho.</p>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-y border-[var(--ink)]/10 bg-[var(--ink)] py-5 text-[var(--paper)]" aria-hidden>
          <div className="marquee flex w-max gap-10 whitespace-nowrap text-2xl font-medium tracking-tight md:text-3xl">
            {Array.from({ length: 2 }).flatMap((_, k) => ['Sites institucionais', 'Landing pages', 'Redesign', 'Integração com WhatsApp', 'Direção de arte', 'SEO técnico', 'Feito para o celular'].map((w) => (
              <span key={`${k}${w}`} className="flex items-center gap-10">{w}<span className="font-serif text-3xl italic text-[var(--accent-soft)]">✦</span></span>
            )))}
          </div>
        </div>

        {/* TRABALHOS */}
        <section id="trabalhos" className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.95] tracking-[-.045em]">Trabalhos <span className="font-serif font-normal italic text-[var(--accent)]">selecionados</span></h2>
            <p data-reveal className="max-w-sm text-[var(--ink)]/65">Três sites completos, cada um com identidade própria. As empresas são fictícias; o design e o código são reais e navegáveis.</p>
          </div>
          <div className="mt-16 grid gap-28">
            {projects.map((p, i) => (
              <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-12">
                <div data-reveal className={`lg:col-span-4 ${i % 2 ? 'lg:order-2 lg:col-start-9' : ''}`}>
                  <p className="text-sm text-[var(--ink)]/65">0{i + 1} · {p.segment}</p>
                  <h3 className="mt-3 text-4xl font-semibold tracking-[-.04em] md:text-5xl">{p.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-[var(--ink)]/70">{p.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                    <li className="rounded-full border border-[var(--accent)]/40 px-3 py-1 text-[var(--accent)]">Projeto conceitual</li>
                    <li className="rounded-full border border-[var(--ink)]/15 px-3 py-1">{p.kind}</li>
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={`${p.demo}${linkExt}`} className="rounded-full bg-[var(--ink)] px-6 py-3 font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent)]">Ver o site</a>
                    <a href={`cases/${p.slug}${linkExt}`} className="rounded-full border border-[var(--ink)]/20 px-6 py-3 font-medium transition-colors hover:border-[var(--ink)]">Ler o case</a>
                  </div>
                </div>
                <div data-reveal className={`relative lg:col-span-8 ${i % 2 ? 'lg:order-1 lg:col-start-1' : ''}`}>
                  <div className="rounded-[28px] p-5 md:p-10" style={{ background: p.bg }}>
                    <BrowserFrame alt="" url={`${p.demo}.exemplo.com.br`}>
                      <ScrollShot src={`shots/${p.demo}-full.webp`} alt={`Página completa do site ${p.name}`} />
                    </BrowserFrame>
                  </div>
                  <PhoneFrame src={`shots/${p.demo}-mob.webp`} alt={`Versão para celular do site ${p.name}`} className={`absolute -bottom-10 w-[24%] max-w-[190px] ${i % 2 ? '-left-3 md:-left-6' : '-right-3 md:-right-6'}`} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SERVIÇOS */}
        <section id="servicos" className="scroll-mt-20 border-t border-[var(--ink)]/10 bg-white/40">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32">
            <h2 data-reveal className="max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.95] tracking-[-.045em]">O que eu faço, <span className="font-serif font-normal italic text-[var(--accent)]">sem enrolação.</span></h2>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {servicos.map((s, i) => (
                <div key={s.t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className={`flex flex-col rounded-[28px] p-8 ${s.destaque ? 'bg-[var(--ink)] text-[var(--paper)]' : 'bg-[var(--paper)] ring-1 ring-[var(--ink)]/10'}`}>
                  <h3 className="text-3xl font-semibold tracking-[-.035em]">{s.t}</h3>
                  <p className="mt-4 leading-relaxed opacity-75">{s.d}</p>
                  <ul className="mt-8 grid gap-3 border-t border-current/15 pt-6 text-[15px]">
                    {s.inc.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="text-[var(--accent)]">✓</span>{x}</li>)}
                  </ul>
                  <p className="mt-auto pt-10 text-sm opacity-65">Prazo e valor sob orçamento</p>
                </div>
              ))}
            </div>
            <p data-reveal className="mt-8 text-[var(--ink)]/65">Para qualquer projeto: botão e integração com WhatsApp, formulário de contato, SEO técnico e publicação no seu domínio. Loja virtual não está no cardápio por enquanto.</p>
          </div>
        </section>

        {/* DIFERENCIAL */}
        <section className="bg-[var(--accent)] text-white">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
            <h2 data-reveal className="text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.95] tracking-[-.045em] md:col-span-6">Design gráfico <span className="font-serif font-normal italic">antes</span> do código.</h2>
            <div className="grid gap-8 md:col-span-5 md:col-start-8">
              {[
                ['Cada site tem identidade', 'Nada de modelo pronto com troca de cor. Tipografia, cores e um elemento visual próprio para cada marca.'],
                ['Rápido e acessível', 'Código moderno e enxuto. Nas demos, o Lighthouse do Google marcou de 96 a 100 em acessibilidade (medido em 27/11/2026).'],
                ['Feito para converter', 'Cada seção leva o visitante a um próximo passo claro: orçamento, agendamento ou conversa.'],
              ].map(([t, d]) => (
                <div key={t} data-reveal className="border-t border-white/25 pt-6">
                  <h3 className="text-2xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSO */}
        <section id="processo" className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
          <h2 data-reveal className="max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.95] tracking-[-.045em]">Do primeiro “oi” ao <span className="font-serif font-normal italic text-[var(--accent)]">site no ar.</span></h2>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-[var(--ink)]/10 md:grid-cols-5">
            {processo.map(([t, d], i) => (
              <li key={t} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }} className="group bg-[var(--paper)] p-7 transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)] md:min-h-[300px]">
                <span className="font-serif text-6xl italic text-[var(--accent)] transition-colors group-hover:text-[var(--accent-soft)]">{i + 1}</span>
                <h3 className="mt-8 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed opacity-70">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="scroll-mt-20 border-y border-[var(--ink)]/10 bg-white/40">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
            <div data-reveal className="md:col-span-4">
              <div className="relative aspect-square max-w-[360px] overflow-hidden rounded-[32px] bg-[var(--ink)]">
                <img src="img/danthe.webp" alt="Foto do Danthe" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span className="absolute bottom-5 right-5 h-5 w-5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--paper)]" />
              </div>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p data-reveal className="text-sm text-[var(--ink)]/65">Sobre</p>
              <h2 data-reveal className="mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1] tracking-[-.04em]">Oi, eu sou o Danthe.</h2>
              <div data-reveal className="mt-6 grid gap-4 text-lg leading-relaxed text-[var(--ink)]/75">
                <p>Venho do design gráfico e hoje uno esse olhar ao desenvolvimento de sites. Moro em Poços de Caldas e atendo empresas daqui e de qualquer lugar do Brasil.</p>
                <p>Estou começando esta fase com poucos projetos por vez, de propósito. Você fala direto comigo do começo ao fim, e cada site recebe o mesmo cuidado que você vê nos trabalhos acima.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
          <h2 data-reveal className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1] tracking-[-.04em] md:col-span-4">Perguntas <span className="font-serif font-normal italic text-[var(--accent)]">frequentes</span></h2>
          <div className="md:col-span-8">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-t border-[var(--ink)]/15 py-6 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium tracking-tight md:text-2xl">
                  {q}<span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--ink)]/20 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--ink)]/70">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="scroll-mt-20 px-3 pb-3 md:px-5 md:pb-5">
          <div className="mx-auto grid max-w-[1400px] gap-12 rounded-[36px] bg-white px-6 py-16 ring-1 ring-[var(--ink)]/10 md:grid-cols-12 md:px-14 md:py-24">
            <div className="md:col-span-5">
              <h2 data-reveal className="text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.95] tracking-[-.045em]">Vamos <span className="font-serif font-normal italic text-[var(--accent)]">conversar?</span></h2>
              <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-[var(--ink)]/70">O jeito mais rápido é me chamar direto no WhatsApp. Eu respondo pessoalmente.</p>
              <a data-reveal href={waLink()} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-lg font-medium text-[#08210F] transition-transform hover:-translate-y-0.5"><WaIcon />(35) 99913-7202</a>
              <p data-reveal className="mt-6 text-[var(--ink)]/65">Se preferir, deixe os detalhes no formulário ao lado e a mensagem já sai pronta.</p>
              <p data-reveal className="mt-8 text-[var(--ink)]/65">Prefere e-mail? <a href={`mailto:${site.email}`} className="text-[var(--ink)] underline underline-offset-4">{site.email}</a></p>
              <p data-reveal className="mt-4 text-[var(--ink)]/65">{site.city}<br />Atendimento remoto em todo o Brasil</p>
            </div>
            <div data-reveal className="md:col-span-6 md:col-start-7"><ContactForm whatsapp={site.whatsapp} email={site.email} /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
