# DESIGN.md — Portal Eng. Rogério Batista

## 1. Mundo visual
- **Material:** Papel mineral frio (`#F4F5F2`) com superfícies em branco limpo (`#FFFFFF`) e blocos estruturais em azul-marinho chumbo (`#0D1B2A`). Sem grid decorativo no hero, sem glassmorphism e sem gradientes.
- **Luz e profundidade:** Bordas finas de 1px (`--linha` e `--linha-forte`). Sem sombra pesada combinada com borda.
- **Cor de marca e ação:** Azul-marinho chumbo (`--acao: #0D1B2A`) para ações principais, cobre queimado industrial (`--marca: #B85D14`) para sobrelinhas, pontos finais e seleção, e verde seco (`--ok: #157347`) exclusivo para envio no WhatsApp e confirmação.
- **Tipografia:** `Bricolage Grotesque` para títulos (tracking `-0.025em` a `-0.032em`), `Instrument Sans` para leitura (16px, line-height 1.55) e `IBM Plex Mono` apenas para protocolos, siglas de estados e JSON na Visão da Equipe.

## 2. Estrutura dominante por capítulo
1. **Hero (`8/4`):** Manchete editorial à esquerda com um CTA principal (`48px`) + ficha lateral factual à direita (`15+` anos, área atendida e índice simples das 4 empresas), fechando com faixa escura de costura.
2. **Empresas (`4/8`):** Prontuário / índice vertical à esquerda e ficha técnica aberta à direita. Sem 4 cards iguais com ícones em caixas coloridas.
3. **Atendimento / Triagem (`7/5`):** Formulário direto à esquerda + folha limpa de resumo (Visão do Cliente) ou console técnico com WhatsApp e CRM/JSON (Visão da Equipe).
4. **Obras integradas (`5/7`):** Seletor de cenários reais à esquerda + extrato linear de obra em 3 etapas horizontais à direita.

## 3. Regras de redação (`humanizer`)
- Português do Brasil direto e técnico, sem travessões longos, sem clichês publicitários e sem rótulos decorativos.
- Proibido inventar dados; todo número e caso exibido vem dos perfis e links reais do grupo.
