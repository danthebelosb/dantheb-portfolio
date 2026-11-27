import type { Metadata } from 'next';
import '@fontsource-variable/space-grotesk';

export const metadata: Metadata = {
  title: 'Basalto Engenharia — Projeto conceitual | Danthe Dev',
  description: 'Site conceitual de uma construtora fictícia em Poços de Caldas, criado por Danthe Dev para portfólio.',
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="basalto">{children}</div>;
}
