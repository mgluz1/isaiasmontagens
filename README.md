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
├── data/siteData.ts        # textos e conteúdos editáveis do site
└── index.css               # tokens de design e estilos globais
public/
├── fotos-39/               # fotos reais de obras usadas na galeria e nas seções
├── assinatura/             # assinatura "desenvolvido por MGLabs"
├── logo.png, robots.txt, sitemap.xml
index.html                  # metadados, Open Graph e JSON-LD (LocalBusiness)
docs/banner.png             # banner deste README
```

## Hospedagem (Netlify)

O site é publicado como site estático a partir do build do Vite. A configuração fica em [`netlify.toml`](netlify.toml):

| Campo            | Valor           |
|------------------|-----------------|
| Comando de build | `npm run build` |
| Diretório        | `dist`          |
| Node             | 22              |

Para publicar, conecte este repositório em **Netlify → Add new site → Import an existing project** e confirme as configurações acima. Cada push na branch `main` gera um novo deploy automaticamente.

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion`: as animações são reduzidas para quem pede menos movimento.
- Galeria com lightbox acessível (navegação por `←`, `→` e `Esc`).
- Layout verificado em 1440, 768, 390 e 360 px, sem rolagem horizontal.

## Créditos

Desenvolvido por MGLabs.
