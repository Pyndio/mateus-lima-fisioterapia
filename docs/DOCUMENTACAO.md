# Documentação Final — Mateus Lima · Fisioterapia Domiciliar

## 1. Visão geral

Site institucional de página única para o fisioterapeuta **Mateus** (CREFITO 355970-F), que atende **em domicílio** em Olinda, Recife, Paulista e Jaboatão. O objetivo é transmitir confiança, explicar como funciona o atendimento e levar o visitante a **agendar pelo WhatsApp**. Projeto acadêmico da disciplina de **Web Coding** (Professor **Felipe**), feito em equipe (integrantes na seção 8).

> Projeto acadêmico. Não é o site oficial do profissional.

- **Repositório:** https://github.com/Pyndio/mateus-lima-fisioterapia
- **Site publicado:** https://pyndio.github.io/mateus-lima-fisioterapia/ (e o domínio próprio, se configurado)

## 2. Público e necessidade

Pacientes e familiares que precisam de fisioterapia em casa: pós-operatório, doenças neurológicas, dores no joelho e musculares, cuidado cardiorrespiratório e cuidados paliativos.

## 3. Estrutura de arquivos

```
mateus-lima-fisioterapia/
├── index.html                  estrutura e textos
├── css/
│   ├── style.css               estilo principal
│   ├── organico.css            fotos orgânicas e textura de Monstera
│   └── gota-nav.css            pílula que surge ao rolar (efeito "plim")
├── js/
│   ├── main.js                 comportamento principal
│   └── gota-nav.js             animação da pílula
├── assets/images/              fotos, folhagens, símbolo e ícones
├── tests/
│   ├── qa-funcional.js         verificação funcional (console)
│   └── qa-mensagens.js         verificação de mensagens e responsividade
├── docs/                       documentação (escopo, requisitos, testes, etc.)
├── CHANGELOG.md                histórico de mudanças
└── README.md                   apresentação do projeto
```

## 4. Seções do site

Início, Sobre, Citação, Abordagem, Áreas de atuação, Identificação e passos para começar, Formação, Perguntas frequentes, Contato e Rodapé (10 seções).

## 5. Funcionalidades

- Menu por âncoras com rolagem suave e **pílula flutuante** (camuflada no topo; surge com efeito "plim" ao rolar e se funde à barra ao voltar ao topo).
- Menu lateral no celular, barra de progresso de leitura e botão flutuante de WhatsApp.
- **6 áreas de atuação** em abas e **7 perguntas** em acordeão.
- Botões que abrem o WhatsApp com **mensagem pré-preenchida** (o número fica em uma constante no `js/main.js`).
- Imagens com plano B: se uma foto falhar, aparece uma ilustração de reserva.
- Fotos com **recorte orgânico** e textura sutil de **costela-de-adão** como fundo.
- Layout responsivo, foco visível, respeito a "reduzir movimento" e metadados de busca e compartilhamento.

## 6. Tecnologias

HTML5, CSS3 (variáveis, Grid, Flexbox, media queries), JavaScript puro, fontes Lora e Plus Jakarta Sans (Google Fonts), Git/GitHub e GitHub Pages. Sem frameworks e sem etapa de compilação.

## 7. Fluxo de execução

**Visitante:** abre o site → lê Sobre e Abordagem → escolhe uma área de atuação → tira dúvidas no FAQ → clica em "Agendar" → conversa no WhatsApp com mensagem pronta.

**No navegador:** o HTML carrega `style.css`, `organico.css` e `gota-nav.css`; no final da página rodam `main.js` (imagens, abas, links do WhatsApp, menu) e `gota-nav.js` (pílula).

**Rodar localmente:** baixe com `git clone`, abra `index.html` (duplo clique ou *Live Server*).

**Publicar:** `git add .` → `git commit -m "..."` → `git push`. O GitHub Pages atualiza em cerca de 1 minuto.

## 8. Equipe e metodologia

Scrum em sprint curta (30/11 a 03/12): Scrum Master, Dev 1, Dev 2, Tester 1, Tester 2 e Documentador. Cada integrante trabalha em branch própria e entrega por Pull Request. Detalhes em `docs/equipe.md` e `docs/backlog-sprint.md`.

### Integrantes

| Integrante | Matrícula | Papel |
| --- | --- | --- |
| Pedro Pereira | 01927476 | Scrum Master |
| Virginia Ratis | 01927477 | Dev 1 (conteúdo e formas das fotos) |
| Rayana Brasil | 01889319 | Dev 2 (pílula de navegação) |
| Leonardo Ibrahim | 01773992 | Tester 1 (QA funcional) |
| Ian Rodrigues | 01925562 | Tester 2 (QA de mensagens e celular) |
| Daniel Fraga | 01938613 | Documentador |

## 9. Testes

Plano em `docs/testes.md`, QA funcional em `docs/qa-tester1-funcional.md` e QA de mensagens e celular em `docs/qa-tester2-mensagens.md`, com scripts em `tests/`.

## 10. Domínio e hospedagem

GitHub Pages (gratuito, repositório público). Para domínio próprio: registrar no Registro.br, definir o *Custom domain* em Settings → Pages, apontar o DNS e ativar HTTPS. Depois, atualizar `canonical`, `og:url` e `og:image` no `index.html` e o link no `README.md`. Detalhes em `docs/hospedagem.md`.

## 11. Créditos e licenças

Ver `docs/creditos.md`. Fotos de terceiros (UNIBRA e folhagens) são de uso acadêmico; para uso comercial, trocar por imagens próprias ou com licença livre. A silhueta de Monstera da textura é desenho original em SVG.

## 12. Limitações e próximos passos

- Não há formulário nem agendamento próprio: todo contato é pelo WhatsApp.
- Depoimentos e avaliações do Google ainda não existem (o profissional não possui).
- Trocar imagens de terceiros antes de uso comercial e confirmar com o profissional nome, títulos e anos de experiência.

## 13. Fechamento

Entrega: link do site e link do repositório enviados ao professor até 03/12. O projeto está documentado, testado e versionado, e pode ser mantido por qualquer pessoa seguindo o fluxo descrito em `docs/equipe.md`.
