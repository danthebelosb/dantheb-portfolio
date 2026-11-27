import type { Metadata } from 'next';
import '@fontsource-variable/geist';
import '@fontsource/instrument-serif/400-italic.css';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Danthe Dev · Sites para empresas em Poços de Caldas e todo o Brasil', template: '%s · Danthe Dev' },
  description: 'Sites institucionais, landing pages e redesign com direção de arte de designer gráfico e código moderno. Poços de Caldas, MG.',
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Danthe Dev', images: [{ url: 'og.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] [--accent-soft:#9DA8FF] [--accent:#2F3CFF] [--ink:#0E0E10] [--paper:#F3F1EC] [font-family:'Geist_Variable',system-ui,sans-serif] selection:bg-[var(--accent)] selection:text-white [&_.font-serif]:[font-family:'Instrument_Serif',Georgia,serif]">
      {children}
    </div>
  );
}
