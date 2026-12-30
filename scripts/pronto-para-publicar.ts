import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { empresa } from '../lib/empresa.ts'
import { emTeste } from '../lib/servidor.ts'

const falta: string[] = []
for (const [k, v] of Object.entries(empresa)) if (v === null) falta.push(`lib/empresa.ts: preencher ${k}`)
if (emTeste) falta.push('lib/servidor.ts: ligar o fornecedor real, o Pix e o banco de dados')

// Expressões que deixam o site com cara de serviço oficial ou prometem o que não dá para garantir.
const proibido = /site oficial do|detran online|100% (seguro|garantido)|garantimos que o carro|últimas vagas|só hoje|nome do dono do carro/i
const ver = (d: string) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name)
    if (e.isDirectory()) ver(p)
    else if (/\.tsx$/.test(p) && proibido.test(readFileSync(p, 'utf8'))) falta.push(`${p}: frase proibida`)
  }
}
ver('app'); ver('componentes')
console.log(falta.length ? `NÃO publicar ainda:\n- ${falta.join('\n- ')}` : 'Pronto para publicar.')
process.exit(falta.length ? 1 : 0)
