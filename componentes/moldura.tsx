import Link from 'next/link'
import { empresa, FALTA } from '../lib/empresa'
import { emTeste } from '../lib/servidor'

export function Marca() {
  return (
    <svg viewBox="0 0 44 32" width="36" height="26" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="40" height="28" rx="6" stroke="#fff" strokeWidth="3" />
      <path d="M14 16.5l5.5 5.5L30.5 11" stroke="var(--amarelo)" strokeWidth="4" />
    </svg>
  )
}

export function Topo() {
  return (
    <header className="topo">
      <p className="aviso">
        Site privado, sem ligação com Detran ou governo. <Link href="/fontes#gratis">Dados grátis oficiais</Link>
      </p>
      {emTeste && <p className="teste">Em teste: carros inventados, nada é cobrado.</p>}
      <div className="barra">
        <Link href="/" className="logo"><Marca /><span>{empresa.marca}</span></Link>
        <nav aria-label="Principal"><Link href="/#relatorios">Preços</Link><Link href="/exemplo">Exemplo</Link></nav>
      </div>
    </header>
  )
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="largura">
        <nav aria-label="Rodapé">
          <Link href="/fontes">De onde vêm os dados</Link><Link href="/reembolso">Devolução do dinheiro</Link>
          <Link href="/termos">Termos de uso</Link><Link href="/privacidade">Privacidade</Link><Link href="/contato">Contato</Link>
        </nav>
        <p>
          {empresa.marca} é uma empresa privada. Não emitimos documentos, não recebemos IPVA nem multas e não representamos nenhum órgão público.
        </p>
        <p>
          Empresa: {empresa.razaoSocial ?? FALTA}<br />CNPJ: {empresa.cnpj ?? FALTA}<br />
          Endereço: {empresa.endereco ?? FALTA}<br />E-mail: {empresa.email ?? FALTA}
        </p>
      </div>
    </footer>
  )
}
