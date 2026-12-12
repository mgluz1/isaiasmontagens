// Gera public/og-image.jpg (1200x630) a partir de assets-src/og-image.html.
// Uso: npm run og:image
//
// Por que JPG e não WebP: WhatsApp, Facebook e LinkedIn leem JPG/PNG com segurança; WebP falha em
// alguns. O WhatsApp também descarta previews acima de ~300 KB, então o arquivo é comprimido para
// ficar abaixo disso.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = path.join(root, 'assets-src', 'og-image.html')
const out = path.join(root, 'public', 'og-image.jpg')

const chrome = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find(existsSync)
if (!chrome) throw new Error('Chrome/Chromium não encontrado.')

const png = path.join(mkdtempSync(path.join(tmpdir(), 'og-')), 'og.png')
try {
  // --virtual-time-budget dá tempo para as fontes do Google chegarem antes da captura.
  execFileSync(
    chrome,
    ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630',
      '--virtual-time-budget=5000', `--screenshot=${png}`, `file://${html}`],
    { stdio: 'ignore' },
  )
} catch {
  // o Chrome pode sair com código != 0 mesmo após salvar a captura; o que vale é o arquivo existir
}
if (!existsSync(png)) throw new Error('O Chrome não gerou a captura.')

for (const quality of [88, 84, 80, 76, 72]) {
  await sharp(png).jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(out)
  const kb = statSync(out).size / 1024
  if (kb < 250) {
    console.log(`public/og-image.jpg  1200x630  ${kb.toFixed(0)} KB  (qualidade ${quality})`)
    process.exit(0)
  }
}
console.warn('Atenção: o JPG ficou acima de 250 KB mesmo na menor qualidade testada.')
