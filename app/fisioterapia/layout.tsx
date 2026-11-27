import type { Metadata } from 'next';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/manrope';

export const metadata: Metadata = {
  title: 'Âmbar Fisioterapia — Projeto conceitual | Danthe Dev',
  description: 'Site conceitual de uma clínica de fisioterapia fictícia, criado por Danthe Dev para portfólio.',
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
