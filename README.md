# Hallow Twine

Site bilíngue gerado pelo Jekyll. O HTML publicado já contém os textos, então buscadores podem indexar cada versão sem executar JavaScript. O cabeçalho e o rodapé são includes compartilhados; os layouts de início, autor e atualizações são reutilizados nos dois idiomas.

## Conteúdo

Edite `_data/content/pt.json` e `_data/content/en.json`. Os arquivos são independentes para que o autor escreva cada idioma separadamente. Os textos atuais são provisórios; substitua-os pelo conteúdo aprovado antes do lançamento. As rotas por idioma ficam em `_data/routes.json`.

O link de compra/apoio está em `_config.yml` (`support_url`). Substitua o endereço de exemplo pelo Patreon ou pela loja oficial antes de publicar.

## Imagens e ícones

Guarde os arquivos de mídia em `assets/`: imagens das seções em `assets/images/sections/`, retrato em `assets/images/author/`, imagens extras em `assets/images/pages/`, imagem para compartilhamento social em `assets/images/social/` e favicon em `assets/icons/`. `_data/assets.json` centraliza os caminhos usados pelos layouts; os valores começam vazios para não gerar requisições para arquivos inexistentes.

Ao adicionar uma imagem, preencha o caminho e as dimensões em `_data/assets.json` e atualize o texto alternativo correspondente em `_data/content/pt.json` e `_data/content/en.json`. Os layouts usam `relative_url`, então os links continuam funcionando no GitHub Pages com o `baseurl` do projeto. A imagem social e o favicon só aparecem quando seus caminhos forem definidos.

Para a web, prefira WebP redimensionado para o maior tamanho em que a imagem será exibida. As imagens de `assets/images/pages/` já têm versões WebP otimizadas; use essas versões nas páginas e estilos. Os originais e as imagens de referência permanecem no repositório, mas são excluídos do site gerado.

## Tipografia

O site inclui Parisienne e EB Garamond em `assets/fonts/` como alternativas manuscritas e serifadas, ambas sob a licença SIL Open Font License 1.1, com as respectivas licenças no mesmo diretório. A Amsterdam Two e o Garamond dos arquivos ZIP não estão incorporados: os arquivos compactados permanecem ignorados e excluídos da publicação até que haja licença para incorporá-los e redistribuí-los.

## Idiomas e SEO

Português: `/`, `/sobre/` e `/atualizacoes/`. Inglês: `/en/`, `/en/about/` e `/en/updates/`. O seletor abre a tradução da página atual. Se o idioma do navegador for diferente, uma sugestão aparece sem redirecionar os buscadores.

As páginas têm título e descrição próprios, `lang`, Open Graph, canonical e `hreflang`. O sitemap é gerado pelo plugin `jekyll-sitemap`; `robots.txt` aponta para ele. A configuração atual usa o endereço deste repositório:

- `url: "https://gustavooliani.github.io"`
- `baseurl: "/pagina-estatica"`

Se configurar um domínio próprio, atualize `url` com o domínio escolhido e deixe `baseurl: ""`.

## Publicação

No repositório, configure **Settings → Pages → Deploy from a branch**, escolha a branch `main` e a pasta raiz (`/`). O GitHub Pages compila o Jekyll automaticamente. Para outra hospedagem estática, compile o site com Jekyll e publique o conteúdo gerado em `_site/`. Abrir os arquivos fonte diretamente com `file://` não compila os layouts.

Antes do lançamento, configure domínio e link de apoio, substitua os textos provisórios, adicione imagem social e imagens reais otimizadas com textos alternativos e cadastre o domínio no Google Search Console.
