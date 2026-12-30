import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Complementar } from '../../../componentes/complementar'
import { Relatorio } from '../../../componentes/relatorio'
import { Simular } from '../../../componentes/simular'
import { extras, extrasQueFaltam, itens, reais } from '../../../lib/planos'
import { acharPedido } from '../../../lib/servidor'

export const metadata: Metadata = { title: 'Seu pedido', referrer: 'no-referrer' }
export const dynamic = 'force-dynamic'

export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const pedido = acharPedido((await params).id)
  if (!pedido) return (
    <div className="largura pagina"><h1>Não achamos este pedido</h1><p>O endereço pode estar incompleto. <Link href="/">Consulte a placa de novo</Link>.</p></div>
  )
  if (pedido.pago && pedido.consulta) return <div className="largura pagina"><h1>Seu relatório</h1><Relatorio consulta={pedido.consulta} /><Complementar origem={pedido.id} tem={pedido.itens} /><p><Link href="/">Consultar outra placa</Link></p></div>
  if (pedido.pago && pedido.origem) redirect(`/pedido/${pedido.origem}`)
  return (
    <div className="largura pagina">
      <h1>Confira o pedido</h1>
      <div className="resumo">
        <p><span>Placa</span><b>{pedido.placa}</b></p><p><span>Relatório</span><b>{pedido.nome}</b></p>
        <p><span>Consultas</span><b>{`${pedido.origem ? '' : 'Ficha do carro, '}${pedido.itens.map((i) => itens[i].nome).join(', ')}`}</b></p>{!pedido.origem && extrasQueFaltam(pedido.itens).length > 0 && <p><span>Não consulta</span><b>{extrasQueFaltam(pedido.itens).map((x) => extras[x].nome).join(', ')}</b></p>}<p><span>Total</span><b>{reais(pedido.centavos)}</b></p>
      </div>
      <p>Pagamento único, sem assinatura. Você tem 7 dias para desistir e receber o dinheiro de volta. Ao pagar, você aceita os <Link href="/termos">termos de uso</Link>.</p>
      {pedido.itens.includes('dono') && <p>Este relatório traz dados parciais do dono. Ao pagar, você declara que vai usar só para avaliar a compra ou a venda deste carro.</p>}
      <p className="teste">Em teste: o Pix ainda não está ligado e nada será cobrado.</p>
      <Simular id={pedido.id} />
    </div>
  )
}
