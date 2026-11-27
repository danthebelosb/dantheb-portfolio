import ConceptBanner from '../../components/ConceptBanner';
import Reveal from '../../components/Reveal';
import Goniometer from './Goniometer';
import BookingForm from './BookingForm';
import Photo from '../../components/Photo';

const serif = "[font-family:'Fraunces_Variable',Georgia,serif]";

const queixas = ['Dor lombar', 'Dor no pescoço', 'Joelho', 'Ombro', 'Pós-cirurgia', 'Lesão no esporte', 'Postura', 'Equilíbrio', 'Tendinite', 'Hérnia de disco'];

const especialidades = [
  { t: 'Ortopédica e dor', d: 'Coluna, articulações e dores persistentes. Avaliação detalhada e plano por objetivos.', tag: 'Mais procurada' },
  { t: 'Esportiva', d: 'Da lesão ao retorno ao esporte, com testes de força e critérios claros de alta.' },
  { t: 'Pilates clínico', d: 'Turmas de até 3 pessoas, com aparelhos e acompanhamento de fisioterapeuta.' },
  { t: 'Pós-operatório', d: 'Reabilitação após cirurgias de joelho, ombro, coluna e quadril, em contato com seu médico.' },
  { t: 'Neurológica', d: 'Mobilidade, equilíbrio e independência no dia a dia para adultos e idosos.' },
  { t: 'Atendimento domiciliar', d: 'Para quem ainda não consegue se deslocar, com agenda em Poços de Caldas.' },
];

const passos = [
  ['Conversa', 'Você conta sua história, rotina e o que quer voltar a fazer.'],
  ['Avaliação', 'Testes de movimento, força e amplitude, medidos e registrados.'],
  ['Plano', 'Objetivos com prazo, número estimado de sessões e exercícios para casa.'],
  ['Reavaliação', 'A cada etapa, medimos de novo. Você vê sua evolução em números.'],
];

const equipe = [
  ['ambar-equipe-marina', 'Marina Couto', 'Ortopedia e pilates'],
  ['ambar-equipe-rafael', 'Rafael Alvim', 'Fisioterapia esportiva'],
  ['ambar-equipe-luisa', 'Luísa Prado', 'Neurofuncional'],
];

