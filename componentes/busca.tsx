'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Carro } from './carro'
import { RelatorioTrancado } from './relatorio'
import { enviar, textoDoErro } from '../lib/enviar'
import type { Previa } from '../lib/fornecedor'
import { limparPlaca, placaValida } from '../lib/placa'
import { extras, extrasQueFaltam, montar, reais, type ExtraId } from '../lib/planos'

export function Busca({ emTeste }: { emTeste: boolean }) {
  const rota = useRouter()
  const [placa, setPlaca] = useState('')
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [previa, setPrevia] = useState<Previa | null>(null)
  const [escolhidos, setEscolhidos] = useState<ExtraId[]>([])
  const total = montar(escolhidos)
  const falta = extrasQueFaltam(total.itens)
  const campo = useRef<HTMLInputElement>(null)
  const alvo = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!previa) return
    alvo.current?.focus({ preventScroll: true })
    alvo.current?.scrollIntoView({ block: 'start' })
  }, [previa])

  async function ver(valor: string) {
    if (!placaValida(valor)) {
      setErro('Confira a placa: são 7 letras e números, como ABC1D23.')
      campo.current?.focus()
      return
    }
    setErro(''); setOcupado(true); setPrevia(null); setEscolhidos([])
    try {
      setPrevia(await enviar<Previa>('/api/previa', { placa: valor }))
    } catch (e) { setErro(textoDoErro(e)) } finally { setOcupado(false) }
  }
  async function pedir() {
    if (!previa) return
    setErro(''); setOcupado(true)
    try {
      const { id } = await enviar<{ id: string }>('/api/pedido', { placa: previa.placa, extras: escolhidos })
      rota.push(`/pedido/${id}`)
    } catch (e) { setErro(textoDoErro(e)); setOcupado(false) }
  }

  return (
    <>
      <section className="heroi" aria-labelledby="chamada">
        <h1 id="chamada">Saiba o passado do carro antes de pagar por ele</h1>
        <form data-aceso={placaValida(placa) || undefined} onSubmit={(e) => { e.preventDefault(); ver(placa) }} noValidate>
          <label htmlFor="placa">Digite a placa e veja o carro de graça</label>
          <div className="palco">
            <Carro />
            <input ref={campo} id="placa" name="placa" className="placa" value={placa} placeholder="ABC1D23" maxLength={8}
              autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} enterKeyHint="search"
              aria-invalid={!!erro && !previa} aria-describedby="recado"
              onChange={(e) => { setPlaca(limparPlaca(e.target.value)); setErro('') }} />
            <svg className="lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
          </div>
          <button className="botao" disabled={ocupado}>{ocupado && !previa ? 'Procurando o carro…' : 'Ver o carro grátis'}</button>
        </form>
        <p id="recado" className="recado" role="status">{!previa && erro}</p>
        <p className="gratis">Fabricante, modelo e ano aparecem na hora, sem cadastro.</p>
        {emTeste && (
          <p className="exemplos"><span>Para testar:</span>
            {[['TST0001', 'limpo'], ['TST0002', 'com problemas'], ['TST0003', 'base fora do ar']].map(([p, d]) => (
              <button key={p} type="button" onClick={() => { setPlaca(p); ver(p) }}>{p} <small>{d}</small></button>
            ))}
          </p>
        )}
      </section>

      <div className="largura">
        {previa && (
          <section className="previa" aria-label="Resultado da placa">
            <RelatorioTrancado previa={previa} escolhidos={escolhidos} mudar={setEscolhidos} alvo={alvo} />
            <div className="fecho">
              {falta.length > 0 && <p className="nao">Sem marcar, o relatório não consulta: {falta.map((x) => extras[x].nome.toLowerCase()).join(', ')}.</p>}
              <button className="botao" type="button" onClick={pedir} disabled={ocupado}>
                {ocupado ? 'Abrindo o pedido…' : `Destrancar por ${reais(total.centavos)}`}
              </button>
              <p className="miudo">Pagamento único por Pix, sem assinatura. Se a consulta falhar, devolvemos o dinheiro.</p>
              {erro && <p className="recado" role="alert">{erro}</p>}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
