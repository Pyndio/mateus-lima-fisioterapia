# QA de Mensagens, Celular e Qualidade — Tester 2

**Foco:** mensagens (textos, avisos, feedbacks e estados), celular/tablet e qualidade.
**Arquivos desta tarefa:** `tests/qa-mensagens.js` (verificação) e este documento.

## 1. Baixar e sincronizar o projeto

```bash
# primeira vez
git clone https://github.com/Pyndio/mateus-lima-fisioterapia.git
cd mateus-lima-fisioterapia

# sempre antes de testar
git checkout main
git pull
```

## 2. Enviar o seu trabalho

```bash
git checkout -b test2/qa-mensagens
git add tests/qa-mensagens.js docs/qa-tester2-mensagens.md
git commit -m "test: adiciona QA de mensagens do Tester 2"
git push -u origin test2/qa-mensagens
```

Depois abra o **Pull Request** no GitHub.

## 3. Execução automática

1. Abra o site publicado e pressione **F12 → Console**.
2. Cole o conteúdo de `tests/qa-mensagens.js` e tecle Enter.
3. Repita em **320, 375, 768, 1024 e 1440 px** (ícone de celular nas ferramentas do navegador) e anote os avisos.

## 4. Mensagens e textos

| ID | O que conferir | Esperado | Resultado |
| --- | --- | --- | --- |
| M01 | Mensagem que chega no WhatsApp ao clicar em cada botão | Frase completa, sem "undefined", compatível com o botão clicado (ex.: aba "Cuidados paliativos") | [ ] |
| M02 | Nome, CREFITO e contatos | Iguais em topo, Sobre, Contato e rodapé | [ ] |
| M03 | Ortografia e acentos em todas as seções | Sem erros | [ ] |
| M04 | Linguagem de saúde | Sem promessa de cura ou resultado garantido | [ ] |
| M05 | Respostas do FAQ | Coerentes com o que o Mateus informou (Pix, pacotes, regiões, horários) | [ ] |
| M06 | Aviso de emergência (192/SAMU) | Visível no rodapé | [ ] |
| M07 | Título da aba e prévia ao compartilhar o link | Nome e descrição corretos | [ ] |

## 5. Estados (vazio, erro e sucesso)

O site não tem formulário, então cobrimos os estados que existem:

| ID | Estado | Como simular | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| S01 | Erro de imagem | Renomear uma imagem em `assets/images/` apenas no seu computador | Aparece ilustração de reserva, sem ícone quebrado | [ ] |
| S02 | Sem JavaScript | Desativar o JavaScript nas configurações do navegador | Conteúdo continua legível | [ ] |
| S03 | Sem internet para as fontes | Bloquear Google Fonts | Fonte alternativa, sem quebrar o layout | [ ] |
| S04 | WhatsApp indisponível | Clicar no botão num computador sem WhatsApp | Abre WhatsApp Web | [ ] |
| S05 | Sucesso | Concluir o fluxo: botão → mensagem pronta no WhatsApp | Mensagem correta aparece | [ ] |
| S06 | Movimento reduzido | Ativar "reduzir movimento" no sistema | Sem o efeito "plim" da pílula e sem o movimento das formas das fotos | [ ] |

## 6. Celular e tablet

| ID | Aparelho | Esperado | Resultado |
| --- | --- | --- | --- |
| R01 | Android (Chrome) | Layout íntegro, botões fáceis de tocar | [ ] |
| R02 | iPhone (Safari) | Idem, sem corte na barra inferior | [ ] |
| R03 | Tablet (vertical e horizontal) | Sem rolagem horizontal | [ ] |
| R04 | Lighthouse (Chrome → F12 → Lighthouse, modo móvel) | Desempenho, Acessibilidade e SEO acima de 85 (anexar print) | [ ] |

## 7. Registro dos resultados

| Data | Aparelho / largura | Resultado | Issue aberta |
| --- | --- | --- | --- |
|  |  |  |  |
