import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Termos de uso' }
export default function Pagina() {
  return (
    <div className="largura pagina texto">
      <h1>Termos de uso</h1>
      <p className="teste">Rascunho: precisa de revisão antes de o site abrir.</p>
      <h2>O serviço</h2>
      <p>Vendemos relatórios com informações de veículos a partir da placa. O preço e as consultas incluídas aparecem antes do pagamento. A compra é única, sem assinatura.</p>
      <h2>O que o relatório não é</h2>
      <p>Não é documento oficial, vistoria, laudo nem garantia sobre o carro. Ele mostra o que as bases informaram na hora da consulta.</p>
      <h2>Uso permitido</h2>
      <p>Use para avaliar a compra ou a venda de um veículo, ou para conferir o seu próprio. É proibido usar o site para localizar ou perseguir pessoas, fazer consultas em massa ou revender os relatórios.</p>
      <h2>Devolução</h2>
      <p>Valem as regras da página de <Link href="/reembolso">devolução do dinheiro</Link>. Nada aqui reduz os direitos do Código de Defesa do Consumidor.</p>
    </div>
  )
}
