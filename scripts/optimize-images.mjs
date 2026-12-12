// Gera as imagens otimizadas que o site realmente serve.
//
// Uso: npm run optimize:images
//
// Por que existe: as fotos originais têm 1200-1600 px e os PNGs pesam até 3 MB. No celular isso
// vira segundos de download. Aqui geramos WebP em vários tamanhos (o navegador escolhe o menor
// que serve, via srcset) e embutimos o tratamento de cor "photo-grade" (contraste 1.03 e
// saturação 1.04) na própria imagem, para não precisar de `filter` CSS em cada foto, que custa
// pintura e memória no celular.
//
// Entradas : public/fotos-39/*.jpg (só as referenciadas em src/) e os PNGs em assets-src/
// Saídas   : public/img/**, public/logo.png e src/data/photoManifest.ts (gerado, não edite)
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const outPhotos = path.join(publicDir, 'img', 'fotos')
const outImg = path.join(publicDir, 'img')
const assetsSrc = path.join(root, 'assets-src')

const PHOTO_WIDTHS = [480, 800, 1200]
const WEBP_PHOTO = { quality: 74, effort: 5 }

// Mesmo efeito do antigo `.photo-grade { filter: contrast(1.03) saturate(1.04) }`.
const grade = (img) => img.modulate({ saturation: 1.04 }).linear(1.03, -0.015 * 255)

async function listSourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name)
      return e.isDirectory() ? listSourceFiles(full) : [full]
    }),
  )
  return files.flat().filter((f) => /\.(ts|tsx)$/.test(f))
}

async function referencedPhotos() {
  const names = new Set()
  for (const file of await listSourceFiles(path.join(root, 'src'))) {
    const text = await readFile(file, 'utf8')
    for (const m of text.matchAll(/\/fotos-39\/(foto-\d+)\.jpg/g)) names.add(m[1])
  }
  return [...names].sort()
}

function widthsFor(originalWidth) {
  const list = PHOTO_WIDTHS.filter((w) => w < originalWidth)
  list.push(Math.min(originalWidth, PHOTO_WIDTHS[PHOTO_WIDTHS.length - 1]))
  return [...new Set(list)]
}

async function buildPhotos() {
  await mkdir(outPhotos, { recursive: true })
  const manifest = {}
  for (const name of await referencedPhotos()) {
    const file = path.join(publicDir, 'fotos-39', `${name}.jpg`)
    // rotate() aplica a orientação EXIF, igual ao que o navegador mostra
    const { data, info } = await sharp(file).rotate().toBuffer({ resolveWithObject: true })
    const widths = widthsFor(info.width)
    for (const w of widths) {
      await grade(sharp(data).resize({ width: w, withoutEnlargement: true }))
        .webp(WEBP_PHOTO)
        .toFile(path.join(outPhotos, `${name}-${w}.webp`))
    }
    manifest[name] = { w: info.width, h: info.height, widths }
  }
  const body = `// GERADO por scripts/optimize-images.mjs (npm run optimize:images). Não edite à mão.
export interface PhotoMeta {
  /** largura e altura reais da foto original, em px (já com a orientação EXIF aplicada) */
  w: number
  h: number
  /** larguras disponíveis em /img/fotos/<nome>-<largura>.webp */
  widths: readonly number[]
}

export const PHOTO_MANIFEST: Record<string, PhotoMeta> = ${JSON.stringify(manifest, null, 2)}
`
  await writeFile(path.join(root, 'src', 'data', 'photoManifest.ts'), body)
  return Object.keys(manifest).length
}

async function buildCutouts() {
  // Retrato recortado (PNG com transparência): WebP mantém o canal alfa.
  for (const w of [400, 600, 800]) {
    await sharp(path.join(assetsSrc, 'retrato-isael.png'))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80, alphaQuality: 90, effort: 5 })
      .toFile(path.join(outImg, `retrato-isael-${w}.webp`))
  }
  // Foto industrial: tratada como as demais fotos.
  for (const w of [480, 800, 1000]) {
    await grade(sharp(path.join(assetsSrc, 'porta-palete.png')).resize({ width: w, withoutEnlargement: true }))
      .webp(WEBP_PHOTO)
      .toFile(path.join(outImg, `porta-palete-${w}.webp`))
  }
}

async function buildLogo() {
  // Aparece em 44-96 px e como favicon. O original tinha 1312 px e 346 KB.
  await sharp(path.join(assetsSrc, 'logo.png'))
    .resize({ width: 192, withoutEnlargement: true })
    .png({ palette: true, quality: 90, compressionLevel: 9 })
    .toFile(path.join(publicDir, 'logo.png'))
}

await mkdir(outImg, { recursive: true })
const count = await buildPhotos()
await buildCutouts()
await buildLogo()
console.log(`OK: ${count} fotos x variações, retrato, porta-palete e logo gerados em public/img/`)
