import Link from 'next/link'
import { Busca } from '../componentes/busca'
import { Precos } from '../componentes/precos'
import { demonstracao } from '../lib/demonstracao'
import type { Resultado } from '../lib/fornecedor'
import { itens, type ItemId } from '../lib/planos'
import { emTeste } from '../lib/servidor'

const perguntas: [string, React.ReactNode][] = [
  ['Vocês são do Detran?', <>Não. Somos uma empresa privada que junta consultas de fornecedores e explica o resultado. Parte dos dados você <Link href="/fontes#gratis">consegue de graça nos canais oficiais</Link>.</>],
  ['Então por que pagar?', 'Para ver tudo junto, em português simples, com o que fazer em cada caso. Se você prefere procurar item por item, os canais oficiais resolvem uma boa parte.'],
  ['O básico é suficiente?', 'Serve para conferir se o anúncio bate com o carro e se há roubo ou recall. Antes de pagar pelo carro, veja também dívidas, financiamento e leilão. Dá para adicionar depois, mas sai mais barato marcar junto.'],
  ['Mostra quem é o dono do carro?', 'Em parte. Nos relatórios com essa consulta aparecem o primeiro nome, as iniciais do sobrenome e um pedaço do CPF. Isso basta para comparar com o documento do vendedor. Nome completo, CPF inteiro, telefone e endereço não aparecem.'],
  ['“Nada consta” quer dizer que o carro é bom?', 'Quer dizer que as bases consultadas não tinham registro naquela hora. Batida sem seguro, por exemplo, pode não aparecer. Faça também uma vistoria cautelar.'],
  ['E se uma base estiver fora do ar?', <>O item aparece como “Não verificado”, nunca como “Nada consta”. Você pode pedir <Link href="/reembolso">o dinheiro de volta</Link>.</>],
  ['Dá para pagar IPVA ou multa por aqui?', 'Não. Para pagar débitos ou pedir documentos, use só o site do Detran ou da Secretaria da Fazenda do seu estado.'],
]

export default async function Inicio() {
  const exemplo = await demonstracao.relatorio('TST0002', ['debitos', 'financiamento'])
  const alertas = Object.entries(exemplo?.resultados ?? {}) as [ItemId, Resultado][]
  return (
    <>
      <Busca emTeste={emTeste} />

      <section id="relatorios" className="largura bloco">
        <h2>Pague só pelo que você quer saber</h2>
        <Precos />
        <p className="miudo">Nenhum relatório mostra a quilometragem do painel, batidas, estado mecânico, telefone ou endereço do dono.</p>
      </section>

      <section className="noite">
        <div className="largura dupla">
          <div>
            <h2>O relatório diz o que fazer, não só o que achou</h2>
            <p>Cada alerta vem com o próximo passo: descontar do preço, falar com o banco ou desistir da compra.</p>
            <Link className="botao" href="/exemplo">Ver um relatório completo</Link>
          </div>
          <div className="folha">
            <p className="miudo">Trecho de exemplo, com carro inventado</p>
            {alertas.map(([id, r]) => (
              <div key={id}><h3>{itens[id].nome}</h3><p>{r.resumo}</p><p className="fazer"><b>O que fazer:</b> {r.oQueFazer}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="largura bloco perguntas">
        <h2>Dúvidas comuns</h2>
        {perguntas.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}
      </section>
    </>
  )
}
