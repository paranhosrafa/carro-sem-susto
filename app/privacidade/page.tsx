import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Privacidade' }
export default function Pagina() {
  return (
    <div className="largura pagina texto">
      <h1>Privacidade</h1>
      <p className="teste">Rascunho: precisa de revisão antes de o site abrir.</p>
      <h2>De quem compra</h2>
      <p>Usamos a placa digitada, os dados do pagamento e o endereço de internet do aparelho para entregar o relatório, evitar abuso e cumprir a lei. Não pedimos cadastro e não vendemos seus dados.</p>
      <h2>Do dono do carro consultado</h2>
      <p>Nos relatórios com a consulta “Dono do carro”, mostramos só o primeiro nome, as iniciais do sobrenome e parte do CPF, para o comprador conferir se quem vende é o dono. O nome completo, o CPF inteiro, o telefone e o endereço são apagados antes de o relatório ser montado. Se o carro for seu e você não quiser que isso apareça, peça pelo <Link href="/contato">contato</Link>.</p>
      <h2>Medição e anúncios</h2>
      <p>Hoje o site não usa cookies de anúncio nem de medição. Se isso mudar, vamos avisar e pedir sua escolha antes.</p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir acesso, correção ou exclusão pelo <Link href="/contato">contato</Link>, como prevê a Lei Geral de Proteção de Dados.</p>
    </div>
  )
}
