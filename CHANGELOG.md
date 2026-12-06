# Changelog

Todas as mudanças relevantes do projeto. Formato: [versão] data.

## [1.2.0] 2026-12-03 — Páginas internas

### Adicionado
- `agendamento/`: simulador "Monte sua solicitação" (cidade, atendimento, dia, período e observação) que monta a mensagem e abre o WhatsApp. Pode vir preenchido pela home. Nada é armazenado.
- `area-de-atendimento/`: mapa de Pernambuco por município (limites do IBGE, carregados no navegador), com destaque para a Região Metropolitana do Recife, painel por município e botão de WhatsApp. Se a API do IBGE estiver fora do ar, a lista de municípios continua funcionando.
- `especialidades/`, `central-do-paciente/` (preparação, orientações educativas e perguntas frequentes) e `contato/`.
- Home: formulário rápido "Peça seu atendimento" e cartões de atalho para as páginas novas (`css/integracao.css`).
- `assets/paginas.css` e `assets/paginas.js`: menu, rodapé e botão de WhatsApp compartilhados pelas páginas internas.
- `sitemap.xml` e `robots.txt`.

### Alterado
- Documentação atualizada para a versão 1.2: `README.md`, `docs/DOCUMENTACAO.md`, `docs/escopo.md`, `docs/requisitos.md`, `docs/mapa-do-site.md`, `docs/testes.md` e `docs/creditos.md`.
- `index.html`: menu com seis links do mesmo tamanho (sem quebra de linha), botão "Agendar" levando ao agendamento, e atalhos logo após o topo.
- O cabeçalho das páginas internas passou a ser o mesmo da home (camuflado no topo, surge ao rolar).
- O menu de celular das páginas internas é o mesmo painel da home, com a mesma lista de links, e o "Contato" repetido foi removido. Em telas baixas o botão do WhatsApp aparece inteiro.

## [1.1.0] 2026-11-30 — Acabamento final

### Adicionado
- `css/organico.css`: fotos 1 e 2 do Mateus com formas orgânicas (com leve movimento) e textura sutil de folhas de costela-de-adão nas seções claras.
- `css/gota-nav.css` e `js/gota-nav.js`: pílula de navegação camuflada no topo; ao rolar para baixo ela surge com efeito "plim" e, ao voltar ao topo, se funde à barra novamente (não depende do mouse).
- `tests/qa-funcional.js` e `tests/qa-mensagens.js`: verificações de QA para rodar no console.
- `docs/qa-tester1-funcional.md` e `docs/qa-tester2-mensagens.md`: casos de teste e registro de resultados.
- `docs/DOCUMENTACAO.md` e este `CHANGELOG.md`.

### Alterado
- `index.html`: 3 linhas (2 `<link>` de CSS e 1 `<script>`) que carregam os arquivos novos.

### Sem alteração
- `css/style.css` e `js/main.js` não foram modificados.

## [1.0.0] — Primeira versão publicada
- Página única com 10 seções, áreas de atuação em abas, FAQ, botões de WhatsApp com mensagem pronta, layout responsivo, SEO básico e publicação no GitHub Pages.
- Documentação inicial em `docs/` (escopo, requisitos, mapa do site, identidade visual, hospedagem, testes e créditos).
