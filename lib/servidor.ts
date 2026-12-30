import { randomBytes } from 'node:crypto'
import { demonstracao } from './demonstracao.ts'
import type { Consulta, Fornecedor } from './fornecedor.ts'
import { extras, montar, type ExtraId, type ItemId } from './planos.ts'

// Nenhum fornecedor real foi contratado. Quando for, ele entra aqui, passando por semDadosPessoais().
export const fornecedor: Fornecedor = demonstracao
export const emTeste = true

/** `origem` existe só no complemento: é o pedido, já pago, que vai receber as consultas novas. */
export type Pedido = {
  id: string; placa: string; nome: string; centavos: number; itens: ItemId[]
  origem: string | null; pago: boolean; consulta: Consulta | null
}

// Memória do processo: serve para testar. No ar, trocar por banco de dados com prazo de exclusão.
const g = globalThis as unknown as { pedidos?: Map<string, Pedido>; visitas?: Map<string, number[]> }
const pedidos: Map<string, Pedido> = (g.pedidos ??= new Map())
const visitas: Map<string, number[]> = (g.visitas ??= new Map())

type Produto = { nome: string; centavos: number; itens: ItemId[] }
function criar(placa: string, { nome, centavos, itens }: Produto, origem: string | null): Pedido {
  const p: Pedido = { id: randomBytes(16).toString('hex'), placa, nome, centavos, itens, origem, pago: false, consulta: null }
  pedidos.set(p.id, p)
  return p
}
export const criarPedido = (placa: string, escolhidos: ExtraId[]) => criar(placa, montar(escolhidos), null)

/** Só complementa relatório pago, e nunca cobra de novo por algo que ele já tem. */
export function criarComplemento(origem: string, qual: ExtraId): Pedido | null {
  const p = pedidos.get(origem)
  const c = extras[qual]
  if (!p?.pago || !p.consulta || p.origem || c.itens.some((i) => p.itens.includes(i))) return null
  return criar(p.placa, { nome: c.nome, centavos: c.depois, itens: c.itens }, p.id)
}

/** Chamar só depois de confirmar o pagamento. Devolve o pedido onde o relatório aparece. */
export async function entregar(pedido: Pedido): Promise<string> {
  const alvo = pedido.origem ? pedidos.get(pedido.origem) : pedido
  if (!alvo) throw new Error('pedido de origem sumiu')
  if (pedido.pago) return alvo.id
  const nova = await fornecedor.relatorio(pedido.placa, pedido.itens)
  if (!nova) throw new Error('sem resposta do fornecedor')
  alvo.consulta = alvo.consulta ? { ...alvo.consulta, resultados: { ...alvo.consulta.resultados, ...nova.resultados } } : nova
  alvo.itens = [...new Set([...alvo.itens, ...pedido.itens])]
  pedido.pago = true
  return alvo.id
}
export const acharPedido = (id: string) => pedidos.get(id) ?? null

/** Cada prévia custa dinheiro: no máximo 10 por hora para cada pessoa. */
export function passouDoLimite(quem: string, agora = Date.now(), max = 10): boolean {
  const recentes = (visitas.get(quem) ?? []).filter((t) => agora - t < 3_600_000)
  if (recentes.length >= max) return true
  recentes.push(agora)
  visitas.set(quem, recentes)
  return false
}
