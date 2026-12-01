/** Dados de contato reais da Danthe Dev. Preencha antes de divulgar o site. */
export const site = {
  name: 'Danthe Dev',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.danthedev.xyz',
  city: 'Poços de Caldas, MG',
  /** Somente dígitos com DDI, ex.: '5535999999999'. Vazio = formulário mostra aviso. */
  whatsapp: '5535999137202',
  email: 'danthebelo40@gmail.com',
  instagram: '',
  github: 'danthebelosb',
};

export const linkExt = process.env.NEXT_PUBLIC_LINK_EXT ?? '';

/** Link direto para o WhatsApp, com uma primeira mensagem já escrita. */
export const waLink = (text = 'Olá, Danthe! Vi seu site e quero conversar sobre um site para minha empresa.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
