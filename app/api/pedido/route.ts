import { limparPlaca, placaValida } from '../../../lib/placa.ts'
import { ehExtra, saoExtras } from '../../../lib/planos.ts'
import { criarComplemento, criarPedido, fornecedor } from '../../../lib/servidor.ts'

const erro = (mensagem: string, status: number) => Response.json({ mensagem }, { status })

export async function POST(req: Request) {
  const corpo = await req.json().catch(() => null)
  if (corpo?.origem !== undefined) {
    const p = ehExtra(corpo.complemento) ? criarComplemento(String(corpo.origem), corpo.complemento) : null
    return p ? Response.json({ id: p.id }) : erro('Este relatório não pode receber essa consulta.', 400)
  }
  const placa = limparPlaca(String(corpo?.placa ?? ''))
  if (!placaValida(placa) || !saoExtras(corpo?.extras)) return erro('Volte e escolha a placa e o relatório de novo.', 400)
  if (!(await fornecedor.previa(placa))) return erro('Não achamos essa placa, então não dá para vender o relatório dela.', 404)
  return Response.json({ id: criarPedido(placa, corpo.extras).id })
}
