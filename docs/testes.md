# Plano de Testes

## 1. Verificações automáticas (já executadas)

| # | Verificação | Resultado |
| --- | --- | --- |
| A1 | Sintaxe do JavaScript (`node --check js/main.js`) | Aprovado |
| A2 | Todos os arquivos referenciados no HTML e no JS existem (13 de 13) | Aprovado |
| A3 | Todos os links do menu apontam para uma seção existente | Aprovado |
| A4 | Chaves do CSS balanceadas | Aprovado |
| A5 | Nenhuma imagem embutida em base64 no código (todas em `assets/images/`) | Aprovado |

## 2. Testes manuais (executar no site publicado)

Preencha a coluna **Resultado** com *Passou* ou *Falhou* e anote a data.

### Funcionalidade

| # | Caso de teste | Passos | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| F1 | Site abre pelo link público | Abrir `https://pyndio.github.io/mateus-lima-fisioterapia/` | Página carrega sem erro | |
| F2 | Imagens carregam | Rolar a página inteira | Nenhuma imagem quebrada ou substituta | |
| F3 | Menu leva às seções | Clicar em Sobre, Abordagem, Áreas de atuação, Formação, Dúvidas e Contato | Rola até a seção correta | |
| F4 | Abas de áreas de atuação | Clicar nas 6 abas | O conteúdo muda a cada aba | |
| F5 | Perguntas frequentes | Abrir e fechar as 7 perguntas | Cada resposta expande e recolhe | |
| F6 | Botão de WhatsApp | Clicar em um botão de contato | Abre o WhatsApp com a mensagem inicial | |
| F7 | Imagem substituta | Renomear temporariamente uma imagem e recarregar | Aparece a arte substituta e o layout se mantém | |

### Páginas internas (versão 1.2)

Os itens marcados "automático" foram verificados em navegador de teste com dados simulados. Repita-os no site publicado e preencha a data.

| # | Caso de teste | Passos | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| P01 | Menu da página inicial | Passar o mouse sobre cada link | Todos mantêm o mesmo tamanho e nenhum quebra linha | Passou (automático) |
| P02 | Menu nas páginas internas | Abrir as 5 páginas | Mesmo menu e mesmo botão "Agendar" | Passou (automático) |
| P03 | Menu no celular | Abrir o menu na largura de 390 px | Lista de links abre e fecha | Passou (automático) |
| P04 | Formulário rápido da home | Escolher cidade e tipo e clicar em Continuar | Agendamento abre com os dois campos preenchidos | Passou (automático) |
| P05 | Simulador | Escolher cidade, atendimento, dia e período | Prévia correta e botão do WhatsApp com a mensagem | Passou (automático) |
| P06 | Simulador sem cidade ou atendimento | Deixar em branco | Botão desativado com aviso | Passou (automático) |
| P07 | Mapa, cliques | Clicar em um município | Painel mostra o nome e o status | Passou com dados simulados; repetir online |
| P08 | Mapa, dados reais | Abrir `/area-de-atendimento/` com internet | Mapa de Pernambuco aparece | Pendente |
| P09 | Mapa sem internet | Bloquear a API do IBGE | Aviso e lista de municípios funcionando | Passou (automático) |
| P10 | Pílula nas páginas internas | Rolar a página | Camuflada no topo, surge ao rolar | Passou (automático) |

### Responsividade

| # | Largura | Como testar | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| R1 | 360 px (celular) | F12 → modo dispositivo | Sem rolagem horizontal; textos legíveis | |
| R2 | 768 px (tablet) | F12 → modo dispositivo | Layout reorganizado, sem sobreposição | |
| R3 | 1366 px ou mais (computador) | Janela normal | Conteúdo centralizado | |

### Navegadores

| # | Navegador | Resultado |
| --- | --- | --- |
| N1 | Google Chrome | |
| N2 | Microsoft Edge | |
| N3 | Mozilla Firefox | |
| N4 | Safari / iPhone (se disponível) | |

### Acessibilidade

| # | Caso | Como testar | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| AC1 | Navegação por teclado | Apertar `Tab` repetidamente | Foco visível e ordem lógica | |
| AC2 | Pular para o conteúdo | Apertar `Tab` ao abrir a página | Aparece "Pular para o conteúdo principal" | |
| AC3 | Reduzir movimento | Ativar "reduzir movimento" no sistema operacional | Animações desativadas | |
| AC4 | Contraste | Conferir texto sobre fundo escuro e claro | Texto legível | |

### Desempenho e SEO

| # | Caso | Como testar | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| P1 | Lighthouse (desempenho, acessibilidade, SEO) | F12 → Lighthouse → Analisar | Pontuação acima de 80 em cada item | |
| P2 | Pré-visualização de link | Colar o link no WhatsApp | Aparece título, descrição e foto | |

## 3. Registro de problemas

| Data | Problema encontrado | Correção | Commit |
| --- | --- | --- | --- |
| | | | |
