// Duas fotos na mesma posição: a de faróis acesos aparece por cima quando a placa fica completa.
// Geradas no Gemini pelo Rafael; recorte e tamanhos em scripts/fotos.mjs.
const foto = (nome: string) => ({
  src: `/carro-${nome}-960.webp`, srcSet: `/carro-${nome}-960.webp 960w, /carro-${nome}-1800.webp 1800w`,
  sizes: '(min-width:760px) 52rem, 122vw', width: 1800, height: 1145, alt: '', decoding: 'sync' as const,
})
export function Carro() {
  return <><img className="foto" {...foto('apagado')} fetchPriority="high" /><img className="foto acesa" {...foto('aceso')} /></>
}
