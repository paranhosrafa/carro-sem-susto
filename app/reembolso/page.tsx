import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Devolução do dinheiro' }
export default function Pagina() {
  return (
    <div className="largura pagina texto">
      <h1>Devolução do dinheiro</h1>
      <p>Você tem 7 dias, contados da compra, para desistir e receber tudo de volta. Vale mesmo que o relatório já tenha aberto, e não precisa explicar o motivo.</p>
      <h2>Se a consulta falhar</h2>
      <p>Se não conseguirmos entregar o relatório, devolvemos o valor inteiro sem você pedir. Se só uma parte vier como “Não verificado”, você escolhe: fica com o relatório ou pede o dinheiro de volta.</p>
      <h2>Como pedir</h2>
      <p>Mande a placa e a data da compra pelo <Link href="/contato">contato</Link>. O dinheiro volta pelo mesmo Pix que pagou.</p>
    </div>
  )
}
