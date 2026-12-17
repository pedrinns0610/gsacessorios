# Site GS Celulares & Acessórios

Landing page estática (HTML + CSS + JS puros, sem build). Hospedagem: **GitHub Pages**. DNS: **Cloudflare**.

## Estrutura

```
index.html            página principal (SEO, schema.org, FAQ, galeria)
404.html              página de erro (o GitHub Pages usa automaticamente)
robots.txt            libera o Google e os robôs de IA e aponta o sitemap
sitemap.xml           sitemap com as fotos da galeria (image sitemap)
site.webmanifest      ícones e cores para Android / "adicionar à tela inicial"
favicon.ico / favicon.svg / apple-touch-icon.png / icon-*.png   favicons feitos a partir da logo
og-image.jpg          imagem que aparece ao compartilhar o link (WhatsApp, Instagram, Facebook)
.nojekyll             faz o GitHub Pages servir os arquivos sem processar
CNAME                 domínio do GitHub Pages (gsaccessorios.com.br)
llms.txt              resumo da loja em texto simples para assistentes de IA (ChatGPT, Claude, Perplexity)
assets/css/style.css  estilos
assets/js/main.js     galeria com foto ampliada, menu mobile, placa ABERTO/FECHADO
assets/fonts/         fontes hospedadas no próprio site (Bungee, Barlow)
assets/img/           logo, monograma e fotos (WebP, sem dados de localização)
```

## 1. Domínio

O site já está configurado para **https://gsaccessorios.com.br** (canonical, sitemap, robots, Open Graph, schema e `llms.txt`).
O arquivo `CNAME` (sem extensão) contém `gsaccessorios.com.br`: é ele que diz ao GitHub Pages qual domínio usar. Não apague.

## 2. Publicar no GitHub (PC → GitHub)

1. Crie um repositório no GitHub (ex.: `gs-celulares-site`).
2. Envie **o conteúdo desta pasta** para a raiz do repositório (GitHub Desktop, VS Code ou `git push`).
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)`** → Save.
4. Em **Settings → Pages → Custom domain**, confirme `gsaccessorios.com.br` (o GitHub lê do arquivo `CNAME`) e salve.
5. Depois que o DNS propagar, marque **Enforce HTTPS**.

Toda alteração enviada para a branch `main` é publicada sozinha em 1 a 2 minutos.

## 3. DNS na Cloudflare

Em **Cloudflare → seu domínio → DNS → Records**:

| Tipo  | Nome  | Conteúdo                     | Proxy |
|-------|-------|------------------------------|-------|
| CNAME | `www` | `SEU-USUARIO.github.io` (troque pelo seu usuário do GitHub) | Somente DNS (nuvem cinza) |
| A     | `@`   | `185.199.108.153`            | Somente DNS |
| A     | `@`   | `185.199.109.153`            | Somente DNS |
| A     | `@`   | `185.199.110.153`            | Somente DNS |
| A     | `@`   | `185.199.111.153`            | Somente DNS |

- Deixe **Somente DNS** (nuvem cinza) até o GitHub emitir o certificado HTTPS e o "Enforce HTTPS" ficar disponível. Depois, se quiser o proxy da Cloudflare (nuvem laranja), ative-o e use **SSL/TLS → Full** (nunca "Flexible", que causa loop de redirecionamento).
- O endereço principal é `gsaccessorios.com.br` (sem www). Com o registro `www` acima, o próprio GitHub Pages redireciona `www.gsaccessorios.com.br` para ele.

## 4. Google Search Console

1. Acesse search.google.com/search-console e adicione uma propriedade do tipo **Domínio**.
2. O Google mostra um registro **TXT**. Na Cloudflare, crie: Tipo `TXT`, Nome `@`, Conteúdo = o texto do Google. Clique em Verificar.
   (Alternativa: propriedade "Prefixo do URL" com a meta tag; há um espaço comentado para ela no `<head>` do `index.html`.)
3. Em **Sitemaps**, envie: `https://gsaccessorios.com.br/sitemap.xml`
4. Em **Inspeção de URL**, cole `https://gsaccessorios.com.br/` e clique em **Solicitar indexação**.
5. Opcional: no **Bing Webmaster Tools** (bing.com/webmasters), use "Importar do Google Search Console" para cadastrar o site no Bing em um clique.

Dica de SEO local: crie ou atualize o **Perfil da Empresa no Google** (Google Maps) com o mesmo nome, endereço e telefone que estão no site, e coloque o link do site lá. É o que mais ajuda a aparecer em "conserto de celular perto de mim".

## 5. Assistentes de IA (ChatGPT, Claude, Perplexity, Gemini)

- `robots.txt` libera explicitamente os robôs de busca e de treinamento das IAs.
- `llms.txt` é um resumo em texto simples da loja (endereço, horário, serviços, produtos, desde 2022). Se algo mudar na loja, atualize também esse arquivo.
- O `index.html` tem dados estruturados (schema.org) com descrição, ano de abertura, serviços e perguntas frequentes, que IAs e o Google leem.
- O que mais pesa para as IAs recomendarem a loja: o **Perfil da Empresa no Google** atualizado, avaliações reais lá e o mesmo nome/endereço/telefone em todo lugar (site, Google, Instagram).

## 6. Depoimentos

Ficam num carrossel na seção `#depoimentos` do `index.html`. Para adicionar, copie um bloco `<figure class="depoimento">` e troque o texto e o nome (use apenas avaliações reais). A velocidade está em `INTERVALO` no `assets/js/main.js`.

## 7. Trocar ou adicionar fotos da galeria

1. Salve a foto em `assets/img/galeria/` em duas versões WebP: `nome.webp` (≈1200 px de largura) e `nome-thumb.webp` (≈720 px). Ferramenta grátis: squoosh.app.
2. No `index.html`, copie um `<li>` da lista `.galeria`, troque os caminhos, o `alt` (descreva a foto: ajuda no Google Imagens) e o número em `data-lightbox` (sequencial).
3. Acrescente a foto no `sitemap.xml`.

## Contatos usados no site

- WhatsApp: (31) 98497-2979
- Instagram: @gs_accessorios
- Endereço: Rua Antônio Bandeira, 1009 — Tupi, Belo Horizonte/MG — CEP 31844-130
- Horário: seg. a sáb. 8h–20h · dom. 8h–13h (a placa "Aberto agora" usa esse horário; edite `HORARIO` em `assets/js/main.js` se mudar)
