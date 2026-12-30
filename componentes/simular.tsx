'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { enviar } from '../lib/enviar'

export function Simular({ id }: { id: string }) {
  const rota = useRouter()
  const [estado, setEstado] = useState<'' | 'indo' | 'erro'>('')
  return (
    <>
      <button className="botao" disabled={estado === 'indo'} onClick={async () => {
        setEstado('indo')
        try {
          const r = await enviar<{ id: string }>(`/api/pedido/${id}/simular`)
          if (r.id === id) rota.refresh(); else rota.replace(`/pedido/${r.id}`)
        } catch { setEstado('erro') }
      }}>{estado === 'indo' ? 'Consultando as bases…' : 'Simular pagamento'}</button>
      {estado === 'erro' && <p className="recado" role="alert">O pedido não abriu. Volte ao início e consulte a placa de novo.</p>}
    </>
  )
}
