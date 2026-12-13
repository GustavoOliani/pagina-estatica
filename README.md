# Hallow Twine

Site bilíngue gerado pelo Jekyll. O HTML publicado já contém os textos, então buscadores podem indexar cada versão sem executar JavaScript. O cabeçalho e o rodapé são includes compartilhados; os layouts de início, autor e atualizações são reutilizados nos dois idiomas.

## Conteúdo

Edite `_data/content/pt.json` e `_data/content/en.json`. Os arquivos são independentes para que o autor escreva cada idioma separadamente. Os textos atuais são provisórios; substitua-os pelo conteúdo aprovado antes do lançamento. As rotas por idioma ficam em `_data/routes.json`.

O link de compra/apoio está em `_config.yml` (`support_url`). Substitua o endereço de exemplo pelo Patreon ou pela loja oficial antes de publicar.

## Idiomas e SEO

Português: `/`, `/sobre/` e `/atualizacoes/`. Inglês: `/en/`, `/en/about/` e `/en/updates/`. O seletor abre a tradução da página atual. Se o idioma do navegador for diferente, uma sugestão aparece sem redirecionar os buscadores.

As páginas têm título e descrição próprios, `lang`, Open Graph, canonical e `hreflang`. O sitemap é gerado pelo plugin `jekyll-sitemap`; `robots.txt` aponta para ele. A configuração atual usa o endereço deste repositório:

- `url: "https://gustavooliani.github.io"`
- `baseurl: "/pagina-estatica"`

Se configurar um domínio próprio, atualize `url` com o domínio escolhido e deixe `baseurl: ""`.

## Publicação

No repositório, configure **Settings → Pages → Deploy from a branch**, escolha a branch `main` e a pasta raiz (`/`). O GitHub Pages compila o Jekyll automaticamente. Para outra hospedagem estática, compile o site com Jekyll e publique o conteúdo gerado em `_site/`. Abrir os arquivos fonte diretamente com `file://` não compila os layouts.

Antes do lançamento, configure domínio e link de apoio, substitua os textos provisórios, adicione imagem social e imagens reais otimizadas com textos alternativos e cadastre o domínio no Google Search Console.
