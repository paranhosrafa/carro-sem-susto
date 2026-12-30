import type { Metadata } from 'next'
import Link from 'next/link'
import { Relatorio } from '../../componentes/relatorio'
import { demonstracao } from '../../lib/demonstracao'
import { todosItens } from '../../lib/planos'

export const metadata: Metadata = { title: 'Relatório de exemplo' }
export default async function Pagina() {
  const c = await demonstracao.relatorio('TST0002', todosItens)
  return <div className="largura pagina"><h1>Como é o relatório completo</h1><Relatorio consulta={c!} /><p><Link className="botao" href="/">Consultar um carro</Link></p></div>
}
