# Mapa do Site

Site de **página inicial**. A navegação por âncoras leva a cada seção.

## Ordem das seções

```mermaid
flowchart TD
    A[Topo / apresentação] --> B[Sobre mim]
    B --> C[Frase de cuidado]
    C --> D[Abordagem]
    D --> E[Áreas de atuação]
    E --> F[Três passos para começar]
    F --> G[Formação]
    G --> H[Perguntas frequentes]
    H --> I[Contato]
    I --> J[Rodapé]
    A -. botão .-> W((WhatsApp))
    F -. botão .-> W
    I -. botão .-> W
```

## Detalhe das seções

| Âncora | Seção | Conteúdo |
| --- | --- | --- |
| `#topo` | Apresentação | Título principal, foto do profissional e chamada para o WhatsApp |
| `#sobre` | Sobre | Texto de apresentação e três pilares: **Em casa**, **UTI** e **Humano** |
| (sem âncora) | Frase de cuidado | Citação sobre a filosofia de cuidado |
| `#abordagem` | Abordagem | Quatro etapas: avaliação completa, escuta atenta, recursos certos e objetivos claros |
| `#atuacao` | Áreas de atuação | Seis abas: neurológica, traumato-ortopédica, joelho e músculos, cardiorrespiratória, cuidados paliativos e reabilitação funcional |
| (sem âncora) | Três passos | Conversa inicial pelo WhatsApp, avaliação no domicílio e plano individualizado |
| `#formacao` | Formação | Bacharelado na UNIBRA, Fisioterapia Intensiva (Pulmocardio) e reabilitação domiciliar especializada |
| `#faq` | Dúvidas | Sete perguntas e respostas expansíveis |
| `#contato` | Contato | Chamada final com botão de WhatsApp |
| rodapé | Rodapé | Registro profissional e direitos reservados |

## Menu principal

Sobre · Abordagem · Áreas de atuação · Formação · Dúvidas · Contato

## Fluxo do visitante

```mermaid
flowchart LR
    V([Visitante chega ao site]) --> L[Lê quem é o profissional]
    L --> C{Atende o meu caso e a minha cidade?}
    C -- Sim --> B[Clica no botão de WhatsApp]
    C -- Tenho dúvida --> F[Lê as perguntas frequentes]
    F --> B
    B --> M[WhatsApp abre com mensagem inicial]
    M --> X([Conversa com o profissional])
```


## Versão 1.2: páginas internas

Até aqui este documento descreve a página inicial. A versão 1.2 acrescentou páginas internas, ligadas pelo mesmo menu.

| Página | Endereço | Conteúdo |
| --- | --- | --- |
| Início | `/` | As 10 seções, o formulário rápido e os atalhos |
| Especialidades | `/especialidades/` | 6 áreas de atuação em cartões |
| Atendimento | `/area-de-atendimento/` | Mapa de Pernambuco por município e painel do município |
| Central do Paciente | `/central-do-paciente/` | Preparo, orientações e perguntas frequentes |
| Agendamento | `/agendamento/` | Simulador de solicitação (botão "Agendar" do menu) |
| Contato | `/contato/` | Canais de contato, regiões e horários de referência |

**Menu (todas as páginas):** Início, Sobre, Especialidades, Atendimento, Central do Paciente, Contato e o botão "Agendar".

**Fluxo:** Início → formulário rápido → Agendamento → WhatsApp. Alternativas: Área de atendimento → "Solicitar no WhatsApp" ou "Escolher dia e período".
