<p align="center">
  <img src="docs/banner.png" alt="Isael Montagens — Montagem de móveis e porta-paletes industriais" width="100%" />
</p>

# Isael Montagens

Site oficial da **Isael Montagens**: montagem e desmontagem de móveis, cozinhas planejadas, painéis ripados, instalações e assistência técnica em **Goiânia e região**, além de montagem industrial de **porta-paletes** em todo o Brasil.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/) para build e desenvolvimento
- [Tailwind CSS 4](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) (ScrollTrigger) e [Motion](https://motion.dev/) para animações
- [Lucide](https://lucide.dev/) para ícones

## Rodando localmente

Pré-requisito: Node.js 22 ou superior.

```bash
npm install
npm run dev       # servidor de desenvolvimento
```

## Build de produção

```bash
npm run build     # checagem de tipos (tsc -b) + build do Vite, saída em dist/
npm run preview   # serve o build localmente para conferência
```

## Estrutura

```
src/
├── App.tsx                 # composição das seções
├── components/             # Hero, Header, Serviços, Precisão, Galeria, Industrial, Processo, Rodapé
│   └── Photo.tsx           # foto responsiva (srcset + dimensões) usada em todo o site
├── data/siteData.ts        # textos e conteúdos editáveis do site
├── data/photoManifest.ts   # GERADO: dimensões e tamanhos de cada foto (não editar à mão)
└── index.css               # tokens de design e estilos globais
public/
├── og-image.jpg            # GERADO: imagem da prévia de compartilhamento (1200x630)
├── fotos-39/               # fotos originais de obras (fonte das versões otimizadas)
├── img/                    # GERADO: WebP otimizados que o site realmente serve
├── assinatura/             # assinatura "desenvolvido por MGLabs"
├── logo.png, robots.txt, sitemap.xml
assets-src/                 # originais pesados (retrato, porta-palete, logo) e og-image.html, fora do deploy
scripts/optimize-images.mjs # gera public/img/ e src/data/photoManifest.ts
scripts/generate-og-image.mjs # gera public/og-image.jpg (prévia de compartilhamento)
index.html                  # metadados, Open Graph e JSON-LD (LocalBusiness)
docs/banner.png             # banner deste README
```

## Imagens e desempenho no celular

As fotos originais pesam de 100 KB a 3 MB, o que é caro em rede móvel. O site serve versões WebP em vários tamanhos (o navegador escolhe a menor que cabe na tela via `srcset`), com o tratamento de cor já embutido, e informa largura e altura de cada imagem para a página não pular ao carregar.

**Ao adicionar ou trocar uma foto:**

1. Coloque o JPG em `public/fotos-39/` e use-o no código com o componente `<Photo src="/fotos-39/foto-XX.jpg" sizes="..." />`.
2. Rode `npm run optimize:images` para gerar as versões otimizadas e atualizar o manifesto.
3. Faça o commit dos arquivos gerados em `public/img/` e de `src/data/photoManifest.ts`.

Se o passo 2 for esquecido, a foto continua aparecendo (usa o original), só que sem otimização.

Na animação, o que pesa no celular (`height` e `layout` animados, `backdrop-blur`, parallax e re-render por rolagem) é simplificado em telas pequenas ou de toque; o desktop mantém os efeitos completos.

## Prévia de compartilhamento

Ao colar o link no WhatsApp, Instagram, Facebook ou LinkedIn, aparece um cartão com a foto do Isael, o nome e a chamada. As tags ficam no `<head>` de [`index.html`](index.html) (Open Graph, com reserva para Twitter/X) e usam URLs absolutas de `https://isaelmontagens.com.br`.

A imagem é `public/og-image.jpg`: 1200x630 (proporção 1,91:1), JPG e abaixo de 300 KB, limite do WhatsApp. Ela é desenhada em [`assets-src/og-image.html`](assets-src/og-image.html). Para mudar foto ou texto, edite esse HTML e rode:

```bash
npm run og:image   # renderiza com o Chrome e grava public/og-image.jpg
```

As redes guardam a prévia em cache. Depois de publicar uma mudança, peça uma nova leitura em [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) (vale para Facebook, Instagram e WhatsApp) e [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Hospedagem (Netlify)

O site é publicado como site estático a partir do build do Vite. A configuração fica em [`netlify.toml`](netlify.toml):

| Campo            | Valor           |
|------------------|-----------------|
| Comando de build | `npm run build` |
| Diretório        | `dist`          |
| Node             | 22              |

**Site publicado:** https://isael-montagens.netlify.app

O projeto Netlify é `isael-montagens` (time `mgluz1`). Os deploys atuais são enviados manualmente pelo conector do Netlify, então um push na `main` **não** publica sozinho. Para ativar o deploy automático a cada push, conecte o repositório em **Netlify → Site configuration → Build & deploy → Link repository**; as configurações acima já estão no `netlify.toml`.

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion`: as animações são reduzidas para quem pede menos movimento.
- Galeria com lightbox acessível (navegação por `←`, `→` e `Esc`).
- Layout verificado em 1440, 768, 390 e 360 px, sem rolagem horizontal.

## Créditos

Desenvolvido por MGLabs.
