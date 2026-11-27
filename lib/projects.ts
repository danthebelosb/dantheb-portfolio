export type Project = {
  slug: string;
  demo: string;
  name: string;
  segment: string;
  kind: string;
  summary: string;
  accent: string;
  bg: string;
  ink: string;
  palette: { hex: string; name: string }[];
  type: { display: string; body: string };
  signature: string;
  context: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  lighthouse: { perf: number; a11y: number; bp: number };
};

export const projects: Project[] = [
  {
    slug: 'basalto-engenharia',
    demo: 'construtora',
    name: 'Basalto Engenharia',
    segment: 'Construtora e engenharia',
    kind: 'Site institucional de página única',
    summary: 'Uma construtora que vende confiança: orçamento aberto, método claro e um pedido de visita técnica em três passos.',
    accent: '#FF5A1F', bg: '#0E0E0C', ink: '#EDEAE3',
    palette: [{ hex: '#0E0E0C', name: 'Grafite' }, { hex: '#EDEAE3', name: 'Concreto' }, { hex: '#FF5A1F', name: 'Sinalização' }],
    type: { display: 'Space Grotesk', body: 'JetBrains Mono para cotas e legendas' },
    signature: 'A fachada do prédio se desenha na tela como uma prancha técnica, com cotas e escala.',
    context: 'Construtora fictícia de Poços de Caldas que atende residências de alto padrão, pequenos edifícios e obras comerciais no Sul de Minas.',
    challenge: 'Quem contrata uma obra tem medo de atraso e de custo que cresce sem explicação. O site precisava transmitir controle e transparência antes mesmo da primeira conversa.',
    approach: [
      'Linguagem visual de projeto técnico: grade milimetrada, cotas e números de folha, para mostrar rigor sem precisar dizer.',
      'Método em cinco fases, cada uma com o documento que o cliente aprova, respondendo ao medo de surpresa.',
      'Obras mostradas em foto e, ao passar o mouse, no desenho do projeto: obra e projeto lado a lado.',
      'Pedido de orçamento em três etapas curtas, que qualifica o contato sem parecer um formulário longo.',
    ],
    deliverables: ['Direção de arte e logotipo', 'Página única responsiva', 'Ilustração SVG animada', 'Formulário em etapas', 'FAQ e rodapé completo'],
    lighthouse: { perf: 84, a11y: 96, bp: 100 },
  },
  {
    slug: 'ambar-fisioterapia',
    demo: 'fisioterapia',
    name: 'Âmbar Fisioterapia',
    segment: 'Clínica de fisioterapia',
    kind: 'Site institucional com agendamento',
    summary: 'Uma clínica que acolhe: tom humano, especialidades claras e agendamento sempre a um toque no celular.',
    accent: '#B4532A', bg: '#F4EDE3', ink: '#2B1B14',
    palette: [{ hex: '#F4EDE3', name: 'Linho' }, { hex: '#B4532A', name: 'Âmbar' }, { hex: '#7D8A6C', name: 'Sálvia' }, { hex: '#2B1B14', name: 'Café' }],
    type: { display: 'Fraunces', body: 'Manrope' },
    signature: 'Um goniômetro animado, o instrumento que mede a amplitude de movimento, vira o símbolo de que a evolução é medida.',
    context: 'Clínica fictícia de fisioterapia e pilates clínico em Poços de Caldas, com atendimento individual e domiciliar.',
    challenge: 'Quem procura fisioterapia normalmente está com dor e insegurança. O site precisava acalmar, explicar o que acontece na primeira consulta e facilitar o agendamento.',
    approach: [
      'Paleta quente e serifada, longe do branco-hospital, para um tom acolhedor.',
      'Lista de queixas comuns em movimento, para a pessoa se reconhecer em segundos.',
      'Primeira consulta explicada em quatro passos, tirando o medo do desconhecido.',
      'Botão de agendamento fixo no celular e formulário com escolhas rápidas em vez de campos longos.',
    ],
    deliverables: ['Direção de arte e logotipo', 'Página única responsiva', 'Ilustração SVG animada', 'Agendamento simulado', 'Seções de equipe e estrutura'],
    lighthouse: { perf: 81, a11y: 100, bp: 100 },
  },
  {
    slug: 'pousada-caldeira',
    demo: 'pousada',
    name: 'Pousada Caldeira',
    segment: 'Hospedagem e turismo',
    kind: 'Site de hotelaria com pedido de reserva',
    summary: 'Uma pousada boutique na cidade das águas termais: atmosfera primeiro, disponibilidade a um clique.',
    accent: '#C9A45C', bg: '#0F1A17', ink: '#EFE6D2',
    palette: [{ hex: '#0F1A17', name: 'Mata à noite' }, { hex: '#EFE6D2', name: 'Linho cru' }, { hex: '#C9A45C', name: 'Lareira' }, { hex: '#1B2C25', name: 'Serra' }],
    type: { display: 'Instrument Serif', body: 'Manrope' },
    signature: 'Uma paisagem noturna da caldeira vulcânica de Poços, com lua, névoa em movimento e vapor das águas termais.',
    context: 'Pousada boutique fictícia com nove suítes no alto de Poços de Caldas, voltada a casais e a quem viaja pelas termas.',
    challenge: 'Hospedagem se vende pelo desejo. O site precisava criar clima de viagem já na primeira tela e levar à reserva direta, sem depender só de plataformas.',
    approach: [
      'Primeira tela imersiva, ilustrada, com a busca de datas já disponível.',
      'Suítes em molduras de arco, cada uma vendida pela vista da janela.',
      'Roteiro da cidade feito "por quem mora aqui", com atrações reais de Poços.',
      'Cardápio do café da manhã tratado como peça editorial.',
    ],
    deliverables: ['Direção de arte e logotipo', 'Página única responsiva', 'Paisagem SVG animada', 'Busca de disponibilidade simulada', 'Seções de suítes, cidade e café'],
    lighthouse: { perf: 84, a11y: 100, bp: 100 },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
