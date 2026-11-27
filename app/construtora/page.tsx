import ConceptBanner from '../../components/ConceptBanner';
import Reveal from '../../components/Reveal';
import Elevation from './Elevation';
import QuoteForm from './QuoteForm';
import Sketch from './Sketch';
import Photo from '../../components/Photo';

const servicos = [
  { n: '01', t: 'Residências de alto padrão', d: 'Do estudo do terreno à entrega das chaves, com projeto, aprovação na prefeitura e execução sob um único responsável técnico.' },
  { n: '02', t: 'Edifícios e incorporação', d: 'Viabilidade, compatibilização de projetos e gestão de obra para empreendimentos residenciais de pequeno e médio porte.' },
  { n: '03', t: 'Obras comerciais e galpões', d: 'Estruturas metálicas e pré-moldadas com prazos curtos e cronograma alinhado à operação do seu negócio.' },
  { n: '04', t: 'Reformas, retrofit e laudos', d: 'Diagnóstico de patologias, laudos técnicos e reformas planejadas para não parar sua casa ou empresa por mais tempo que o necessário.' },
];

const fases = [
  { f: 'Fase 01', t: 'Leitura do terreno', d: 'Visita técnica, sondagem e análise de legislação. Você sabe o que pode ser construído antes de gastar com projeto.' },
  { f: 'Fase 02', t: 'Projeto compatibilizado', d: 'Arquitetura, estrutura e instalações conversando entre si em modelo 3D. Menos improviso na obra.' },
  { f: 'Fase 03', t: 'Orçamento por etapa', d: 'Planilha aberta, item por item, com cronograma físico-financeiro. Nada de valor global sem explicação.' },
  { f: 'Fase 04', t: 'Execução com diário', d: 'Relatório semanal com fotos e avanço medido. Você acompanha a obra pelo celular, de onde estiver.' },
  { f: 'Fase 05', t: 'Entrega e garantia', d: 'Vistoria conjunta, manual do proprietário e acompanhamento no pós-obra.' },
];

const obras = [
  { img: 'basalto-obra-residencia', alt: 'Casa contemporânea em concreto e madeira em terreno inclinado na serra, ao entardecer', v: 'casa' as const, nome: 'Residência Serra de São Domingos', tipo: 'Residencial unifamiliar', area: '420 m²', prazo: '14 meses' },
  { img: 'basalto-obra-edificio', alt: 'Edifício residencial moderno de oito andares com varandas em rua arborizada', v: 'torre' as const, nome: 'Edifício Caldeira', tipo: 'Residencial multifamiliar', area: '3.800 m²', prazo: '26 meses' },
  { img: 'basalto-obra-galpao', alt: 'Galpão logístico em estrutura metálica grafite com docas de carga', v: 'galpao' as const, nome: 'Centro Logístico Sul de Minas', tipo: 'Comercial / logístico', area: '2.100 m²', prazo: '9 meses' },
];

const faq = [
  ['Vocês fazem só a obra ou também o projeto?', 'Os dois. Você pode contratar o pacote completo ou trazer um projeto pronto para execução. Nesse caso fazemos uma revisão técnica antes de orçar.'],
  ['Como funciona o pagamento?', 'Por etapa concluída e medida, conforme o cronograma físico-financeiro aprovado no contrato. Você nunca paga adiantado por algo que ainda não começou.'],
  ['Atendem fora de Poços de Caldas?', 'Sim, em todo o Sul de Minas e na região de São João da Boa Vista (SP). Para outras regiões, avaliamos caso a caso.'],
  ['Quanto custa a visita técnica?', 'A primeira visita para entender o terreno ou a reforma não tem custo dentro da nossa área de atendimento.'],
];

