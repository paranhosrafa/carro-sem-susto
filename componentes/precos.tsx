'use client'
import { Basico, Separados } from './ficha'

export function Precos() {
  return (
    <>
      <div className="lados"><Basico /><Separados /></div>
      <a className="botao" href="#chamada" onClick={() => document.getElementById('placa')?.focus({ preventScroll: true })}>Digitar a placa</a>
    </>
  )
}
