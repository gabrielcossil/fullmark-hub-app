# Fullmark Hub — protótipo local

Front-end de demonstração da área do cliente da Fullmark: login, jornada do projeto, documentos, pesquisa científica (com o assistente simulado "Mark"), editor de textos, financeiro e suporte. SPA em JavaScript puro, sem build step, com suporte a PWA (instalável, funciona offline após a primeira abertura).

Instruções de uso, credenciais de demonstração e limites conhecidos: veja [LEIA-ME.txt](LEIA-ME.txt).

## Rodando localmente

```bash
python3 serve.py
```

Abre `http://127.0.0.1:8765`. No Mac, também é possível dar duplo clique em `Abrir-Fullmark.command`.

## Estrutura

```
index.html              shell da página (head, root da SPA, referências de script/estilo)
css/theme.css           design system (tema "Liquid Glass")
js/data-articles.js     metadados dos artigos de demonstração
js/data-pdf-files.js    PDFs de exemplo embutidos em base64 (download/abertura local)
js/data-pdf-pages.js    páginas dos PDFs pré-renderizadas em imagem (preview)
js/app.js               lógica da aplicação (estado, rotas, renderização)
js/form-shim.js         compatibilidade de envio de formulário em iframes com sandbox
pwa.js / pwa.css / sw.js  instalação como app e cache offline
assets/                 PDFs de exemplo servidos pelo app
```

`index.html` era originalmente um único arquivo de ~4,3 MB com todo o CSS e JavaScript embutidos inline; foi dividido nos arquivos acima para facilitar manutenção, permitir cache por arquivo no navegador e manter o histórico de alterações legível no Git — sem alterar nenhum comportamento ou tela do protótipo.
