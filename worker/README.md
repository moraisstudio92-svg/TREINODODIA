# Servidor da foto → calorias (opcional)

A versão do app aberta pelo **Claude** já estima as calorias pela foto sem nada disso.
Este servidor serve para a versão do **GitHub Pages** fazer o mesmo.

## O que você precisa
- Conta gratuita no **Cloudflare** (cloudflare.com).
- Uma chave da **API da Anthropic** (console.anthropic.com). A API é paga por uso: cada foto custa centavos.

## Passo a passo
1. No Cloudflare, vá em **Workers & Pages → Create → Create Worker**, dê o nome `forja-foto` e crie.
2. Clique em **Edit code**, apague o conteúdo e cole o arquivo `foto.js` desta pasta. Clique em **Deploy**.
3. Em **Settings → Variables and Secrets**, adicione um **Secret** chamado `ANTHROPIC_API_KEY` com a sua chave.
4. Copie o endereço do worker (algo como `https://forja-foto.SEUNOME.workers.dev`).
5. No `index.html`, troque `CONFIG={fotoEndpoint:''}` por `CONFIG={fotoEndpoint:'https://forja-foto.SEUNOME.workers.dev'}` — ou peça para o Claude fazer isso.

## Segurança
- A chave fica só no Cloudflare, nunca no app.
- O servidor só aceita pedidos vindos de `https://moraisstudio92-svg.github.io`.
- Para limitar gastos, defina um limite mensal no console da Anthropic.