export default function Page() {
  return (
    <div className="bg-[#0E0E0C] text-[#EDEAE3] [--accent:#FF5A1F] [font-family:'Space_Grotesk_Variable',system-ui,sans-serif] selection:bg-[var(--accent)] selection:text-black">
      <Reveal />
      <ConceptBanner className="bg-[var(--accent)] text-[#0E0E0C]" />

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0E0C]/85 backdrop-blur">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10" aria-label="Principal">
          <a href="#topo" className="flex items-center gap-3" aria-label="Basalto Engenharia, início">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden><path d="M8 4h16l-3 24H11z M12 4l-2 24 M20 4l2 24" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 4h16" stroke="var(--accent)" strokeWidth="3" /></svg>
            <span className="text-lg font-bold tracking-tight">BASALTO<span className="hidden font-normal text-white/50 sm:inline"> engenharia</span></span>
          </a>
          <ul className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <li><a className="hover:text-white" href="#servicos">Serviços</a></li>
            <li><a className="hover:text-white" href="#metodo">Método</a></li>
            <li><a className="hover:text-white" href="#obras">Obras</a></li>
            <li><a className="hover:text-white" href="#faq">Dúvidas</a></li>
          </ul>
          <a href="#orcamento" className="whitespace-nowrap bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[#0E0E0C] transition-transform hover:-translate-y-0.5">Pedir orçamento</a>
        </nav>
      </header>

      <main id="topo">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />
          <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-12 md:grid-cols-12 md:items-center md:px-10 md:pb-20 md:pt-14">
            <div className="md:col-span-7">
              <p data-reveal className="font-mono text-[11px] tracking-[.25em] text-[var(--accent)]">POÇOS DE CALDAS · SUL DE MINAS</p>
              <h1 className="mt-6 text-[clamp(3rem,7.2vw,6.8rem)] font-bold leading-[.88] tracking-[-.045em]">
                Engenharia<br />que sustenta<br /><span className="text-[var(--accent)]">o tempo.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
                Projetamos e construímos residências, edifícios e obras comerciais com orçamento aberto por etapa e acompanhamento semanal. Você entende cada real investido.
              </p>
              <div data-reveal style={{ ['--d' as string]: '240ms' }} className="mt-10 flex flex-wrap gap-4">
                <a href="#orcamento" className="inline-flex items-center gap-3 bg-[var(--accent)] px-7 py-4 font-semibold text-[#0E0E0C] transition-transform hover:-translate-y-0.5">Agendar visita técnica <span aria-hidden>→</span></a>
                <a href="#obras" className="inline-flex items-center gap-3 border border-white/25 px-7 py-4 font-semibold transition-colors hover:border-white">Ver obras ilustrativas</a>
              </div>
            </div>
            <div className="relative md:col-span-5">
              <Elevation className="mx-auto w-full max-w-[520px] text-white/85" />
              <div className="absolute right-0 top-0 hidden border border-white/15 bg-[#0E0E0C] p-4 font-mono text-[10px] leading-5 tracking-[.15em] text-white/60 lg:block">
                <p className="text-[var(--accent)]">FOLHA 01/12 · ELEVAÇÃO NORTE</p>
                <p>ESC. 1:200 · DES. CONCEITUAL</p>
              </div>
            </div>
          </div>
          <div className="relative grid border-t border-white/10 font-mono text-[11px] tracking-[.18em] text-white/60 sm:grid-cols-3">
            {['PROJETO + EXECUÇÃO', 'ORÇAMENTO ABERTO POR ETAPA', 'RELATÓRIO SEMANAL DA OBRA'].map((t, i) => (
              <p key={t} className={`px-5 py-5 md:px-10 ${i ? 'border-t border-white/10 sm:border-l sm:border-t-0' : ''}`}><span className="mr-3 text-[var(--accent)]">0{i + 1}</span>{t}</p>
            ))}
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-b border-white/10 py-6" aria-hidden>
          <div className="marquee flex w-max gap-12 whitespace-nowrap text-5xl font-bold tracking-tight text-white/[.12] md:text-7xl">
            {Array.from({ length: 2 }).flatMap((_, k) => ['Residencial', '◆', 'Incorporação', '◆', 'Comercial', '◆', 'Galpões', '◆', 'Retrofit', '◆', 'Laudos', '◆'].map((w, i) => <span key={`${k}-${i}`} className={w === '◆' ? 'text-[var(--accent)]/60' : ''}>{w}</span>))}
          </div>
        </div>

        {/* FAIXA DE OBRA */}
        <figure className="relative h-[52vh] min-h-[320px] overflow-hidden border-b border-white/10 md:h-[70vh]">
          <Photo name="basalto-faixa-obra" alt="Edifício em construção com guindaste ao pôr do sol, colinas ao fundo" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0E0E0C] via-transparent to-transparent" />
          <figcaption className="absolute bottom-0 left-0 right-0 mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 pb-8 md:px-10">
            <p className="max-w-2xl text-3xl font-bold leading-[1] tracking-[-.03em] md:text-5xl">Cada etapa medida, fotografada e entregue no prazo combinado.</p>
            <p className="font-mono text-[10px] tracking-[.15em] text-white/70">IMAGEM ILUSTRATIVA GERADA POR IA</p>
          </figcaption>
        </figure>

        {/* SERVIÇOS */}
        <section id="servicos" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p data-reveal className="font-mono text-[11px] tracking-[.25em] text-[var(--accent)]">§ 01 — SERVIÇOS</p>
              <h2 data-reveal className="mt-5 text-4xl font-bold leading-[1] tracking-[-.03em] md:text-6xl">Do terreno vazio à chave na mão.</h2>
            </div>
            <ol className="md:col-span-8 md:col-start-6">
              {servicos.map((s, i) => (
                <li key={s.n} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }} className="group grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-white/15 py-8 last:border-b md:grid-cols-[5rem_1fr_1.1fr] md:gap-x-8">
                  <span className="font-mono text-sm text-white/55 transition-colors group-hover:text-[var(--accent)]">{s.n}</span>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.t}</h3>
                  <p className="col-start-2 mt-3 leading-relaxed text-white/60 md:col-start-3 md:mt-1">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* MÉTODO */}
        <section id="metodo" className="border-y border-white/10 bg-[#EDEAE3] text-[#0E0E0C]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <div className="grid items-end gap-10 md:grid-cols-12">
              <div className="md:col-span-6">
                <p data-reveal className="font-mono text-[11px] tracking-[.25em] text-[#C2410C]">§ 02 — MÉTODO</p>
                <h2 data-reveal className="mt-5 max-w-3xl text-4xl font-bold leading-[1] tracking-[-.03em] md:text-6xl">Obra sem surpresa é obra planejada.</h2>
                <p data-reveal className="mt-6 max-w-md leading-relaxed text-black/65">Cinco fases com entregas claras. Cada uma termina com um documento que você aprova antes de seguir.</p>
              </div>
              <div data-reveal className="aspect-[3/2] overflow-hidden md:col-span-6">
                <Photo name="basalto-metodo" alt="Engenheira de capacete revisando a planta do projeto dentro da obra" sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
            </div>
            <ol className="mt-16 grid gap-px bg-black/15 md:grid-cols-5">
              {fases.map((f, i) => (
                <li key={f.f} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className="group relative bg-[#EDEAE3] p-6 transition-colors hover:bg-[#0E0E0C] hover:text-[#EDEAE3] md:min-h-[340px]">
                  <span className="font-mono text-[11px] tracking-[.2em] text-[#C2410C]">{f.f.toUpperCase()}</span>
                  <p className="mt-10 text-6xl font-bold tracking-tighter text-black/10 transition-colors group-hover:text-[var(--accent)] md:mt-16">0{i + 1}</p>
                  <h3 className="mt-4 text-xl font-semibold">{f.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-70">{f.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* OBRAS */}
        <section id="obras" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal className="font-mono text-[11px] tracking-[.25em] text-[var(--accent)]">§ 03 — OBRAS</p>
              <h2 data-reveal className="mt-5 text-4xl font-bold leading-[1] tracking-[-.03em] md:text-6xl">Projetos em destaque</h2>
            </div>
            <p data-reveal className="max-w-sm font-mono text-[11px] leading-5 tracking-[.12em] text-white/50">OBRAS ILUSTRATIVAS, CRIADAS PARA ESTE SITE CONCEITUAL. NÃO REPRESENTAM EMPREENDIMENTOS REAIS.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {obras.map((o, i) => (
              <article key={o.nome} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className="group border border-white/15 transition-colors hover:border-[var(--accent)]">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-white/15 bg-[#0E0E0C]">
                  <Photo name={o.img} alt={o.alt} sizes="(min-width: 768px) 33vw, 100vw" className="transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-20" />
                  <div aria-hidden className="absolute inset-0 text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100"><Sketch variant={o.v} /></div>
                  <span className="absolute left-3 top-3 bg-[#0E0E0C]/80 px-2 py-1 font-mono text-[10px] tracking-[.15em] text-white/80">PASSE O MOUSE: PROJETO</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold tracking-tight">{o.nome}</h3>
                  <dl className="mt-5 grid grid-cols-3 gap-3 font-mono text-[11px] tracking-[.1em]">
                    {[['TIPO', o.tipo], ['ÁREA', o.area], ['PRAZO', o.prazo]].map(([k, v]) => (
                      <div key={k}><dt className="text-white/55">{k}</dt><dd className="mt-1 text-white/85">{v}</dd></div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* COMPROMISSOS */}
        <section className="border-y border-white/10">
          <div className="mx-auto grid max-w-[1400px] md:grid-cols-3">
            {[
              ['ART em toda obra', 'Responsabilidade técnica registrada no conselho profissional, sempre com engenheiro identificado.'],
              ['Preço por etapa', 'Planilha aberta e pagamentos atrelados a medições. Se o escopo mudar, você aprova o aditivo antes.'],
              ['Obra limpa e segura', 'Canteiro organizado, EPIs, descarte correto de resíduos e respeito aos vizinhos.'],
            ].map(([t, d], i) => (
              <div key={t} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }} className={`px-5 py-14 md:px-10 ${i ? 'border-t border-white/10 md:border-l md:border-t-0' : ''}`}>
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--accent)]" aria-hidden><path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ORÇAMENTO */}
        <section id="orcamento" className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p data-reveal className="font-mono text-[11px] tracking-[.25em] text-[var(--accent)]">§ 04 — ORÇAMENTO</p>
            <h2 data-reveal className="mt-5 text-5xl font-bold leading-[.95] tracking-[-.04em] md:text-7xl">Tem um terreno?<br /><span className="text-white/55">Vamos ler ele com você.</span></h2>
            <p data-reveal className="mt-8 max-w-md text-lg leading-relaxed text-white/65">Responda três perguntas e um engenheiro entra em contato para marcar a visita técnica.</p>
            <a data-reveal href="#orcamento" className="mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-1 text-white/80 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 2.9 2.9 0 00-.9 2.2 5 5 0 001 2.7 11.5 11.5 0 004.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.2-1.2c-.1-.1-.3-.2-.6-.3z" /></svg>
              Prefere conversar? Chame no WhatsApp (demonstração)
            </a>
          </div>
          <div data-reveal className="md:col-span-6 md:col-start-7"><QuoteForm /></div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-white/10">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-24 md:grid-cols-12 md:px-10">
            <h2 data-reveal className="text-4xl font-bold tracking-[-.03em] md:col-span-4 md:text-5xl">Dúvidas frequentes</h2>
            <div className="md:col-span-8">
              {faq.map(([q, a]) => (
                <details key={q} className="group border-t border-white/15 py-6 last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium md:text-2xl">
                    {q}<span aria-hidden className="font-mono text-[var(--accent)] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-relaxed text-white/60">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="overflow-hidden border-t border-white/10">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-16 md:grid-cols-4 md:px-10">
          <div className="text-sm leading-6 text-white/60"><p className="font-mono text-[11px] tracking-[.2em] text-white/55">ENDEREÇO</p><p className="mt-3">Endereço ilustrativo<br />Poços de Caldas · MG</p></div>
          <div className="text-sm leading-6 text-white/60"><p className="font-mono text-[11px] tracking-[.2em] text-white/55">CONTATO</p><p className="mt-3">contato@exemplo.com<br />(35) 0000-0000</p></div>
          <div className="text-sm leading-6 text-white/60"><p className="font-mono text-[11px] tracking-[.2em] text-white/55">HORÁRIO</p><p className="mt-3">Seg. a sex., 8h às 18h</p></div>
          <div className="text-sm leading-6 text-white/60"><p className="font-mono text-[11px] tracking-[.2em] text-white/55">SITE CONCEITUAL</p><p className="mt-3">Design e desenvolvimento por Danthe Dev</p></div>
        </div>
        <p aria-hidden className="mt-10 select-none text-center text-[23vw] font-bold leading-[.78] tracking-[-.06em] text-white/[.06]">BASALTO</p>
      </footer>
    </div>
  );
}
