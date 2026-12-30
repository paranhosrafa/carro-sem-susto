import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'De onde vêm os dados' }
export default function Pagina() {
  return (
    <div className="largura pagina texto">
      <h1>De onde vêm os dados</h1>
      <p>Compramos as consultas de empresas de dados veiculares. Não somos órgão público e não acessamos sistemas do governo. Antes de o site abrir, esta página vai trazer o nome de cada fornecedor.</p>
      <h2>O que pode faltar</h2>
      <ul>
        <li>O valor de um débito pode não aparecer se o órgão do estado não informar.</li>
        <li>Leilões dependem do que os leiloeiros repassam. Um carro pode ter passado por leilão e não constar.</li>
        <li>Quando uma base não responde, escrevemos “Não verificado”.</li>
      </ul>
      <h2 id="gratis">O que você consegue de graça</h2>
      <ul>
        <li><a href="https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/sinesp-1/sinesp-cidadao" rel="noopener">Sinesp Cidadão</a>, do Ministério da Justiça: situação de roubo e furto.</li>
        <li>Site do Detran e da Secretaria da Fazenda do estado do carro: IPVA, multas e licenciamento.</li>
        <li><a href="https://portalservicos.senatran.serpro.gov.br/" rel="noopener">Portal de Serviços da Senatran</a>: restrições do veículo, com login gov.br, Renavam e CPF do dono.</li>
      </ul>
    </div>
  )
}
