export type ExtraId = 'dono' | 'dividas' | 'leilao'
export type ItemId = 'roubo' | 'recall' | 'debitos' | 'financiamento' | 'judicial' | 'leilao' | 'dono'

export const itens: Record<ItemId, { nome: string; explica: string }> = {
  roubo: { nome: 'Roubo e furto', explica: 'Se há registro de ocorrência' },
  recall: { nome: 'Recall', explica: 'Se há campanha de conserto da fábrica' },
  debitos: { nome: 'IPVA, multas e licenciamento', explica: 'Se há valor em aberto que fica com o carro' },
  financiamento: { nome: 'Financiamento em aberto', explica: 'Se o carro ainda está preso ao banco' },
  judicial: { nome: 'Bloqueio judicial', explica: 'Se a Justiça travou a transferência' },
  leilao: { nome: 'Passagem por leilão', explica: 'Se aparece nas bases de leilão consultadas' },
  dono: { nome: 'Dono do carro', explica: 'Nome abreviado e parte do CPF, para conferir com o documento do vendedor' },
}
export const todosItens = Object.keys(itens) as ItemId[]

// Básico e básico com uma consulta custam o mesmo que no Placaí em 30/12/2026; o Rafael vai rever depois.
/** Sempre entra. `ficha` é o que o relatório traz além das consultas. */
export const basico = {
  nome: 'Básico', centavos: 1290, itens: ['roubo', 'recall'] as ItemId[],
  ficha: ['Cor', 'Cidade', 'Combustível', 'Valor FIPE', 'Final do chassi', 'Final do motor', 'Quilometragem esperada'],
}
/** Consultas separadas. `junto`: preço somado ao básico na mesma compra. `depois`: dentro de um relatório já pago. */
export const extras: Record<ExtraId, { nome: string; explica: string; junto: number; depois: number; itens: ItemId[] }> = {
  dividas: { nome: 'Dívidas e bloqueios', explica: 'IPVA, multas, licenciamento, financiamento e bloqueio judicial', junto: 990, depois: 1590, itens: ['debitos', 'financiamento', 'judicial'] },
  leilao: { nome: 'Passagem por leilão', explica: 'Se o carro aparece nas bases de leilão consultadas', junto: 1290, depois: 1790, itens: ['leilao'] },
  dono: { nome: 'Dono do carro', explica: 'Nome abreviado e parte do CPF, para conferir com o documento do vendedor', junto: 890, depois: 1390, itens: ['dono'] },
}
export const listaExtras = Object.keys(extras) as ExtraId[]
export const extrasQueFaltam = (tem: ItemId[]) => listaExtras.filter((c) => extras[c].itens.some((i) => !tem.includes(i)))

export const ehExtra = (v: unknown): v is ExtraId => typeof v === 'string' && Object.hasOwn(extras, v)
export const saoExtras = (v: unknown): v is ExtraId[] => Array.isArray(v) && v.every(ehExtra) && new Set(v).size === v.length

/** O básico com as consultas escolhidas. O preço é sempre a soma do que aparece na tela. */
export function montar(escolhidos: ExtraId[]) {
  const e = listaExtras.filter((x) => escolhidos.includes(x)).map((x) => extras[x])
  return {
    nome: [basico, ...e].map((x) => x.nome).join(' + '),
    centavos: e.reduce((s, x) => s + x.junto, basico.centavos),
    itens: [...basico.itens, ...e.flatMap((x) => x.itens)],
  }
}
export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
