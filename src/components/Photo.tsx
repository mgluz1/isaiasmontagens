import type { ImgHTMLAttributes } from 'react'
import { PHOTO_MANIFEST } from '../data/photoManifest'

type PhotoProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'width' | 'height' | 'sizes'
> & {
  /** Caminho da foto original, ex.: /fotos-39/foto-29.jpg (as versões WebP são derivadas dele). */
  src: string
  /**
   * Largura que a imagem ocupa na tela, em CSS. O navegador usa isto para escolher a menor
   * versão que serve, então precisa refletir o layout real (ex.: "(min-width:1024px) 380px, 90vw").
   */
  sizes: string
}

/**
 * Foto responsiva. Aponta para as versões geradas por `npm run optimize:images`
 * (WebP em 480/800/1200 px). Por padrão é preguiçosa (`lazy`) e decodificada fora da thread
 * principal; passe `loading="eager"` (e `fetchPriority="high"`) só para o que aparece na
 * primeira tela. Informa largura e altura reais para o navegador reservar o espaço e não
 * deixar a página pular quando a foto chega.
 */
export function Photo({ src, sizes, alt, loading = 'lazy', ...rest }: PhotoProps) {
  const key = src.split('/').pop()?.replace(/\.jpg$/i, '') ?? ''
  const meta = PHOTO_MANIFEST[key]

  if (!meta) {
    // Foto sem versão otimizada: usa o original, para nunca quebrar a imagem.
    return <img src={src} alt={alt} loading={loading} decoding="async" {...rest} />
  }

  const srcSet = meta.widths.map((w) => `/img/fotos/${key}-${w}.webp ${w}w`).join(', ')
  const fallbackWidth = meta.widths.includes(800) ? 800 : meta.widths[meta.widths.length - 1]

  return (
    <img
      src={`/img/fotos/${key}-${fallbackWidth}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={loading}
      decoding="async"
      {...rest}
    />
  )
}

/** Retrato recortado do Isael (WebP com transparência). Largura intrínseca: 800 px. */
export const RETRATO_ISAEL = {
  src: '/img/retrato-isael-800.webp',
  srcSet:
    '/img/retrato-isael-400.webp 400w, /img/retrato-isael-600.webp 600w, /img/retrato-isael-800.webp 800w',
  width: 800,
  height: 1200,
} as const

/** Foto industrial de porta-paletes (WebP). Largura intrínseca: 1000 px. */
export const PORTA_PALETE = {
  src: '/img/porta-palete-800.webp',
  srcSet:
    '/img/porta-palete-480.webp 480w, /img/porta-palete-800.webp 800w, /img/porta-palete-1000.webp 1000w',
  width: 1000,
  height: 1500,
} as const
