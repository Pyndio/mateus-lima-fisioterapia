# Hospedagem e Atualização

## Onde o site está publicado

| Item | Valor |
| --- | --- |
| Serviço | GitHub Pages |
| Repositório | https://github.com/Pyndio/mateus-lima-fisioterapia |
| **Site no ar** | **https://pyndio.github.io/mateus-lima-fisioterapia/** |
| Branch publicada | `main` (pasta raiz) |
| Custo | Gratuito (exige repositório público) |

O GitHub Pages publica arquivos estáticos. Por isso o projeto não usa servidor, banco de dados nem etapa de compilação.

## Como o site foi publicado

1. Criar o repositório público `mateus-lima-fisioterapia` no GitHub.
2. Clonar para o computador e copiar os arquivos do projeto para a pasta.
3. Enviar com `git add .`, `git commit` e `git push`.
4. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
5. Aguardar 1 a 2 minutos. O endereço aparece no topo da tela de Pages.

## Como sinalizar o site no repositório

- No repositório, clique na engrenagem ao lado de **About** e preencha o campo **Website** com o link do site (ou marque *Use your GitHub Pages website*).
- Preencha a **Description** e os **Topics** (`fisioterapia`, `html`, `css`, `javascript`, `github-pages`).
- Mantenha o link no topo do `README.md`.

## Como atualizar o site

```bash
git add .
git commit -m "fix: descrição da alteração"
git push
```

O GitHub atualiza o site sozinho em cerca de 1 minuto. Para ver a mudança, abra o link e pressione **Ctrl + F5** (limpa o cache).

## Convenção de commits

| Prefixo | Quando usar |
| --- | --- |
| `feat:` | Nova seção ou funcionalidade |
| `fix:` | Correção de erro |
| `docs:` | Alteração na documentação |
| `style:` | Ajuste visual (cores, espaçamento) |
| `chore:` | Organização de arquivos |

## Problemas comuns

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| Erro 404 ao abrir o link | Pages ainda não ativado ou arquivo não se chama `index.html` | Conferir Settings → Pages e o nome do arquivo |
| Site antigo depois de atualizar | Cache do navegador | Ctrl + F5 |
| Imagens quebradas | Nome de arquivo diferente (maiúsculas contam) ou pasta errada | Conferir `assets/images/` e os caminhos em `js/main.js` |
| Estilo ou comportamento sumiu | Pastas `css/` ou `js/` não foram enviadas | Conferir se estão no repositório |
