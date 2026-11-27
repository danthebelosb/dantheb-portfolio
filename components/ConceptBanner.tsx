// Clean URLs by default (Vercel, Netlify). The private preview build sets NEXT_PUBLIC_LINK_EXT=.html.
const ext = process.env.NEXT_PUBLIC_LINK_EXT ?? '';

/** Mandatory notice: every demo is a fictional, conceptual project. */
export default function ConceptBanner({ className = '' }: { className?: string }) {
  return (
    <div role="note" className={`relative z-50 text-[12px] leading-tight tracking-wide ${className}`}>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 md:px-10">
        <p><strong className="font-semibold">Projeto conceitual.</strong> Empresa fictícia criada por Danthe Dev para portfólio. Não é um cliente real.</p>
        <a href={ext ? 'index.html' : './'} className="underline underline-offset-4 opacity-80 hover:opacity-100">← Voltar ao portfólio</a>
      </div>
    </div>
  );
}
