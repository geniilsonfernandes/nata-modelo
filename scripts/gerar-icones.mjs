// Gera os ícones do app a partir de um SVG quadrado de 512.
// Precisa do sharp (npm install -D sharp).
// Uso: node gerar-icones.mjs public/icone.svg public
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [source, out = 'public'] = process.argv.slice(2)
if (!source) throw new Error('Informe o SVG: node gerar-icones.mjs public/icone.svg public')
const sharp = createRequire(resolve('package.json'))('sharp')
const svg = readFileSync(source, 'utf8')
mkdirSync(out, { recursive: true })

const png = (size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size)
const round = (size) => {
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.226}"/></svg>`
  return png(size).composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
}
await round(32).png().toFile(join(out, 'favicon-32.png'))
await round(192).png().toFile(join(out, 'icon-192.png'))
await round(512).png().toFile(join(out, 'icon-512.png'))
// iPhone e Android cortam o canto sozinhos: vão quadrados, e o do Android com mais respiro
await png(180).png().toFile(join(out, 'apple-touch-icon.png'))
const inner = await png(420).png().toBuffer()
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#1c1b1a' } }).composite([{ input: inner }]).png().toFile(join(out, 'icon-maskable-512.png'))
writeFileSync(join(out, 'favicon.svg'), svg.replace('<rect width="512" height="512"', '<rect width="512" height="512" rx="116"'))
console.log(`Ícones em ${out}`)
