import { basico, extras, itens, listaExtras, reais } from '../lib/planos'

const Cadeado = () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>

/** O que o básico libera, com o preço só no fim. Os itens aparecem trancados, sem valor inventado ou borrado. */
export function Basico() {
  return (
    <section className="basico">
      <h3>No relatório básico</h3>
      <ul>{[...basico.ficha, ...basico.itens.map((i) => itens[i].nome)].map((n) => <li key={n}><Cadeado />{n}</li>)}</ul>
      <p><span>Relatório básico</span><strong>{reais(basico.centavos)}</strong></p>
    </section>
  )
}

/** Tabela de preços das consultas à parte. */
export function Separados() {
  return (
    <section className="separados">
      <h3>Consultas separadas</h3>
      {listaExtras.map((x) => <div key={x}><span><b>{extras[x].nome}</b><small>{extras[x].explica}</small></span><strong>+ {reais(extras[x].junto)}</strong></div>)}
    </section>
  )
}
