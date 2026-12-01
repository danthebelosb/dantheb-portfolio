# Danthe Dev — portfólio e projetos conceituais

Site pessoal da **Danthe Dev** (Poços de Caldas, MG), com estudos de caso e três sites conceituais completos feitos para mostrar como seria o site de pequenas empresas locais.

## Projetos conceituais

| Projeto | Rota | Segmento |
|---|---|---|
| Basalto Engenharia | `/construtora` | Construtora |
| Âmbar Fisioterapia | `/fisioterapia` | Clínica de fisioterapia |
| Pousada Caldeira | `/pousada` | Pousada / hospedagem |

Cada projeto tem também um estudo de caso em `/cases/[slug]`, com paleta de cores, tipografia e decisões de design.
As empresas são fictícias: todas as páginas exibem o aviso "Projeto conceitual" e usam `noindex`.

## Tecnologias

- **Next.js 15** (App Router) exportado como site estático (`output: 'export'`)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- Fontes self-hosted via Fontsource (licença OFL)
- Ilustrações em SVG próprio, sem fotos de terceiros
- Deploy na **Vercel**

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera out/ (site estático)
npm run typecheck
```

Para ver o build: `cd out && python3 -m http.server 4173` e abra http://localhost:4173.

### Variáveis opcionais

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canônica do site (sitemap, robots, metadados) |
| `PREVIEW=1` | Gera o build com caminhos relativos, para abrir de qualquer URL base |

Dados de contato (WhatsApp, e-mail, cidade) ficam em [`lib/site.ts`](lib/site.ts) e os projetos em [`lib/projects.ts`](lib/projects.ts).

## Estrutura

```
app/
├── (site)/            # Página inicial, estudos de caso e privacidade
├── construtora/       # Basalto Engenharia
├── fisioterapia/      # Âmbar Fisioterapia
└── pousada/           # Pousada Caldeira
components/            # Componentes compartilhados (banner conceitual, fotos, animações)
lib/                   # Dados do site e dos projetos
scripts/               # Ajustes pós-build do export estático
```

## Contato

Quer um site assim para sua empresa? Fale comigo pelo e-mail danthebelo40@gmail.com.
