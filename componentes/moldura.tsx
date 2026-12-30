import Link from 'next/link'
import { empresa, FALTA } from '../lib/empresa'
import { emTeste } from '../lib/servidor'

/** Logo CS. Desenho gerado por ../logo/desenhar.py; a aba usa só o C (app/icon.svg), porque o CS inteiro borra em 16 px. */
export function Marca() {
  return (
    <svg viewBox="0 0 140.6 81.7" width="50" height="29" strokeWidth=".15" aria-hidden="true">
      <path fill="#fff" stroke="#fff" d="M66.76 9.27A40.85 40.85 0 1 0 76.66 60.50L84.90 45.49A25.65 25.65 0 0 1 79.00 38.58L69.21 56.41A32.35 32.35 0 1 1 62.58 16.88ZM134.85 0.00L101.15 0.00A25.65 25.65 0 0 0 76.94 34.12L86.12 17.40A17.15 17.15 0 0 1 101.15 8.50L134.85 8.50ZM96.50 25.65A4.65 4.65 0 0 0 101.15 30.30L114.85 30.30A25.65 25.65 0 0 1 114.85 81.60L76.45 81.60L81.11 73.10L114.85 73.10A17.15 17.15 0 0 0 114.85 38.80L101.15 38.80A13.15 13.15 0 0 1 90.25 32.90A8.5 8.5 0 0 1 96.50 25.65Z" />
      <path fill="var(--amarelo)" stroke="var(--amarelo)" d="M60.62 20.46A28.4 28.4 0 1 0 65.75 54.51L76.94 34.12A25.65 25.65 0 0 1 78.66 13.31L58.30 50.42A19.9 19.9 0 1 1 56.31 28.31ZM134.85 12.50L101.15 12.50A13.15 13.15 0 0 0 90.25 32.90A8.5 8.5 0 0 1 96.50 25.65A4.65 4.65 0 0 1 101.15 21.00L134.85 21.00ZM84.31 28.90A17.15 17.15 0 0 0 101.15 42.80L114.85 42.80A13.15 13.15 0 0 1 114.85 69.10L83.30 69.10L87.97 60.60L114.85 60.60A4.65 4.65 0 0 0 114.85 51.30L101.15 51.30A25.65 25.65 0 0 1 79.00 38.58Z" />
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
