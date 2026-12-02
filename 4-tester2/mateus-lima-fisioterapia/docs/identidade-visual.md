# Identidade Visual

A identidade busca transmitir **cuidado, calma e seriedade clínica**: tons de verde escuro (natureza e saúde), creme e bege (acolhimento) e um toque de pêssego (humanização).

## Paleta de cores

Definida como variáveis CSS em `css/style.css` (`:root`).

| Variável | Cor | Uso |
| --- | --- | --- |
| `--dk` | `#1c261f` | Fundo das seções escuras e cor do tema do navegador |
| `--dk2` / `--dk3` | `#222d25` / `#2a372e` | Variações do fundo escuro |
| `--cream` | `#f9f7f1` | Fundo principal das seções claras |
| `--beige` / `--beige2` | `#f1eee5` / `#e7e2d4` | Fundos alternados e divisórias |
| `--ink` | `#1b241d` | Texto principal |
| `--mut` | `#5d655c` | Texto secundário |
| `--gr` / `--gr-light` | `#5b7152` / `#7c9671` | Verde de destaque e detalhes |
| `--sage` | `#47675a` | Verde-sálvia da paleta de referência |
| `--peach` | `#dfb8a3` | Acento humano e destaque em títulos |
| `--g1` / `--g2` | `#0e8a58` / `#22b673` | Botão de WhatsApp |

## Tipografia

| Uso | Fonte | Pesos |
| --- | --- | --- |
| Títulos | **Lora** (serifada) | 600 e 700, regular e itálico |
| Corpo e interface | **Plus Jakarta Sans** (sem serifa) | 400, 500, 600 e 700 |

A combinação une a seriedade de um título serifado com a leitura limpa do texto corrido. Ambas as fontes são gratuitas (Google Fonts, licença SIL OFL).

## Formas e espaçamento

- Cantos arredondados em três níveis: 12 px, 20 px e 32 px; botões em formato de pílula.
- Largura máxima de conteúdo: 1200 px.
- Sombras suaves e profundas para criar camadas.

## Símbolo

Escudo com caduceu e louros (símbolo da fisioterapia). Arquivo: `assets/images/simbolo-fisioterapia.png`. Também é usado como ícone da aba do navegador (`favicon-64.png`) e de atalho em celulares (`apple-touch-icon.png`).

## Imagens

| Arquivo | Uso |
| --- | --- |
| `mateus-retrato.jpg` | Foto do profissional (topo e seção Sobre) |
| `mateus-atendimento.jpg` | Seção Abordagem |
| `unibra-1.webp`, `unibra-2.webp`, `unibra-3.webp` | Mosaico da seção Formação |
| `planta-hero.jpg`, `planta-citacao.jpg`, `planta-atuacao.jpg` | Folhagens de fundo (efeito de profundidade) |

## Movimento

Animações de entrada ao rolar a página, efeito de profundidade nas folhagens e tela de carregamento. Todas respeitam a preferência do sistema "reduzir movimento" (`prefers-reduced-motion`).
