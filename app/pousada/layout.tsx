import type { Metadata } from 'next';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/manrope';

export const metadata: Metadata = {
  title: 'Pousada Caldeira — Projeto conceitual | Danthe Dev',
  description: 'Site conceitual de uma pousada fictícia em Poços de Caldas, criado por Danthe Dev para portfólio.',
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
