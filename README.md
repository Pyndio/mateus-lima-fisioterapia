# Mateus Lima — Fisioterapia Domiciliar

Site institucional de fisioterapia domiciliar, desenvolvido como projeto acadêmico.

## Site no ar

**https://pyndio.github.io/mateus-lima-fisioterapia/**

> Projeto acadêmico. Não é o site oficial do profissional.

## Descrição

Página única que apresenta o fisioterapeuta Mateus Lima, explica como funciona o atendimento em casa e leva o visitante a iniciar uma conversa pelo WhatsApp. Atende Olinda, Recife, Paulista e Jaboatão.

## Objetivos

- Transmitir confiança e qualificação profissional.
- Explicar o atendimento domiciliar de forma clara.
- Converter visitas em contato pelo WhatsApp.
- Funcionar bem no celular.

## Funcionalidades

- 10 seções em página única com menu por âncoras e rolagem suave
- 6 áreas de atuação em abas
- 7 perguntas frequentes expansíveis
- Botões que abrem o WhatsApp com mensagem pré-preenchida
- Layout responsivo (celular, tablet e computador)
- Acessibilidade básica: link para pular ao conteúdo, rótulos ARIA e respeito a "reduzir movimento"
- Metadados de busca e compartilhamento (Open Graph)

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Estrutura | HTML5 |
| Estilo | CSS3 (variáveis, Grid, Flexbox, `@media`) |
| Comportamento | JavaScript puro (sem bibliotecas) |
| Fontes | Lora e Plus Jakarta Sans (Google Fonts) |
| Hospedagem | GitHub Pages |
| Versionamento | Git e GitHub |

Não usa frameworks nem etapa de compilação. Para um site estático de página única, isso reduz peso e complexidade e permite hospedagem gratuita.

## Estrutura do projeto

```
mateus-lima-fisioterapia/
├── index.html              # estrutura e textos da página
├── css/
│   └── style.css           # cores, fontes, layout e responsividade
├── js/
│   └── main.js             # animações, abas, imagens e botão do WhatsApp
├── assets/
│   └── images/             # fotos, folhagens, símbolo e ícones
├── docs/
│   ├── escopo.md           # objetivos, público, escopo e critérios de aceite
│   ├── requisitos.md       # requisitos funcionais, não funcionais, regras e LGPD
│   ├── mapa-do-site.md     # seções, navegação e fluxo do visitante
│   ├── identidade-visual.md# paleta, tipografia e imagens
│   ├── hospedagem.md       # publicação, atualização e solução de problemas
│   ├── testes.md           # plano de testes e checklist
│   └── creditos.md         # créditos e licenças
├── .gitignore
└── README.md
```

## Como executar

**Online:** abra o link do site no topo deste README.

**No computador:** baixe o repositório (Code → Download ZIP), extraia e abra o `index.html` no navegador. Não precisa instalar nada.

## Onde alterar cada coisa

| O que mudar | Arquivo |
| --- | --- |
| Textos e conteúdo | `index.html` |
| Cores, fontes e espaçamentos | `css/style.css` |
| Número do WhatsApp (`WHATSAPP_PHONE`) e caminhos das imagens | `js/main.js` |
| Trocar uma foto | `assets/images/` (manter o mesmo nome do arquivo) |

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Escopo](docs/escopo.md) | Objetivos, público-alvo, o que entra e o que não entra |
| [Requisitos](docs/requisitos.md) | RF, RNF, regras de negócio, LGPD e rastreabilidade |
| [Mapa do site](docs/mapa-do-site.md) | Seções, navegação e fluxo do visitante |
| [Identidade visual](docs/identidade-visual.md) | Paleta, tipografia, símbolo e imagens |
| [Hospedagem](docs/hospedagem.md) | Como foi publicado e como atualizar |
| [Testes](docs/testes.md) | Verificações automáticas e checklist manual |
| [Créditos](docs/creditos.md) | Origem das imagens, fontes e licenças |

## Controle de versão

Branch principal: `main`, publicada pelo GitHub Pages. Commits seguem o padrão `feat:`, `fix:`, `docs:`, `style:` e `chore:`.

## Membros

| Nome | Matrícula | Papel |
| --- | --- | --- |
| Pedro Pereira | 01927476 | Scrum Master |
| Virginia Ratis | 01927477 | Dev 1 (conteúdo e formas das fotos) |
| Rayana Brasil | 01889319 | Dev 2 (pílula de navegação) |
| Leonardo Ibrahim | 01773992 | Tester 1 (QA funcional) |
| Ian Rodrigues | 01925562 | Tester 2 (QA de mensagens e celular) |
| Daniel Fraga | 01938613 | Documentador |

**Disciplina / Professor:** Web Coding / Professor Felipe

## Licença

Sem licença de código aberto definida. Textos, fotos e marca pertencem ao profissional e aos respectivos autores. O repositório é público apenas para avaliação acadêmica.
