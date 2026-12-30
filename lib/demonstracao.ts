import type { Consulta, Ficha, Fornecedor, Previa, Resultado } from './fornecedor.ts'
import type { ItemId } from './planos.ts'
import { donoParcial } from './privacidade.ts'

// Carros inventados. Só estas placas respondem, para ninguém confundir exemplo com resultado real.
const ok = (resumo: string): Resultado => ({ situacao: 'nada_consta', resumo })
const falhou: Resultado = {
  situacao: 'nao_verificado',
  resumo: 'A base não respondeu. Isso não quer dizer que está tudo certo.',
  oQueFazer: 'Tente de novo mais tarde ou confira no canal oficial antes de fechar negócio.',
}
const dono = (nome: string, documento: string): Resultado => {
  const d = donoParcial(nome, documento)
  if (!d) return falhou
  return {
    situacao: 'informado', resumo: `O carro está no nome de ${d.nome}`,
    detalhes: [d.documento ? `CPF ou CNPJ: ${d.documento}` : 'CPF ou CNPJ: não informado'],
    oQueFazer: 'Peça um documento com foto do vendedor e compare. Se o carro estiver em outro nome, peça a procuração antes de pagar.',
  }
}
const limpo: Record<ItemId, Resultado> = {
  debitos: ok('Nenhum débito encontrado no nome do veículo.'),
  roubo: ok('Nenhum registro de roubo ou furto encontrado.'),
  judicial: ok('Nenhum bloqueio judicial encontrado.'),
  financiamento: ok('Nenhum financiamento ativo encontrado.'),
  leilao: ok('Nenhuma passagem encontrada nas bases consultadas. Nem todo leiloeiro informa os seus carros.'),
  recall: ok('Nenhuma campanha pendente encontrada.'),
  dono: dono('Fulano de Tal Exemplo', '000.111.222-00'),
}
type Carro = { previa: Omit<Previa, 'placa' | 'demonstracao'>; ficha: Ficha; resultados: Record<ItemId, Resultado> }
const carros: Record<string, Carro> = {
  TST0001: {
    previa: { fabricante: 'Marca de exemplo', modelo: 'Hatch de exemplo 1.0', anoFabricacao: 2019, anoModelo: 2020 },
    ficha: { cor: 'Prata', cidade: 'Goiânia, GO', combustivel: 'Flex', fipe: 'R$ 48.900,00', uso: 'passeio', finalChassi: '0001', finalMotor: '1001' },
    resultados: limpo,
  },
  TST0002: {
    previa: { fabricante: 'Marca de exemplo', modelo: 'Sedã de exemplo 1.6', anoFabricacao: 2017, anoModelo: 2018 },
    ficha: { cor: 'Preto', cidade: 'Campinas, SP', combustivel: 'Flex', fipe: 'R$ 61.300,00', uso: 'passeio', finalChassi: '0002', finalMotor: '1002' },
    resultados: {
      ...limpo,
      debitos: {
        situacao: 'consta', resumo: 'Há R$ 2.316,40 em aberto.',
        detalhes: ['IPVA: R$ 1.842,00', 'Multas: R$ 474,40', 'Licenciamento: em dia'],
        oQueFazer: 'Peça a quitação antes da transferência ou desconte esse valor do preço, por escrito.',
      },
      financiamento: {
        situacao: 'consta', resumo: 'O carro ainda está preso a um financiamento.',
        detalhes: ['Tipo: alienação fiduciária', 'Situação: ativa'],
        oQueFazer: 'Não pague ao vendedor antes de o banco dar a baixa. Combine a quitação direto com o banco.',
      },
      leilao: {
        situacao: 'consta', resumo: 'Aparece em 1 leilão.',
        detalhes: ['Data: maio de 2022', 'Condição informada: média monta'],
        oQueFazer: 'Faça vistoria cautelar e consulte o seguro antes. Carro de leilão costuma valer menos.',
      },
    },
  },
  TST0003: {
    previa: { fabricante: 'Marca de exemplo', modelo: 'Picape de exemplo 1.8', anoFabricacao: 2021, anoModelo: 2021 },
    ficha: { cor: 'Branco', cidade: 'Curitiba, PR', combustivel: 'Diesel', fipe: null, uso: 'carga', finalChassi: '0003', finalMotor: null },
    resultados: { ...limpo, debitos: falhou, leilao: falhou, dono: dono('Loja de Exemplo Ltda', '00.000.000/0000-00') },
  },
}

const paraPrevia = (placa: string, c: Carro): Previa => ({ placa, ...c.previa, demonstracao: true })

export const demonstracao: Fornecedor = {
  async previa(placa) { return carros[placa] ? paraPrevia(placa, carros[placa]) : null },
  async relatorio(placa, itens): Promise<Consulta | null> {
    const c = carros[placa]
    if (!c) return null
    return {
      previa: paraPrevia(placa, c),
      ficha: c.ficha,
      resultados: Object.fromEntries(itens.map((i) => [i, c.resultados[i]])),
      feitaEm: new Date().toISOString(),
    }
  },
}
