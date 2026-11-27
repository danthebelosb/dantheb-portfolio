import type { Metadata } from 'next';
import './globals.css';
import '@fontsource-variable/inter-tight';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

export const metadata: Metadata = {
  title: { default: 'Danthe Dev — Sites para empresas', template: '%s' },
  description: 'Criação de sites institucionais, landing pages e redesign. Poços de Caldas, MG.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
