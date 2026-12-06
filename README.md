# Mateus Lima — Fisioterapia Domiciliar

Site institucional de fisioterapia domiciliar, desenvolvido como projeto acadêmico.

## Site no ar

**https://mateuslimafisio.com.br/**

> Projeto acadêmico. Não é o site oficial do profissional.

## Descrição

Página única que apresenta o fisioterapeuta Mateus Lima, explica como funciona o atendimento em casa e leva o visitante a iniciar uma conversa pelo WhatsApp. Atende Olinda, Recife, Paulista e Jaboatão.

## Objetivos

- Transmitir confiança e qualificação profissional.
- Explicar o atendimento domiciliar de forma clara.
- Converter visitas em contato pelo WhatsApp.
- Funcionar bem no celular.

## Funcionalidades

- Página inicial com 10 seções, atalhos para as páginas internas e formulário rápido "Peça seu atendimento"
- 5 páginas internas: Agendamento, Área de atendimento, Especialidades, Central do Paciente e Contato
- Simulador de solicitação (cidade, atendimento, dia, período e observação) que monta a mensagem e abre o WhatsApp, sem guardar dados
- Mapa de Pernambuco por município, com destaque para a Região Metropolitana do Recife
- Menu igual em todas as páginas, com menu para celular
- 6 áreas de atuação, 7 perguntas frequentes na página inicial e mais dúvidas na Central do Paciente
- Botões que abrem o WhatsApp com mensagem pré-preenchida
- Layout responsivo (celular, tablet e computador)
- Acessibilidade básica: link para pular ao conteúdo, rótulos ARIA e respeito a "reduzir movimento"
- Metadados de busca e compartilhamento (Open Graph), `sitemap.xml` e `robots.txt`

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Estrutura | HTML5 |
| Estilo | CSS3 (variáveis, Grid, Flexbox, `@media`) |
| Comportamento | JavaScript puro (sem bibliotecas) |
| Fontes | Lora e Plus Jakarta Sans (Google Fonts) |
| Dados do mapa | API pública do IBGE (limites municipais, sem chave) |
| Hospedagem | GitHub Pages |
| Versionamento | Git e GitHub |

Não usa frameworks nem etapa de compilação. Para um site estático, isso reduz peso e complexidade e permite hospedagem gratuita.

## Estrutura do projeto

```
mateus-lima-fisioterapia/
├── index.html                  página inicial (com atalhos para as páginas internas)
├── agendamento/                simulador "Monte sua solicitação" (envia ao WhatsApp)
├── area-de-atendimento/        mapa de Pernambuco por município (limites do IBGE)
├── especialidades/             áreas de atuação em cartões
├── central-do-paciente/        preparo, orientações educativas e perguntas frequentes
├── contato/                    WhatsApp, e-mail, Instagram, horários e regiões
├── css/
│   ├── style.css               estilo principal da página inicial
│   ├── organico.css            fotos orgânicas e textura de Monstera
│   ├── gota-nav.css            pílula que surge ao rolar (efeito "plim")
│   └── integracao.css          menu e atalhos da página inicial
├── js/
│   ├── main.js                 comportamento da página inicial
│   └── gota-nav.js             animação da pílula
├── assets/
│   ├── images/                 fotos, folhagens, símbolo e ícones
│   ├── paginas.css             estilo compartilhado das páginas internas
│   └── paginas.js              menu, rodapé e botão do WhatsApp compartilhados
├── tests/                      scripts de QA (console)
├── docs/                       documentação (escopo, requisitos, testes, etc.)
├── sitemap.xml · robots.txt    SEO
├── CHANGELOG.md                histórico de mudanças
└── README.md                   apresentação do projeto
```

## Como executar

**Online:** abra o link do site no topo deste README.

**No computador:** baixe o repositório (Code → Download ZIP), extraia e abra a pasta em um servidor local: no VS Code use a extensão *Live Server*, ou rode `python -m http.server 8000` dentro da pasta e abra `http://localhost:8000`. Abrir o `index.html` com duplo clique mostra só a página inicial, porque os links entre pastas precisam de servidor. O mapa precisa de internet.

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
