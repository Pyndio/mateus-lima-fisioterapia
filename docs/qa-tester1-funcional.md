# QA Funcional — Tester 1

**Foco:** funcionalidades, fluxos, botões, interações, estados e responsividade no computador.
**Arquivos desta tarefa:** `tests/qa-funcional.js` (verificação automática) e este documento.

## 1. Baixar e sincronizar o projeto

```bash
# primeira vez
git clone https://github.com/Pyndio/mateus-lima-fisioterapia.git
cd mateus-lima-fisioterapia

# sempre antes de testar (traz o que os outros já enviaram)
git checkout main
git pull
```

Para ver o site local: abra `index.html` com duplo clique ou use *Live Server* no VS Code.

## 2. Enviar o seu trabalho

```bash
git checkout -b test1/qa-funcional
git add tests/qa-funcional.js docs/qa-tester1-funcional.md
git commit -m "test: adiciona QA funcional do Tester 1"
git push -u origin test1/qa-funcional
```

Depois abra o **Pull Request** no GitHub e peça revisão ao Scrum Master.

## 3. Execução automática

1. Abra o site publicado, pressione **F5** e depois **F12 → Console**.
2. Cole o conteúdo de `tests/qa-funcional.js` e tecle Enter. Não mexa o mouse sobre a página por 3 segundos.
3. Copie a tabela do console (clique com o botão direito → *Copy*) para a seção 6.

## 4. Casos de teste manuais: funcionalidades

| ID | Passos | Resultado esperado | Resultado |
| --- | --- | --- | --- |
| C01 | Clicar em cada link do menu | Rola até a seção certa e marca o link ativo | [ ] |
| C02 | Clicar em "Agendar consulta" (topo, meio e rodapé) | Abre o WhatsApp do Mateus com mensagem pronta | [ ] |
| C03 | Clicar nas 6 abas de Áreas de atuação | Troca título, texto e número do painel | [ ] |
| C04 | Usar as setas do teclado nas abas | Foco e seleção acompanham | [ ] |
| C05 | Abrir e fechar as 7 perguntas do FAQ | Abre uma, fecha ao clicar de novo | [ ] |
| C06 | Botão "Tire suas dúvidas aqui" | Leva ao FAQ | [ ] |
| C07 | Barra de progresso ao rolar | Avança de 0 a 100% | [ ] |
| C08 | Menu mobile (janela até 900 px): abrir, escolher link, fechar | Fecha ao escolher e a página rola | [ ] |
| C09 | Abrir o site no topo, sem rolar, e mexer o mouse por toda a tela | Nenhuma pílula aparece: só logo, links e botão sobre o fundo, sem moldura | [ ] |
| C10 | Rolar para baixo (passando uns 100 px) | A pílula surge com um "plim" (cresce e assenta) | [ ] |
| C11 | Fotos 1 e 2 | Recorte orgânico, rosto sem corte, legenda inteira | [ ] |
| C12 | Textura de Monstera | Visível e sutil, sem atrapalhar leitura, seleção de texto ou cliques | [ ] |
| C13 | Voltar ao topo (rolando ou clicando no logo) | A pílula encolhe e se funde à barra, sem deixar moldura visível | [ ] |

## 5. Estados e responsividade

| ID | Cenário | Esperado | Resultado |
| --- | --- | --- | --- |
| E01 | Passar o mouse nos botões, abas e cards | Feedback visual (hover) | [ ] |
| E02 | Navegar só com Tab | Foco sempre visível, ordem lógica | [ ] |
| E03 | Largura 320, 375, 768, 1024 e 1440 px | Sem rolagem horizontal, nada sobreposto | [ ] |
| E04 | Chrome, Edge e Firefox | Mesmo comportamento | [ ] |

## 6. Registro dos resultados

| Data | Ambiente (navegador / largura) | Casos que falharam | Issue aberta |
| --- | --- | --- | --- |
|  |  |  |  |

> Para cada falha, abra uma **Issue** com passos para repetir, print e navegador.
