// Receita das fotos do carro: recorta os originais de ../fotos e grava as versões leves em public/.
import sharp from 'sharp'
const corte = { left: 344, top: 240, width: 2000, height: 1272 }
for (const nome of ['apagado', 'aceso'])
  for (const largura of [960, 1800]) {
    const s = await sharp(`../fotos/carro-${nome}-original.jpeg`).extract(corte).resize(largura).webp({ quality: 80 }).toFile(`public/carro-${nome}-${largura}.webp`)
    console.log(nome, largura, Math.round(s.size / 1024) + ' KB')
  }
const { data } = await sharp('../fotos/carro-apagado-original.jpeg').extract({ left: 344, top: 240, width: 60, height: 1272 }).resize(1, 5, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
console.log('borda', [...data].join(' '))
