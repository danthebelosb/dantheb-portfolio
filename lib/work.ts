/** Projetos reais (produtos próprios) mostrados na home. */
export type Work = {
  id: string;
  shot: string; // prefixo em public/shots: <shot>-desk.webp e <shot>-mob.webp
  name: string;
  context: string;
  summary: string;
  built: string[];
  stack: string[];
  url: string;
  urlLabel: string;
  repo?: string;
  bg: string;
};

export const work: Work[] = [
  {
    id: 'welpet',
    shot: 'welpet',
    name: 'Welpet',
    context: 'Produto próprio, SaaS',
    summary: 'Sistema de gestão para pet shops e clínicas veterinárias. Cada empresa tem seu espaço, sua equipe e sua assinatura.',
    built: [
      'Agenda, clientes e pets, PDV, estoque, financeiro, vacinas, exames, internações e hotel',
      'Várias empresas na mesma base, isoladas por regras de segurança no Postgres (RLS)',
      'Convite de funcionários por e-mail e painel de administração',
      'Assinaturas mensais e anuais pelo Mercado Pago, com webhook atualizando o plano',
    ],
    stack: ['React 19', 'TypeScript', 'Supabase', 'Mercado Pago', 'Vercel'],
    url: 'https://welpe-delta.vercel.app',
    urlLabel: 'Abrir o Welpet',
    bg: 'linear-gradient(135deg,#DCEBFF 0%,#EDE7FF 100%)',
  },
  {
    id: 'fabula',
    shot: 'fabula',
    name: 'Fábula Mágica',
    context: 'Produto próprio, IA generativa',
    summary: 'Histórias infantis ilustradas por inteligência artificial, com a criança como personagem principal.',
    built: [
      'Texto e ilustrações gerados com Google Gemini, em seis estilos visuais',
      'Narração em áudio com ElevenLabs e leitor que vira as páginas como um livro',
      'Estante de livros, exportação em PDF e compartilhamento por link',
      'Loja de moedas com Mercado Pago e versão Android com Capacitor',
    ],
    stack: ['React 19', 'TypeScript', 'Gemini', 'ElevenLabs', 'Supabase', 'Capacitor'],
    url: 'https://fabula-magica-ai.vercel.app',
    urlLabel: 'Abrir o Fábula Mágica',
    bg: 'linear-gradient(135deg,#BFE6FF 0%,#FFE3F1 100%)',
  },
];

export const stack: [string, string[]][] = [
  ['Interface', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite']],
  ['Back-end e dados', ['Supabase (Postgres, Auth, RLS, Edge Functions)', 'Node.js', 'Funções serverless na Vercel']],
  ['Integrações', ['Mercado Pago', 'Google Gemini', 'ElevenLabs']],
  ['Mobile', ['Capacitor (Android)']],
  ['Design', ['Direção de arte', 'Tipografia', 'Identidade visual']],
];
