import { acharPedido, emTeste, entregar } from '../../../../../lib/servidor.ts'

// Só existe em teste. No ar, quem confirma o pagamento é o aviso assinado do Pix, nunca o navegador.
export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const pedido = acharPedido((await params).id)
  if (!emTeste || !pedido) return Response.json({ mensagem: 'Pedido não encontrado.' }, { status: 404 })
  return Response.json({ id: await entregar(pedido) })
}
