import ConceptBanner from '../../components/ConceptBanner';
import Reveal from '../../components/Reveal';
import Landscape from './Landscape';
import Booking from './Booking';
import Photo from '../../components/Photo';

const serif = "[font-family:'Instrument_Serif',Georgia,serif]";

const suites = [
  { img: 'caldeira-suite-aurora', alt: 'Quarto com banheira junto à janela e vista para o vale com névoa ao amanhecer', nome: 'Suíte Aurora', area: '32 m²', cama: 'Queen', vista: 'Nascente sobre o vale', extra: 'Banheira de imersão' },
  { img: 'caldeira-suite-serra', alt: 'Quarto com cama king e varanda com rede voltada para a serra', nome: 'Suíte Serra', area: '38 m²', cama: 'King', vista: 'Mata e Serra de São Domingos', extra: 'Varanda com rede' },
  { img: 'caldeira-chale-fonte', alt: 'Chalé com lareira acesa, sofá de linho e deck com ofurô iluminado', nome: 'Chalé Fonte', area: '54 m²', cama: 'King + sofá-cama', vista: 'Jardim e espelho d’água', extra: 'Lareira e ofurô privativo' },
];

const passeios = [
  ['Thermas Antônio Carlos', 'Banhos e tratamentos com as águas que deram fama à cidade.'],
  ['Teleférico e Cristo Redentor', 'A vista mais conhecida de Poços, no alto da Serra de São Domingos.'],
  ['Recanto Japonês', 'Jardim de inspiração oriental, lagos e pontes para uma manhã tranquila.'],
  ['Fonte dos Amores', 'Cascata e escultura clássica, um dos cartões-postais da cidade.'],
  ['Véu das Noivas', 'Cachoeira urbana, bom passeio para o fim da tarde.'],
];

