import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Reveal from '../../../../components/Reveal';
import { getProject, projects } from '../../../../lib/projects';
import { linkExt } from '../../../../lib/site';
import { Footer, Header } from '../../_components/Chrome';
import { BrowserFrame, PhoneFrame } from '../../_components/Frames';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name}: case`, description: p.summary } : {};
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const up = '../';
  return (
    <>
      <Reveal />
      <Header base={linkExt ? `${up}index.html` : up} />
      <main>
        <section className="mx-auto max-w-[1320px] px-5 pt-14 md:px-8 md:pt-20">
          <a href={`${linkExt ? `${up}index.html` : up}#sites`} className="text-sm text-[var(--ink)]/60 hover:text-[var(--ink)]">← Todos os sites conceituais</a>
          <p className="mt-10 inline-flex rounded-full border border-[var(--accent)]/40 px-3 py-1 text-sm text-[var(--accent)]">Projeto conceitual · empresa fictícia</p>
          <h1 className="mt-5 text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[.9] tracking-[-.055em]">{p.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-[var(--ink)]/70">{p.summary}</p>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--ink)]/15 pt-6 md:grid-cols-4">
            {[['Segmento', p.segment], ['Tipo', p.kind], ['Tecnologia', 'Next.js, TypeScript, Tailwind'], ['Ano', '2026']].map(([k, v]) => (
              <div key={k}><dt className="text-sm text-[var(--ink)]/65">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="mx-auto mt-14 max-w-[1400px] px-3 md:px-5">
          <div className="relative rounded-[36px] p-5 md:p-14" style={{ background: p.bg }}>
            <BrowserFrame src={`${up}shots/${p.demo}-desk.webp`} alt={`Página inicial do site ${p.name}`} url={`${p.demo}.exemplo.com.br`} priority />
            <PhoneFrame src={`${up}shots/${p.demo}-mob.webp`} alt={`Versão para celular do site ${p.name}`} className="absolute -bottom-8 right-6 w-[22%] max-w-[200px] md:right-14" />
          </div>
        </section>

        <section className="mx-auto grid max-w-[1320px] gap-16 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
          <div className="grid gap-12 md:col-span-7">
            {[['O contexto', p.context], ['O desafio', p.challenge]].map(([t, d]) => (
              <div key={t} data-reveal><h2 className="text-3xl font-semibold tracking-[-.035em]">{t}</h2><p className="mt-4 text-lg leading-relaxed text-[var(--ink)]/75">{d}</p></div>
            ))}
            <div data-reveal>
              <h2 className="text-3xl font-semibold tracking-[-.035em]">A abordagem</h2>
              <ol className="mt-6 grid gap-5">
                {p.approach.map((a, k) => (
                  <li key={k} className="grid grid-cols-[2.5rem_1fr] gap-3 text-lg leading-relaxed text-[var(--ink)]/75"><span className="font-serif text-3xl italic leading-none text-[var(--accent)]">{k + 1}</span>{a}</li>
                ))}
              </ol>
            </div>
          </div>
          <aside className="grid content-start gap-10 md:col-span-4 md:col-start-9">
            <div data-reveal className="rounded-[24px] bg-white/60 p-7 ring-1 ring-[var(--ink)]/10">
              <h2 className="text-sm text-[var(--ink)]/65">Paleta</h2>
              <ul className="mt-4 grid gap-3">
                {p.palette.map((c) => (
                  <li key={c.hex} className="flex items-center gap-3"><span className="h-10 w-10 rounded-xl ring-1 ring-black/10" style={{ background: c.hex }} /><span className="font-medium">{c.name}</span><span className="ml-auto font-mono text-sm text-[var(--ink)]/65">{c.hex}</span></li>
                ))}
              </ul>
              <h2 className="mt-8 text-sm text-[var(--ink)]/65">Tipografia</h2>
              <p className="mt-2 font-medium">{p.type.display}</p><p className="text-[var(--ink)]/65">{p.type.body}</p>
              <h2 className="mt-8 text-sm text-[var(--ink)]/65">Elemento-assinatura</h2>
              <p className="mt-2 leading-relaxed">{p.signature}</p>
            </div>
            <div data-reveal className="rounded-[24px] bg-[var(--ink)] p-7 text-[var(--paper)]">
              <h2 className="text-sm text-white/70">Entregáveis</h2>
              <ul className="mt-4 grid gap-2">{p.deliverables.map((d) => <li key={d} className="flex gap-3"><span aria-hidden className="text-[var(--accent-soft)]">✓</span>{d}</li>)}</ul>
              <h2 className="mt-8 text-sm text-white/70">Lighthouse no celular</h2>
              <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
                {[['Desempenho', p.lighthouse.perf], ['Acessibilidade', p.lighthouse.a11y], ['Boas práticas', p.lighthouse.bp]].map(([k, v]) => (
                  <div key={k as string} className="rounded-xl bg-white/10 py-3"><dd className="text-3xl font-semibold">{v}</dd><dt className="mt-1 text-[11px] text-white/65">{k}</dt></div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-white/70">Medido em 27/11/2026 com Lighthouse 12, perfil mobile, em servidor local sem compressão.</p>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-[1320px] px-5 pb-24 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-[var(--ink)]/15 p-8 md:p-12">
            <a href={`${up}${p.demo}${linkExt}`} className="rounded-full bg-[var(--accent)] px-7 py-4 text-lg font-medium text-white transition-transform hover:-translate-y-0.5">Navegar no site →</a>
            <a href={`${next.slug}${linkExt}`} className="group text-right"><span className="text-sm text-[var(--ink)]/65">Próximo case</span><span className="block text-3xl font-semibold tracking-[-.035em] group-hover:text-[var(--accent)]">{next.name} →</span></a>
          </div>
        </section>
      </main>
      <Footer base={linkExt ? `${up}index.html` : up} />
    </>
  );
}
