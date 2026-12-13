# DESIGN.md — Site Oficial Eng. Rogério Batista de Jesus

Seguindo o **UI/UX & Frontend Engineering Playbook (L3VEL UP)** + `cara-propria` + `humanizer`.

## 1. Referências Reais do Setor e Direção de Arte
- **Referências do mesmo nicho (Engenharia Elétrica, Solar e Mobilidade Elétrica):**
  - **Kempower** (`https://kempower.com`) — Recarga rápida DC e eletropostos: blocos técnicos modulares, destaque claro de potências (kW) e leitura objetiva de infraestrutura.
  - **Span** (`https://www.span.io`) — Quadros elétricos inteligentes: tipografia limpa, contraste alto e linguagem acessível para proprietários de imóveis.
  - **Enphase Energy** (`https://enphase.com`) — Energia solar e microinversores: separação clara entre visão do cliente final e visão técnica/instalador.
  - **Wallbox** (`https://wallbox.com`) — Carregadores veiculares: fotografia real do equipamento instalado em primeiro plano.
  - **NEI Electric Power Engineering** (`https://www.neiengineering.com`) — Engenharia elétrica de alta tensão e subestações com diagramação editorial de escritório técnico.
  - **ON Energy** (Awwwards SOTD) — Qualidade de energia e estabilidade de rede: contraste escuro e estrutura técnica rigorosa.
- **Referências de engenharia de interface:** `Refero`, `Inspora`, `Uizze`, `Bencho`, `Arc UI` e `Kobra`.
- **Material:** Papel mineral frio (`#F4F5F2`), superfícies em branco limpo (`#FFFFFF`), rebaixo em concreto claro (`#E9ECE7`) e ancoragem escura em azul-marinho chumbo (`#0D1B2A`). Sem gradientes, sem vidro/glassmorphism e sem grid decorativo no Hero.
- **Cor de marca e ação:** Azul-marinho chumbo (`--acao: #0D1B2A`), cobre queimado industrial (`--marca: #B85D14` / `--marca-clara: #E08B44`) para destaques editoriais e foco, e verde seco (`--ok: #157347`) exclusivo para envio no WhatsApp e confirmação.
- **Tipografia:** `Bricolage Grotesque` (display, tracking `-0.025em` a `-0.032em`), `Instrument Sans` (corpo 16px, line-height `1.55`) e `IBM Plex Mono` (`tabular-nums` em métricas, siglas de estados, protocolos e JSON).

## 2. Engenharia Visual e Gate Anti-Slop
- **Raio Concêntrico (`R_outer = R_inner + padding`):**
  - Molduras de fotos e cards Bento: `--r-outer: 20px` com `p-2` (8px) envolvendo mídia interna `--r-inner: 12px`.
  - Controles e botões: `--r-controle: 10px`.
- **Feedback Tátil & Mobile Nativo:**
  - `active:scale-[0.97]` e `touch-action: manipulation` em botões de ação.
  - Inputs e selects com `font-size: 16px` (`text-base sm:text-sm`) no mobile para impedir zoom automático no iOS Safari.
  - Alvos de toque `>= 44px` (`48px` no CTA principal) e `:focus-visible` com anel de 2px.
- **Hard Ban List cumprida:** zero badges com bolinha pulsante, zero numeração artificial (`01 /`, `02 /`), zero travessões (`—`) em copy/UI, zero `transition-all`, zero hex solto nos componentes e zero mídia de CDN externo (100% local em `public/images/`).
