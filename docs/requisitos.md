# Requisitos

## Requisitos funcionais (RF)

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF01 | O site deve apresentar o profissional, seu registro (CREFITO) e sua foto. | Alta |
| RF02 | O site deve explicar a abordagem de atendimento em quatro etapas (avaliação, escuta, recursos e objetivos). | Alta |
| RF03 | O site deve listar as 6 áreas de atuação em abas que o visitante pode alternar. | Alta |
| RF04 | O site deve descrever os três passos para começar o atendimento. | Média |
| RF05 | O site deve apresentar a formação acadêmica e a especialização. | Média |
| RF06 | O site deve responder às 7 dúvidas mais comuns em formato de perguntas e respostas expansíveis. | Média |
| RF07 | O site deve oferecer botões que abrem o WhatsApp com uma mensagem inicial pré-preenchida. | Alta |
| RF08 | O menu deve levar a cada seção da página com rolagem suave (`scroll-behavior: smooth`). | Média |
| RF09 | O site deve indicar as cidades atendidas. | Média |
| RF10 | Se uma imagem não carregar, o site deve mostrar uma imagem substituta e manter o layout. | Baixa |
| RF11 | O simulador deve montar uma mensagem com cidade, atendimento, dia e período e abrir o WhatsApp para o visitante revisar e enviar. | Alta |
| RF12 | O simulador não deve confirmar horário nem armazenar informações. | Alta |
| RF13 | A página inicial deve levar cidade e tipo de atendimento já preenchidos ao simulador. | Média |
| RF14 | O mapa deve mostrar os municípios de Pernambuco, destacar a Região Metropolitana do Recife e permitir escolher um município. | Alta |
| RF15 | Se o mapa não carregar, a página deve avisar e manter a lista de municípios funcionando. | Média |
| RF16 | Todas as páginas devem ter o mesmo menu, com menu próprio para celular. | Alta |
| RF17 | A Central do Paciente deve trazer preparo, orientações educativas e perguntas frequentes, sem prescrição individual. | Média |

## Requisitos não funcionais (RNF)

| ID | Requisito | Como é atendido |
| --- | --- | --- |
| RNF01 | **Responsividade**: funcionar em celular, tablet e computador. | Regras `@media` e layout fluido em `css/style.css` |
| RNF02 | **Desempenho**: carregar rápido em conexão móvel. | Imagens otimizadas (JPEG e WebP), sem bibliotecas externas de JavaScript, apenas duas famílias de fonte |
| RNF03 | **Acessibilidade**: ser utilizável com teclado e leitor de tela. | Link "Pular para o conteúdo principal", rótulos ARIA, texto alternativo nas fotos, `prefers-reduced-motion` |
| RNF04 | **Compatibilidade**: funcionar nos navegadores atuais (Chrome, Edge, Firefox e Safari). | HTML, CSS e JavaScript padrão, sem recursos experimentais |
| RNF05 | **SEO**: ser encontrado e compartilhado com boa pré-visualização. | Título, descrição, `canonical` e Open Graph no `<head>` |
| RNF06 | **Manutenibilidade**: permitir alterar texto, cor e foto sem mexer na lógica. | Separação em `index.html`, `css/style.css`, `js/main.js` e `assets/` |
| RNF07 | **Disponibilidade**: ficar no ar sem custo e sem servidor próprio. | GitHub Pages (site estático) |
| RNF08 | **Segurança**: não conter credenciais, senhas ou chaves. | Site estático; nenhum segredo no repositório |
| RNF09 | **Custo**: não usar banco de dados, login nem serviço pago. | Páginas estáticas e API pública do IBGE, sem chave |

## Regras de negócio e de conteúdo

| ID | Regra |
| --- | --- |
| RN01 | O número do registro profissional (CREFITO) deve aparecer no site. |
| RN02 | O site não deve prometer cura nem resultado garantido; descreve processo de cuidado e acompanhamento. |
| RN03 | O primeiro contato é feito pelo WhatsApp; o site não coleta dados em formulário. |
| RN04 | O atendimento é domiciliar e limitado às cidades informadas (Olinda, Recife, Paulista e Jaboatão). |
| RN05 | A mensagem inicial do WhatsApp é gerada em `js/main.js` a partir do número configurado em `WHATSAPP_PHONE`. |

## Privacidade e LGPD

- O site **não coleta nem armazena** dados pessoais do visitante: não há formulário, cadastro, cookies de rastreamento ou ferramenta de análise.
- Os únicos dados pessoais publicados são os do próprio profissional (nome, registro, contato), divulgados por ele com finalidade profissional.
- Ao tocar no botão de WhatsApp, a conversa passa a ocorrer na plataforma WhatsApp, fora do controle do site.
- Fontes são carregadas do Google Fonts, o que envia o endereço IP do visitante ao Google. Se isso for um problema, as fontes podem ser hospedadas dentro do projeto.

- O simulador e o mapa não gravam dados. A mensagem só sai do dispositivo se o visitante a enviar pelo WhatsApp, e o campo de observação avisa para não informar dados de saúde.
- O mapa faz uma consulta pública ao IBGE para obter limites municipais; nenhuma informação do visitante é enviada nela.

## Rastreabilidade (requisito → onde está implementado)

| Requisito | Arquivo |
| --- | --- |
| RF01 a RF06, RF09 | `index.html` |
| RF07, RF10 | `js/main.js` |
| RF08 (rolagem suave), RNF01, RNF03 | `css/style.css` |
| RNF05 | `<head>` do `index.html` |
