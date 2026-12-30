export async function enviar<T>(url: string, corpo: unknown = {}): Promise<T> {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d.mensagem ?? 'Não deu certo agora. Tente de novo em alguns minutos.')
  return d
}
export const textoDoErro = (e: unknown) =>
  e instanceof TypeError ? 'Sem conexão. Confira a internet e tente de novo.' : (e as Error).message