export default function Page() {
  return (
    <div className="bg-[var(--bg)] text-[var(--ink)] [--accent-soft:#F0B48F] [--accent:#B4532A] [--bg:#F4EDE3] [--ink:#2B1B14] [--sage:#7D8A6C] [font-family:'Manrope_Variable',system-ui,sans-serif]">
      <Reveal />
      <ConceptBanner className="bg-[var(--ink)] text-[var(--bg)]" />

      <header className="sticky top-0 z-40 bg-[var(--bg)]/85 backdrop-blur">
        <nav aria-label="Principal" className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#inicio" className="flex items-center gap-2.5" aria-label="Âmbar Fisioterapia, início">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden><circle cx="16" cy="16" r="15" fill="var(--accent)" /><path d="M8 21c3-8 13-8 16 0" fill="none" stroke="var(--bg)" strokeWidth="2.2" strokeLinecap="round" /><circle cx="16" cy="11" r="2.6" fill="var(--bg)" /></svg>
            <span className={`${serif} text-2xl tracking-tight`}>Âmbar</span>
          </a>
          <ul className="hidden items-center gap-8 text-sm md:flex">
            <li><a href="#tratamentos" className="opacity-70 hover:opacity-100">Tratamentos</a></li>
            <li><a href="#primeira-consulta" className="opacity-70 hover:opacity-100">Primeira consulta</a></li>
            <li><a href="#equipe" className="opacity-70 hover:opacity-100">Equipe</a></li>
            <li><a href="#onde" className="opacity-70 hover:opacity-100">Onde estamos</a></li>
          </ul>
          <a href="#agendar" className="whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5">Agendar</a>
        </nav>
      </header>

      <main id="inicio">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-12 pt-10 md:grid-cols-12 md:px-10 md:pt-12">
            <div className="md:col-span-6">
              <p data-reveal className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm ring-1 ring-black/5">
                <span className="h-2 w-2 rounded-full bg-[var(--sage)]" /> Fisioterapia e pilates clínico em Poços de Caldas
              </p>
              <h1 className={`${serif} mt-7 text-[clamp(2.9rem,5.8vw,5.6rem)] font-[350] leading-[.98] tracking-[-.035em]`}>
                Volte a se mover<br /><em className="font-[300] text-[var(--accent)]">sem medo.</em>
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed opacity-75 md:text-xl">
                Tratamento individual, com avaliação medida e um plano que você entende. Sem fila de aparelhos, sem sessão no automático.
              </p>
              <div data-reveal style={{ ['--d' as string]: '240ms' }} className="mt-9 flex flex-wrap gap-3">
                <a href="#agendar" className="inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5">Agendar avaliação <span aria-hidden>→</span></a>
                <a href="#tratamentos" className="inline-flex items-center rounded-full px-7 py-4 font-semibold ring-1 ring-[var(--ink)]/20 hover:ring-[var(--ink)]">Ver tratamentos</a>
              </div>
            </div>
            <div className="relative md:col-span-6 md:col-start-7">
              <div className="aspect-[4/5] max-h-[76vh] w-full overflow-hidden rounded-[32px] md:ml-auto md:w-[88%]">
                <Photo name="ambar-hero" alt="Fisioterapeuta guiando o movimento do joelho de uma paciente deitada na maca" sizes="(min-width: 768px) 45vw, 100vw" priority />
              </div>
              <figure className="absolute -bottom-6 left-0 w-[62%] rounded-[24px] bg-[var(--bg)] p-4 shadow-[0_30px_60px_-25px_rgba(60,25,10,.45)] ring-1 ring-black/5 md:-left-4 md:w-[58%]">
                <Goniometer className="w-full text-[var(--ink)]" />
                <figcaption className="mt-1 text-center text-[11px] uppercase tracking-[.14em] opacity-70">Medimos para saber que você melhorou</figcaption>
              </figure>
            </div>
          </div>
          {/* complaints marquee */}
          <div className="mt-14 overflow-hidden border-y border-[var(--ink)]/10 bg-[var(--ink)] py-5 text-[var(--bg)]" aria-label="Queixas que tratamos">
            <div className="marquee flex w-max gap-10 whitespace-nowrap">
              {[...queixas, ...queixas].map((q, i) => (
                <span key={i} className={`${serif} flex items-center gap-10 text-3xl italic md:text-4xl`} aria-hidden={i >= queixas.length}>
                  {q}<span className="not-italic text-[var(--accent-soft)]">✳</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* TRATAMENTOS */}
        <section id="tratamentos" className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-8 md:grid-cols-12">
            <h2 data-reveal className={`${serif} text-5xl font-[350] leading-[1] tracking-tight md:col-span-6 md:text-6xl`}>Cada corpo pede <em className="text-[var(--accent)]">um caminho.</em></h2>
            <p data-reveal className="self-end text-lg leading-relaxed opacity-70 md:col-span-5 md:col-start-8">Seis frentes de atendimento, todas com o mesmo princípio: avaliação primeiro, objetivo claro e evolução acompanhada.</p>
          </div>
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {especialidades.map((e, i) => (
              <li key={e.t} data-reveal style={{ ['--d' as string]: `${(i % 3) * 80}ms` }} className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-white/55 p-7 ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1 hover:bg-[var(--ink)] hover:text-[var(--bg)]">
                <div className="flex items-start justify-between">
                  <span className={`${serif} text-5xl italic text-[var(--accent)] transition-colors group-hover:text-[var(--accent-soft)]`}>{String(i + 1).padStart(2, '0')}</span>
                  {e.tag && <span className="rounded-full bg-[var(--sage)]/20 px-3 py-1 text-xs font-semibold">{e.tag}</span>}
                </div>
                <div>
                  <h3 className={`${serif} text-3xl tracking-tight`}>{e.t}</h3>
                  <p className="mt-3 leading-relaxed opacity-70">{e.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* PRIMEIRA CONSULTA */}
        <section id="primeira-consulta" className="bg-[var(--sage)] text-[#F7F3EC]">
          <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
            <div className="md:col-span-5">
              <p data-reveal className="text-sm uppercase tracking-[.18em] opacity-75">Primeira consulta · 60 minutos</p>
              <h2 data-reveal className={`${serif} mt-6 text-5xl font-[350] leading-[1] tracking-tight md:text-6xl`}>Você sai sabendo <em>o que tem</em> e o que fazer.</h2>
              <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed opacity-85">Venha com roupa confortável e, se tiver, exames e pedidos médicos recentes.</p>
              <div data-reveal className="mt-10 aspect-[4/5] max-w-sm overflow-hidden rounded-[28px]">
                <Photo name="ambar-avaliacao" alt="Fisioterapeuta medindo a amplitude do cotovelo de um paciente com um goniômetro" sizes="(min-width: 768px) 30vw, 100vw" />
              </div>
            </div>
            <ol className="md:col-span-6 md:col-start-7">
              {passos.map(([t, d], i) => (
                <li key={t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-white/25 py-7">
                  <span className={`${serif} text-5xl italic leading-none opacity-60`}>{i + 1}</span>
                  <div><h3 className={`${serif} text-3xl`}>{t}</h3><p className="mt-2 leading-relaxed opacity-85">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTE / MANIFESTO */}
        <section className="mx-auto max-w-[1100px] px-5 py-24 text-center md:py-36">
          <p data-reveal className={`${serif} text-[clamp(2rem,4.6vw,3.8rem)] font-[320] leading-[1.12] tracking-tight`}>
            “Nosso trabalho não termina quando a dor passa. Termina quando você <em className="text-[var(--accent)]">confia no seu corpo</em> de novo.”
          </p>
          <p data-reveal className="mt-8 text-sm uppercase tracking-[.18em] opacity-70">Princípio da clínica</p>
        </section>

        {/* ESPAÇO */}
        <section className="mx-auto max-w-[1320px] px-5 pb-24 md:px-10 md:pb-32">
          <figure data-reveal className="relative overflow-hidden rounded-[32px]">
            <div className="aspect-[16/10] md:aspect-[21/9]"><Photo name="ambar-espaco" alt="Sala de pilates clínico com aparelhos reformer de madeira e janelas amplas" sizes="(min-width: 1320px) 1240px, 100vw" /></div>
            <figcaption className="absolute bottom-4 left-4 max-w-sm rounded-2xl bg-[var(--bg)]/90 p-5 backdrop-blur md:bottom-8 md:left-8">
              <p className={`${serif} text-2xl`}>O espaço</p>
              <p className="mt-1 text-sm opacity-75">Sala de pilates clínico com turmas de até 3 pessoas, luz natural e ambiente silencioso.</p>
            </figcaption>
          </figure>
        </section>

        {/* EQUIPE */}
        <section id="equipe" className="mx-auto max-w-[1320px] px-5 pb-24 md:px-10 md:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className={`${serif} text-5xl font-[350] tracking-tight md:text-6xl`}>Quem cuida de você</h2>
            <p data-reveal className="max-w-sm text-sm opacity-60">Profissionais fictícios, com retratos gerados por IA para este projeto conceitual.</p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {equipe.map(([img, nome, area], i) => (
              <li key={nome} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }} className="overflow-hidden rounded-[28px] ring-1 ring-black/5">
                <div className="aspect-[4/5] overflow-hidden"><Photo name={img} alt={`Retrato de ${nome}, profissional fictício`} sizes="(min-width: 768px) 33vw, 100vw" className="object-top" /></div>
                <div className="bg-white/55 p-6"><h3 className={`${serif} text-2xl`}>{nome}</h3><p className="mt-1 opacity-70">{area}</p></div>
              </li>
            ))}
          </ul>
        </section>

        {/* AGENDAR + ONDE */}
        <section id="agendar" className="bg-[#EADFD0]">
          <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
            <div id="onde" className="md:col-span-5">
              <h2 data-reveal className={`${serif} text-5xl font-[350] leading-[1] tracking-tight md:text-6xl`}>Agende sua <em className="text-[var(--accent)]">avaliação.</em></h2>
              <dl className="mt-12 grid gap-8">
                {[
                  ['Endereço', 'Endereço ilustrativo, Centro · Poços de Caldas, MG'],
                  ['Horários', 'Seg. a sex., 7h às 20h · Sáb., 8h às 12h'],
                  ['Pagamento', 'Particular, com recibo para reembolso do plano de saúde'],
                  ['Acessibilidade', 'Térreo, sem degraus, com estacionamento em frente'],
                ].map(([k, v]) => (
                  <div key={k} data-reveal className="grid grid-cols-[8rem_1fr] gap-4 border-t border-[var(--ink)]/15 pt-5">
                    <dt className="text-sm font-semibold">{k}</dt><dd className="opacity-75">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal className="md:col-span-6 md:col-start-7"><BookingForm /></div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--ink)] text-[var(--bg)]">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10">
          <p className={`${serif} text-[clamp(3rem,12vw,10rem)] font-[300] italic leading-none tracking-tight`}>Âmbar<span className="text-[var(--accent-soft)]">.</span></p>
          <div className="mt-10 flex flex-wrap justify-between gap-6 border-t border-white/15 pt-6 text-sm opacity-70">
            <p>Fisioterapia e pilates clínico · Poços de Caldas, MG</p>
            <p>Site conceitual · Design e desenvolvimento por Danthe Dev</p>
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <a href="#agendar" className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-4 font-semibold text-white shadow-xl md:hidden">Agendar avaliação →</a>
    </div>
  );
}
