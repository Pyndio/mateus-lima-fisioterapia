# Escopo do Projeto

## 1. Visão geral

Site institucional multipáginas (página inicial e páginas internas) para o fisioterapeuta **Mateus Lima**, que presta atendimento domiciliar na Grande Recife. O objetivo do site é apresentar o profissional, explicar como funciona o atendimento em casa e levar o visitante a iniciar uma conversa pelo WhatsApp.

> Projeto acadêmico. Não é o site oficial do profissional.

## 2. Problema que o projeto resolve

Pacientes e familiares que precisam de fisioterapia em casa (pós-cirúrgico, neurológico, respiratório, idosos, cuidados paliativos) pesquisam na internet e precisam, rapidamente, de três respostas:

1. Quem é o profissional e ele é registrado e qualificado?
2. Atende a minha região e o meu caso?
3. Como eu começo?

O site responde às três perguntas em uma única página e leva ao contato direto.

## 3. Objetivos

| # | Objetivo | Como é medido |
| --- | --- | --- |
| O1 | Transmitir confiança e qualificação profissional | Registro profissional (CREFITO), formação e especialização visíveis |
| O2 | Explicar como funciona o atendimento domiciliar | Seções Abordagem, Áreas de atuação, Três passos e FAQ |
| O3 | Converter visita em contato | Botões de WhatsApp em várias seções (cabeçalho, topo, abordagem, áreas de atuação, passos e contato) |
| O4 | Funcionar bem no celular | Layout responsivo (maior parte dos acessos é mobile) |
| O5 | Estar publicado e acessível por link | Publicação no GitHub Pages |

## 4. Público-alvo

- Familiares e cuidadores de pessoas que precisam de reabilitação em casa.
- Pacientes em recuperação pós-cirúrgica, neurológica, ortopédica ou respiratória.
- Idosos e pessoas com mobilidade reduzida.
- Região atendida: Olinda, Recife, Paulista e Jaboatão dos Guararapes.

## 5. Escopo incluído

- Página inicial com 10 blocos: topo, sobre, frase de cuidado, abordagem, áreas de atuação, três passos, formação, perguntas frequentes, contato e rodapé.
- 6 áreas de atuação: neurológica, traumato-ortopédica, joelho e músculos, cardiorrespiratória, cuidados paliativos e reabilitação funcional.
- 7 perguntas frequentes.
- Botão de contato que abre o WhatsApp com mensagem pré-preenchida.
- Identidade visual própria (paleta, tipografia, símbolo).
- Responsividade para celular, tablet e computador.
- Acessibilidade básica (link para pular ao conteúdo, rótulos ARIA, respeito a "reduzir movimento").
- Metadados para busca e compartilhamento (título, descrição, Open Graph).
- Documentação do projeto e publicação online.
- Versão 1.2: páginas internas de Agendamento (simulador que envia ao WhatsApp), Área de atendimento (mapa de Pernambuco por município), Especialidades, Central do Paciente e Contato, com menu único.
- Domínio próprio (mateuslimafisio.com.br) com HTTPS.

## 5.1 Fora do escopo

- Painel administrativo, login ou banco de dados.
- Agendamento online com confirmação de horário, pagamento ou prontuário. (O simulador só monta a mensagem de WhatsApp.)
- Blog, depoimentos, PDFs educativos e área do paciente com login (previstos para versões futuras).
- E-mail profissional no domínio do site (o contato é por WhatsApp, e-mail pessoal e Instagram).
- Produção de fotos e textos novos pelo estudante: foram fornecidos pelo profissional.

## 6. Premissas e restrições

- Site estático: apenas HTML, CSS e JavaScript, sem etapa de compilação.
- Hospedagem gratuita no GitHub Pages (repositório público).
- Conteúdo, fotos e número de contato são do profissional e usados com a finalidade acadêmica.
- Fotos da UNIBRA são de terceiros (ver `docs/creditos.md`).

## 7. Entregáveis

| Entregável | Local |
| --- | --- |
| Site publicado | Link no `README.md` e no campo *Website* do repositório |
| Código-fonte | `index.html`, `css/`, `js/`, `assets/` |
| Escopo | `docs/escopo.md` |
| Requisitos | `docs/requisitos.md` |
| Mapa do site | `docs/mapa-do-site.md` |
| Identidade visual | `docs/identidade-visual.md` |
| Hospedagem e atualização | `docs/hospedagem.md` |
| Plano de testes | `docs/testes.md` |
| Créditos e licenças | `docs/creditos.md` |

## 8. Critérios de aceite

- [ ] O site abre pelo link público, sem erro.
- [ ] Todas as imagens aparecem (nenhuma imagem quebrada).
- [ ] O botão de WhatsApp abre a conversa com a mensagem inicial.
- [ ] O layout não quebra em tela de celular.
- [ ] O README mostra o link do site e a documentação está completa.
- [ ] O histórico de commits mostra a evolução do projeto.
