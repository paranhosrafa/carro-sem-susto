import type { Metadata } from 'next'
import { empresa, FALTA } from '../../lib/empresa'
export const metadata: Metadata = { title: 'Contato' }
export default function Pagina() {
  return (
    <div className="largura pagina texto">
      <h1>Contato</h1>
      <p>Para dúvidas, devolução ou pedidos sobre seus dados:</p>
      <div className="resumo">
        <p><span>E-mail</span><b>{empresa.email ?? FALTA}</b></p><p><span>Telefone</span><b>{empresa.telefone ?? FALTA}</b></p>
        <p><span>Empresa</span><b>{empresa.razaoSocial ?? FALTA}</b></p><p><span>CNPJ</span><b>{empresa.cnpj ?? FALTA}</b></p>
        <p><span>Endereço</span><b>{empresa.endereco ?? FALTA}</b></p>
      </div>
    </div>
  )
}
