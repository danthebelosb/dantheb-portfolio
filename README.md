# Danthe Dev — site e projetos conceituais

App Next.js 15 + TypeScript + Tailwind CSS 4, exportado como site estático (`out/`).

## Comandos
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera out/ (site estático)
npm run typecheck
```
Para ver o build: `cd out && python3 -m http.server 4173` e abrir http://localhost:4173

## Rotas
- `/` — índice provisório dos projetos conceituais
- `/demos/construtora/` — Basalto Engenharia (fictícia)
- `/demos/fisioterapia/` — Âmbar Fisioterapia (fictícia)
- `/demos/pousada/` — Pousada Caldeira (fictícia)

Todas as demos exibem o aviso "Projeto conceitual" e usam `noindex`.
Fontes self-hosted via Fontsource (licença OFL). Nenhuma foto de terceiros: todas as ilustrações são SVG próprios.
