# Como criar o site de um novo cliente

Este modelo gera uma página completa para pequenos negócios (topo com chamada, serviços,
sobre, números, depoimentos, perguntas frequentes, contato com mapa, botão flutuante do
WhatsApp e política de privacidade). **Tudo o que muda de um cliente para outro fica em um
único arquivo: `src/cliente.ts`.**

## 1. Pegue os dados com o cliente

Antes de começar, peça ao cliente:

- Nome do negócio, uma frase que resume o que ele faz e o bairro/cidade
- Logo (PNG ou SVG, de preferência com fundo transparente) e as cores da marca
- WhatsApp, telefone, e-mail, endereço e horário de funcionamento
- Links do Instagram, Facebook etc.
- Lista de serviços (nome + uma frase de cada)
- 2 a 4 fotos boas (do local, da equipe ou do trabalho)
- 3 depoimentos de clientes (podem vir das avaliações do Google)
- 3 a 5 perguntas que os clientes mais fazem

## 2. Crie uma cópia do modelo para o cliente

No GitHub, abra o repositório do modelo e clique em **Use this template → Create a new
repository** (ou faça um fork). Dê o nome do cliente, por exemplo `site-studio-bella`.
Assim o modelo original fica intacto para o próximo cliente.

## 3. Troque os dados em `src/cliente.ts`

Dá para editar direto no site do GitHub: abra o arquivo, clique no lápis ✏️, troque os
textos e clique em **Commit changes**. Regras simples:

| Quero…                         | Faço assim                                                             |
| ------------------------------ | ---------------------------------------------------------------------- |
| Trocar um texto                | Mudo só o que está entre as aspas `'...'`                              |
| Esconder uma seção inteira     | Deixo a lista vazia: `lista: []` ou `perguntas: []`                    |
| Esconder um dado (ex.: e-mail) | Deixo vazio: `email: ''`                                               |
| Mudar as cores                 | Troco os códigos `#...` (escolha em https://coolors.co)                |
| Usar a logo do cliente         | Envio o arquivo para a pasta `public` e escrevo `logo: '/logo.png'`    |
| Usar fotos do cliente          | Envio para `public` e escrevo `imagem: '/foto.jpg'`                    |
| Destacar parte do título       | Coloco entre colchetes: `'Seu cabelo do jeito que você [sempre quis]'` |
| Trocar um ícone                | Procuro em https://tabler.io/icons e escrevo `'tabler:nome-do-icone'`  |

O WhatsApp vai só com números, com 55 + DDD: `(11) 98765-4321` vira `'5511987654321'`.

> Dica: se ficar em dúvida, peça ao Claude "troque os dados do `src/cliente.ts` para o
> cliente X" e cole as informações que o cliente mandou.

Para trocar também o ícone da aba do navegador, substitua os arquivos em
`src/assets/favicons/` (um gerador grátis: https://realfavicongenerator.net).

## 4. Coloque o site no ar de graça (Netlify)

1. Crie uma conta grátis em https://app.netlify.com (entre com o GitHub).
2. Clique em **Add new site → Import an existing project → GitHub** e escolha o
   repositório do cliente.
3. A Netlify já reconhece tudo sozinha (o arquivo `netlify.toml` está pronto). Clique em
   **Deploy**. Em 1 a 2 minutos o site está no ar em um endereço `algo.netlify.app`.
4. Em **Site configuration → Change site name** você escolhe o endereço, por exemplo
   `studiobella.netlify.app`. Coloque esse mesmo endereço em `enderecoDoSite` no
   `src/cliente.ts`.
5. Se o cliente comprar um domínio próprio (`.com.br` no https://registro.br, cerca de
   R$ 40 por ano), adicione em **Domain management** e siga as instruções da Netlify.

Depois disso, cada alteração salva no GitHub atualiza o site sozinha.

Também funciona igual na Vercel (https://vercel.com) e na Cloudflare Pages.

## 5. Testar no seu computador (opcional)

Precisa do Node.js 22 ou mais novo (https://nodejs.org). No terminal, dentro da pasta:

```bash
npm install      # só na primeira vez
npm run dev      # abre o site em http://localhost:4321 e atualiza enquanto você edita
npm run build    # confere se está tudo certo antes de publicar
```

## O que vem pronto

- Textos em português, site rápido e adaptado para celular
- Botão do WhatsApp com mensagem já escrita, no topo, no meio, no fim e flutuante
- Mapa do Google com o endereço (preencha `coordenadas` para o ponto ficar exato), link para ligar com um toque
- Título, descrição e dados do negócio prontos para o Google (SEO e "LocalBusiness")
- Página de política de privacidade (LGPD) com o nome e e-mail do cliente
