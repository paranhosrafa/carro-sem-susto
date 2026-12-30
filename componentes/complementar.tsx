'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { enviar, textoDoErro } from '../lib/enviar'
import { extras, extrasQueFaltam, itens, reais, type ExtraId, type ItemId } from '../lib/planos'

export function Complementar({ origem, tem }: { origem: string; tem: ItemId[] }) {
  const rota = useRouter()
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')
  const faltam = extrasQueFaltam(tem)
  if (!faltam.length) return null
  async function pedir(complemento: ExtraId) {
    setErro(''); setOcupado(true)
    try {
      const { id } = await enviar<{ id: string }>('/api/pedido', { origem, complemento })
      rota.push(`/pedido/${id}`)
    } catch (e) { setErro(textoDoErro(e)); setOcupado(false) }
  }
  return (
    <section className="complementar">
      <h2>Quer consultar o que faltou?</h2>
      {faltam.map((c) => (
        <div key={c}>
          <p><b>{extras[c].nome}</b>{extras[c].itens.map((i) => itens[i].explica).join('. ')}.</p>
          <button className="botao" type="button" disabled={ocupado} onClick={() => pedir(c)}>Adicionar por {reais(extras[c].depois)}</button>
        </div>
      ))}
      {erro && <p className="recado" role="alert">{erro}</p>}
    </section>
  )
}
