import { limparPlaca, placaValida } from '../../../lib/placa.ts'
import { emTeste, fornecedor, passouDoLimite } from '../../../lib/servidor.ts'

const erro = (mensagem: string, status: number) => Response.json({ mensagem }, { status })

export async function POST(req: Request) {
  const corpo = await req.json().catch(() => null)
  const placa = limparPlaca(String(corpo?.placa ?? ''))
  if (!placaValida(placa)) return erro('Confira a placa: são 7 letras e números, como ABC1D23.', 400)
  const quem = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  // Em teste a prévia não custa nada, então dá para testar à vontade.
  if (passouDoLimite(quem, Date.now(), emTeste ? 500 : 10)) return erro('Você já fez 10 consultas na última hora. Tente de novo mais tarde.', 429)
  try {
    const previa = await fornecedor.previa(placa)
    if (!previa) {
      return erro(emTeste
        ? 'O site ainda está em teste e só responde às placas de exemplo: TST0001, TST0002 e TST0003.'
        : 'Não achamos essa placa. Confira se digitou certo.', 404)
    }
    return Response.json(previa)
  } catch {
    return erro('A base não respondeu agora. Tente de novo em alguns minutos.', 503)
  }
}
