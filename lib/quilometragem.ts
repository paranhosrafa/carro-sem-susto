export type Uso = 'passeio' | 'carga' | 'moto'

// Mesma conta do Placaí (lida no código público deles em 30/12/2026): idade do carro × km por ano.
const porAno = { passeio: [10_000, 13_000], carga: [12_000, 14_000] } as const

/** Faixa esperada pela idade. Não é a quilometragem do painel. Para moto não temos referência. */
export function kmEsperada(anoFabricacao: number, uso: Uso, hoje = new Date()): [number, number] | null {
  if (uso === 'moto') return null
  const idade = Math.max(1, hoje.getFullYear() - anoFabricacao)
  return [idade * porAno[uso][0], idade * porAno[uso][1]]
}
