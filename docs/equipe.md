# Equipe e Metodologia (Scrum)

**Disciplina:** Web Coding · **Professor:** Felipe

## Papéis

| Papel | Nome | Responsabilidades |
| --- | --- | --- |
| Scrum Master | Pedro Pereira (01927476) | Conduz as reuniões, remove bloqueios, cuida do domínio e da hospedagem, atualiza README e escopo, faz a entrega final |
| Dev 1 (conteúdo) | Virginia Ratis (01927477) | Conferência de dados com o cliente, revisão dos textos e das imagens, créditos e licenças |
| Dev 2 (técnico) | Rayana Brasil (01889319) | Visual responsivo, desempenho, SEO e correção dos bugs reportados |
| Tester 1 (funcional) | Leonardo Ibrahim (01773992) | Testa menu, abas, FAQ e botões do WhatsApp no computador e registra em `docs/testes.md` |
| Tester 2 (mobile e qualidade) | Ian Rodrigues (01925562) | Testa em celular e tablet, mede desempenho e acessibilidade, valida o site no domínio |
| Documentador | Daniel Fraga (01938613) | Escreve a documentação final (`docs/DOCUMENTACAO.md`) e mantém o `CHANGELOG.md` |

## Cliente

Mateus, fisioterapeuta (Product Owner informal): aprova textos, fotos e o resultado final.

## Cerimônias (versão curta, em 4 dias)

| Cerimônia | Quando | Duração | Como |
| --- | --- | --- | --- |
| Planejamento | Seg 30/11 | 20 min | Dividir o `docs/backlog-sprint.md` |
| Daily | Todo dia, mesmo horário | 10 min | Cada um responde: o que fiz, o que farei, o que me trava |
| Revisão | Qua 02/12 | 20 min | Mostrar o site no domínio e conferir o checklist |
| Retrospectiva | Qui 03/12, após a entrega | 10 min | O que deu certo, o que melhorar |

## Definição de pronto (DoD)

Uma tarefa só vai para "Feito" quando:

1. Foi enviada por Pull Request e revisada por outra pessoa.
2. Foi testada no computador e no celular.
3. Não quebrou nenhuma outra seção.
4. O registro individual (`docs/individual/`) foi atualizado.

## Fluxo de trabalho no Git (resumo)

1. Cada integrante recebe um zip com o projeto completo e o `PASSO-A-PASSO.txt` do seu papel.
2. A ordem de envio é: Dev 1, Dev 2, Tester 1, Tester 2 e Documentador. O Scrum Master pode enviar a qualquer momento.
3. Antes de enviar, cada pessoa baixa a versão atual com `git clone`, copia o conteúdo do zip por cima, confere com `git status --short` que só aparecem os **seus 2 arquivos**, e então faz `git add .`, `git commit` e `git push`.
4. Se o envio for recusado, rodar `git pull --no-rebase --no-edit` e `git push` de novo.
5. Bugs encontrados nos testes viram **Issues** no GitHub, com passos para repetir, print e navegador.

### Mensagens de commit

`feat:` nova funcionalidade, `fix:` correção, `docs:` documentação, `style:` visual, `test:` testes.
