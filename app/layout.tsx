import type { Metadata, Viewport } from 'next'
import { Archivo, Barlow, Barlow_Condensed } from 'next/font/google'
import { Rodape, Topo } from '../componentes/moldura'
import './estilo.css'

const titulo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-titulo' })
const texto = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-texto' })
const placa = Barlow_Condensed({ subsets: ['latin'], weight: ['600'], variable: '--f-placa' })

export const metadata: Metadata = {
  title: { default: 'Carro Sem Susto: histórico do carro usado pela placa', template: '%s | Carro Sem Susto' },
  description: 'Veja dívidas, financiamento, leilão e outros registros de um carro usado antes de comprar. Site privado, sem ligação com o governo.',
  // Fora do ar para buscadores até o site estar pronto de verdade.
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#170b20' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable} ${placa.variable}`}>
      <body>
        <a className="pular" href="#conteudo">Ir para o conteúdo</a>
        <Topo />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  )
}