export default function Page() {
  return (
    <div className="bg-[#0F1A17] text-[#EFE6D2] [font-family:'Manrope_Variable',system-ui,sans-serif] selection:bg-[#C9A45C] selection:text-[#0F1A17]">
      <Reveal />
      <ConceptBanner className="bg-[#C9A45C] text-[#0F1A17]" />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <Landscape />
        <header className="relative z-10">
          <nav aria-label="Principal" className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-6 md:px-10">
            <a href="#inicio" className={`${serif} text-3xl tracking-tight`} aria-label="Pousada Caldeira, início">Caldeira<span className="text-[#C9A45C]">.</span></a>
            <ul className="hidden items-center gap-9 text-[13px] uppercase tracking-[.18em] text-[#EFE6D2]/75 md:flex">
              <li><a href="#suites" className="hover:text-[#EFE6D2]">Suítes</a></li>
              <li><a href="#experiencias" className="hover:text-[#EFE6D2]">A cidade</a></li>
              <li><a href="#cafe" className="hover:text-[#EFE6D2]">Café</a></li>
              <li><a href="#reservar" className="hover:text-[#EFE6D2]">Reservar</a></li>
            </ul>
            <a href="#reservar" className="whitespace-nowrap rounded-full border border-[#EFE6D2]/40 px-5 py-2.5 text-[13px] uppercase tracking-[.16em] transition-colors hover:bg-[#EFE6D2] hover:text-[#0F1A17]">Reservar</a>
          </nav>
        </header>
        <div id="inicio" className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 md:px-10 md:pb-14">
          <p data-reveal className="text-[12px] uppercase tracking-[.3em] text-[#C9A45C]">Pousada boutique · Poços de Caldas, MG</p>
          <h1 className={`${serif} mt-5 text-[clamp(3.4rem,10vw,9.5rem)] leading-[.9] tracking-[-.02em]`}>
            Onde a serra<br /><em className="text-[#E3C27C]">guarda o calor.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#EFE6D2]/75">
            Nove suítes no alto da cidade das águas termais. Silêncio, lareira acesa e café da manhã com o que o Sul de Minas tem de melhor.
          </p>
          <div data-reveal style={{ ['--d' as string]: '300ms' }} className="mt-10 max-w-4xl" id="reservar"><Booking /></div>
        </div>
      </section>

      <main>
        {/* INTRO */}
        <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
          <p data-reveal className="text-[12px] uppercase tracking-[.3em] text-[#C9A45C] md:col-span-3">A casa</p>
          <div className="md:col-span-8">
            <p data-reveal className={`${serif} text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.1]`}>
              Poços de Caldas nasceu dentro de uma antiga cratera vulcânica. A Caldeira fica na borda dela: <em className="text-[#E3C27C]">perto de tudo, longe do barulho.</em>
            </p>
            <div data-reveal className="mt-12 grid gap-8 text-[#EFE6D2]/70 sm:grid-cols-3">
              {[['9', 'suítes e chalés'], ['1', 'hectare de jardim'], ['24h', 'recepção']].map(([n, l]) => (
                <div key={l} className="border-t border-[#EFE6D2]/15 pt-5"><p className={`${serif} text-5xl text-[#EFE6D2]`}>{n}</p><p className="mt-1 text-sm uppercase tracking-[.16em]">{l}</p></div>
              ))}
            </div>
          </div>
          <figure data-reveal className="relative overflow-hidden rounded-[28px] md:col-span-12">
            <div className="aspect-[4/3] md:aspect-[21/9]"><Photo name="caldeira-casa" alt="Varanda da pousada com luzes acesas à noite, jardim com lanternas e serra ao fundo" sizes="(min-width: 1400px) 1320px, 100vw" /></div>
            <figcaption className="absolute bottom-4 right-5 text-[11px] uppercase tracking-[.2em] text-[#EFE6D2]/75">Imagem ilustrativa gerada por IA</figcaption>
          </figure>
        </section>

        {/* SUÍTES */}
        <section id="suites" className="bg-[#EFE6D2] text-[#0F1A17]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 data-reveal className={`${serif} text-6xl leading-none md:text-8xl`}>Suítes</h2>
              <p data-reveal className="max-w-sm text-[#0F1A17]/65">Cada quarto foi pensado para uma janela. Escolha a vista; o resto a gente cuida.</p>
            </div>
            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
              {suites.map((s, i) => (
                <article key={s.nome} data-reveal style={{ ['--d' as string]: `${i * 100}ms` }} className={`group ${i === 1 ? 'md:mt-20' : ''}`}>
                  <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] bg-[#0F1A17]">
                    <div className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"><Photo name={s.img} alt={s.alt} sizes="(min-width: 768px) 33vw, 100vw" /></div>
                  </div>
                  <h3 className={`${serif} mt-6 text-4xl`}>{s.nome}</h3>
                  <dl className="mt-4 grid grid-cols-2 gap-y-3 text-sm">
                    {[['Área', s.area], ['Cama', s.cama], ['Vista', s.vista], ['Destaque', s.extra]].map(([k, v]) => (
                      <div key={k}><dt className="text-[11px] uppercase tracking-[.18em] text-[#0F1A17]/45">{k}</dt><dd className="mt-0.5">{v}</dd></div>
                    ))}
                  </dl>
                  <a href="#reservar" className="mt-6 inline-flex items-center gap-2 border-b border-[#0F1A17]/30 pb-1 text-sm font-semibold hover:border-[#0F1A17]">Consultar tarifas <span aria-hidden>→</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIÊNCIAS */}
        <section id="experiencias" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p data-reveal className="text-[12px] uppercase tracking-[.3em] text-[#C9A45C]">A cidade</p>
              <h2 data-reveal className={`${serif} mt-5 text-5xl leading-[1] md:text-7xl`}>Poços pelas mãos de quem <em className="text-[#E3C27C]">mora aqui.</em></h2>
              <p data-reveal className="mt-6 text-[#EFE6D2]/65">No check-in, você recebe um roteiro feito pela nossa equipe, com horários e dicas para cada passeio.</p>
            </div>
            <ol className="md:col-span-7 md:col-start-6">
              {passeios.map(([t, d], i) => (
                <li key={t} data-reveal style={{ ['--d' as string]: `${i * 60}ms` }} className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-[#EFE6D2]/15 py-7 last:border-b">
                  <span className="text-sm text-[#C9A45C]">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className={`${serif} text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl`}>{t}</h3>
                    <p className="mt-2 text-[#EFE6D2]/60">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CAFÉ */}
        <section id="cafe" className="relative overflow-hidden bg-[#1B2C25]">
          <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
            <div>
              <p data-reveal className="text-[12px] uppercase tracking-[.3em] text-[#C9A45C]">Café da manhã · 7h às 10h30</p>
              <h2 data-reveal className={`${serif} mt-5 text-5xl leading-[1] md:text-7xl`}>Mesa mineira,<br /><em className="text-[#E3C27C]">sem pressa.</em></h2>
              <p data-reveal className="mt-6 max-w-md text-[#EFE6D2]/65">Servido à mesa, com produtores da região. O cardápio muda com a estação.</p>
              <div data-reveal className="mt-10 aspect-[4/5] max-w-md overflow-hidden rounded-t-[999px]">
                <Photo name="caldeira-cafe" alt="Mesa de café da manhã mineiro com pão de queijo, queijo, goiabada, bolo de fubá e café coado" sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
            </div>
            <div data-reveal className="self-center rounded-[28px] border border-[#EFE6D2]/15 p-8 md:p-12">
              <p className={`${serif} text-center text-3xl italic text-[#E3C27C]`}>Cardápio de inverno</p>
              <ul className="mt-8 grid gap-4">
                {[['Pão de queijo de polvilho azedo', 'forno a lenha'], ['Queijo canastra meia-cura', 'Serra da Canastra'], ['Doce de leite e goiabada cascão', 'da casa'], ['Café especial do Sul de Minas', 'coado na hora'], ['Bolo de fubá com erva-doce', 'receita da família']].map(([a, b]) => (
                  <li key={a} className="flex items-baseline gap-3 text-[#EFE6D2]/85">
                    <span>{a}</span><span aria-hidden className="flex-1 border-b border-dotted border-[#EFE6D2]/25" /><span className="text-sm italic text-[#EFE6D2]/50">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-[1400px] px-5 py-28 text-center md:px-10 md:py-40">
          <h2 data-reveal className={`${serif} text-[clamp(3rem,9vw,8rem)] leading-[.95]`}>A lareira <em className="text-[#E3C27C]">já está acesa.</em></h2>
          <a data-reveal href="#reservar" className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-9 py-5 font-semibold text-[#0F1A17] transition-colors hover:bg-[#E3C27C]">Reservar minha estadia <span aria-hidden>→</span></a>
        </section>
      </main>

      <footer className="border-t border-[#EFE6D2]/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8 px-5 py-12 md:px-10">
          <div><p className={`${serif} text-5xl`}>Caldeira<span className="text-[#C9A45C]">.</span></p><p className="mt-3 text-sm text-[#EFE6D2]/55">Endereço ilustrativo · Poços de Caldas, MG</p></div>
          <p className="text-sm text-[#EFE6D2]/55">Site conceitual · Design e desenvolvimento por Danthe Dev</p>
        </div>
      </footer>
    </div>
  );
}
