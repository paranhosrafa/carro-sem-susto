// Os fornecedores podem devolver nome, CPF e contato do dono. Nada disso sai do servidor:
// esta limpeza roda antes de guardar, mostrar ou registrar qualquer resposta.
const CHAVE_PESSOAL = /nome|name|cpf|cnpj|document|propriet|owner|financiad|financed|faturad|telefone|phone|celular|email|endereco|address|cep$|nascimento|mae$|contrato|contract|renavam|chassi|chassis|vin$|motor$/i
const DOCUMENTO = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b|\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g

export function semDadosPessoais(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(semDadosPessoais)
  if (v && typeof v === 'object') {
    return Object.fromEntries(
      Object.entries(v)
        .filter(([k]) => !CHAVE_PESSOAL.test(k))
        .map(([k, x]) => [k, semDadosPessoais(x)]),
    )
  }
  return typeof v === 'string' ? v.replace(DOCUMENTO, '[removido]') : v
}

/** Chassi e número do motor: guardar e mostrar só o final. */
export const soFinal = (v: unknown): string | null => {
  const s = String(v ?? '').replace(/[^a-z0-9]/gi, '')
  return s.length > 4 ? s.slice(-4).toUpperCase() : null
}

const LIGACAO = new Set(['de', 'da', 'do', 'das', 'dos', 'e'])
/**
 * Único caminho para mostrar o dono. Pessoa: primeiro nome, iniciais e o meio do CPF. Dá para conferir com o
 * documento do vendedor, mas não para descobrir quem é o dono de um carro visto na rua. Empresa: nome e CNPJ.
 */
export function donoParcial(nome: unknown, documento: unknown): { nome: string; documento: string | null } | null {
  const partes = String(nome ?? '').replace(/[^\p{L}\s&.'-]/gu, ' ').trim().split(/\s+/).filter(Boolean)
  if (!partes.length) return null
  const d = String(documento ?? '').replace(/\D/g, '')
  if (d.length === 14) return { nome: partes.join(' '), documento: d.replace(/^(..)(...)(...)(....)(..)$/, '$1.$2.$3/$4-$5') }
  const [primeiro, ...resto] = partes
  const iniciais = resto.filter((p) => !LIGACAO.has(p.toLowerCase())).map((p) => `${p[0].toUpperCase()}.`)
  return { nome: [primeiro, ...iniciais].join(' '), documento: d.length === 11 ? `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**` : null }
}
