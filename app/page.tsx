const ext = process.env.NEXT_PUBLIC_LINK_EXT ?? '';

const demos = [
  { href: `construtora${ext}`, nome: 'Basalto Engenharia', seg: 'Construtora e engenharia' },
  { href: `fisioterapia${ext}`, nome: 'Âmbar Fisioterapia', seg: 'Clínica de fisioterapia' },
  { href: `pousada${ext}`, nome: 'Pousada Caldeira', seg: 'Hospedagem em Poços de Caldas' },
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-20">
      <p className="font-mono text-xs tracking-[.2em] text-neutral-500">DANTHE DEV · PRÉVIA INTERNA</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">Projetos conceituais</h1>
      <p className="mt-4 max-w-xl text-neutral-600">Sites de empresas fictícias criados para portfólio. O site principal da Danthe Dev ainda será construído.</p>
      <ul className="mt-12 divide-y border-y">
        {demos.map((d) => (
          <li key={d.href}><a href={d.href} className="flex items-center justify-between py-6 text-2xl hover:opacity-70"><span>{d.nome}</span><span className="text-base text-neutral-500">{d.seg} →</span></a></li>
        ))}
      </ul>
    </main>
  );
}
