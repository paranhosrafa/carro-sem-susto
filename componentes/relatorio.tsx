import type { ReactNode, Ref } from 'react'
import type { Consulta, Previa, Situacao } from '../lib/fornecedor'
import { basico, extras, itens, listaExtras, reais, todosItens, type ExtraId, type ItemId } from '../lib/planos'
import { kmEsperada } from '../lib/quilometragem'

const rotulo: Record<Situacao, string> = { informado: 'Informado', nada_consta: 'Nada consta', consta: 'Atenção', nao_verificado: 'Não verificado' }
const sinal: Record<Situacao, string> = { informado: 'M12 11v6.5M12 6.6v.1', nada_consta: 'M5 12.5l4.5 4.5L19 7.5', consta: 'M12 6v7.5M12 17.6v.1', nao_verificado: 'M7 12h10' }
const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`

const mil = (v: number) => v.toLocaleString('pt-BR')

/** As seções, na mesma ordem no relatório trancado e no pago. */
const secoes: { extra?: ExtraId; nome: string; itens: ItemId[] }[] = [
  { nome: 'Roubo e recall', itens: basico.itens },
  ...listaExtras.map((extra) => ({ extra, nome: extras[extra].nome, itens: extras[extra].itens })),
]

const Cadeado = () => <svg className="cadeado" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
/** Tarja igual para todos: não imita um valor nem dá pista do resultado. */
const Tarja = () => <span className="tarja"><Cadeado /><span className="so-leitor">Trancado</span></span>

const Topo = ({ p, alvo }: { p: Previa; alvo?: Ref<HTMLHeadingElement> }) => (
  <>
    {p.demonstracao && <p className="teste">Carro inventado, só para mostrar como fica.</p>}
    <header><span className="placa pequena">{p.placa}</span><h2 ref={alvo} tabIndex={alvo ? -1 : undefined}>{p.modelo}</h2></header>
  </>
)

/** Sem `f`, só o que é grátis aparece preenchido. */
function Ficha({ p, f, km, children }: { p: Previa; f?: Consulta['ficha']; km?: [number, number] | null; children?: ReactNode }) {
  const linhas: [string, ReactNode][] = [
    ['Fabricante', p.fabricante], ['Modelo', p.modelo], ['Ano de fabricação', p.anoFabricacao], ['Ano do modelo', p.anoModelo],
    ['Cor', f?.cor], ['Cidade', f?.cidade], ['Combustível', f?.combustivel], ['Valor FIPE', f && (f.fipe ?? 'Não encontrado')],
    ['Final do chassi', f && (f.finalChassi ?? 'Não informado')], ['Final do motor', f && (f.finalMotor ?? 'Não informado')],
    ['Quilometragem esperada', f && (km ? `${mil(km[0])} a ${mil(km[1])} km` : 'Sem estimativa')],
  ]
  return (
    <section className="secao">
      <h2>Ficha do carro</h2>
      <dl>{linhas.map(([nome, valor]) => <div key={nome}><dt>{nome}</dt><dd>{valor ?? <Tarja />}</dd></div>)}</dl>
      {children}
    </section>
  )
}

/** O relatório como ele vai ficar, com o que é pago trancado. Nada pago vem do servidor aqui. */
export function RelatorioTrancado({ previa: p, escolhidos, mudar, alvo }: {
  previa: Previa; escolhidos: ExtraId[]; mudar: (e: ExtraId[]) => void; alvo: Ref<HTMLHeadingElement>
}) {
  return (
    <article className="relatorio">
      <Topo p={p} alvo={alvo} />
      <p className="veredito trancado"><Cadeado />O resumo do que está certo e do que precisa de atenção aparece aqui</p>
      <Ficha p={p} />
      {secoes.map(({ extra, nome, itens: lista }) => {
        const sim = !!extra && escolhidos.includes(extra)
        return (
          <section key={nome} className="secao">
            <h2>{nome}</h2>
            <ul className="itens">
              {lista.map((id) => (
                <li key={id}><Cadeado /><div>{lista.length > 1 && <h3>{itens[id].nome}</h3>}<p>{itens[id].explica}</p><Tarja /></div></li>
              ))}
            </ul>
            {extra
              ? <label className="libera"><input type="checkbox" checked={sim} onChange={() => mudar(sim ? escolhidos.filter((e) => e !== extra) : [...escolhidos, extra])} /><span>Incluir {nome.toLowerCase()}</span><strong>+ {reais(extras[extra].junto)}</strong></label>
              : <p className="libera"><span>Relatório básico: a ficha completa, roubo e recall</span><strong>{reais(basico.centavos)}</strong></p>}
          </section>
        )
      })}
    </article>
  )
}

export function Relatorio({ consulta }: { consulta: Consulta }) {
  const { previa: p, ficha: f, resultados } = consulta
  const km = kmEsperada(p.anoFabricacao, f.uso, new Date(consulta.feitaEm))
  const fora = todosItens.filter((i) => !resultados[i])
  const com = (s: Situacao) => todosItens.filter((i) => resultados[i]?.situacao === s)
  const nomes = (l: ItemId[]) => l.map((i) => itens[i].nome).join(', ')
  const alertas = com('consta'), semResposta = com('nao_verificado')
  const veredito = alertas.length
    ? `${plural(alertas.length, 'ponto precisa', 'pontos precisam')} de atenção antes da compra`
    : semResposta.length ? 'Nenhum alerta, mas faltou verificar uma parte' : 'Nenhum alerta nas bases consultadas'
  return (
    <article className="relatorio">
      <Topo p={p} />
      <div className="veredito"><p>{veredito}</p>{alertas.length > 0 && <small>{nomes(alertas)}</small>}</div>
      {semResposta.length > 0 && <p><b>Não verificado, porque a base não respondeu:</b> {nomes(semResposta)}.</p>}
      {fora.length > 0 && <p className="fora"><b>Este relatório não consultou:</b> {nomes(fora)}.</p>}
      <Ficha p={p} f={f} km={km}>
        <p>Compare o final do chassi e do motor com o que está gravado no carro. Se for diferente, não feche negócio.</p>
        {km && <p>A quilometragem esperada é uma estimativa pela idade do carro, não a leitura do painel. Muito abaixo disso, peça as revisões carimbadas.</p>}
      </Ficha>
      {secoes.map(({ nome, itens: todos }) => {
        const lista = todos.filter((i) => resultados[i])
        return lista.length > 0 && (
          <section key={nome} className="secao">
            <h2>{nome}</h2>
            <ul className="itens">
              {lista.map((id) => {
                const r = resultados[id]!
                return (
                  <li key={id} className={r.situacao}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={sinal[r.situacao]} /></svg>
                    <div>
                      {todos.length > 1 && <h3>{itens[id].nome}</h3>}<span className="situacao">{rotulo[r.situacao]}</span>
                      <p>{r.resumo}</p>
                      {r.detalhes && <ul className="detalhes">{r.detalhes.map((d) => <li key={d}>{d}</li>)}</ul>}
                      {r.oQueFazer && <p className="fazer"><b>O que fazer:</b> {r.oQueFazer}</p>}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
      <p className="miudo">
        Consulta feita em {new Date(consulta.feitaEm).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' })}.
        O relatório mostra o que as bases informaram nessa hora. Ele não garante o estado do carro e não substitui vistoria cautelar.
      </p>
    </article>
  )
}
