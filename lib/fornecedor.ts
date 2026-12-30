import type { ItemId } from './planos.ts'
import type { Uso } from './quilometragem.ts'

/** "nao_verificado" nunca pode virar "nada_consta": a base pode estar fora do ar. */
export type Situacao = 'informado' | 'nada_consta' | 'consta' | 'nao_verificado'
export type Resultado = { situacao: Situacao; resumo: string; detalhes?: string[]; oQueFazer?: string }

/** Grátis. Só isto sai do servidor antes do pagamento. */
export type Previa = { placa: string; fabricante: string; modelo: string; anoFabricacao: number; anoModelo: number; demonstracao: boolean }
/** Pago. Chassi e motor só com os últimos 4 números: basta para comparar com o carro e não ajuda quem clona. */
export type Ficha = {
  cor: string; cidade: string; combustivel: string; fipe: string | null; uso: Uso
  finalChassi: string | null; finalMotor: string | null
}
export type Consulta = { previa: Previa; ficha: Ficha; resultados: Partial<Record<ItemId, Resultado>>; feitaEm: string }

export interface Fornecedor {
  previa(placa: string): Promise<Previa | null>
  relatorio(placa: string, itens: ItemId[]): Promise<Consulta | null>
}
