import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demonstracao } from '../lib/demonstracao.ts'
import { limparPlaca, placaValida } from '../lib/placa.ts'
import { basico, extras, listaExtras, montar, saoExtras, todosItens } from '../lib/planos.ts'
import { donoParcial, semDadosPessoais, soFinal } from '../lib/privacidade.ts'
import { kmEsperada } from '../lib/quilometragem.ts'
import { acharPedido, criarComplemento, criarPedido, entregar, passouDoLimite } from '../lib/servidor.ts'

test('placa antiga e Mercosul passam; lixo não', () => {
  assert.equal(limparPlaca(' abc-1d23 '), 'ABC1D23')
  for (const p of ['ABC1234', 'ABC1D23']) assert.ok(placaValida(p))
  for (const p of ['', 'ABC123', '1234ABC', 'ABCD123']) assert.ok(!placaValida(p))
})

test('nome, CPF, contrato e chassi do fornecedor não sobram', () => {
  const sujo = {
    nomefinanciado: 'JOAO DA SILVA', documentoproprietarioatual: '12345678901', chassi: '9BWZZZ377VT004251', renavam: '00987495364',
    gravames: [{ nomeFinanciado: 'JOAO DA SILVA', numeroContrato: 'C-1', status: 'ATIVO', observacao: 'CPF 123.456.789-01 e CNPJ 12.345.678/0001-90' }],
    proprietario: { nome: 'JOAO DA SILVA', telefones: ['62999990000'] },
    debitos: { ipva: 100 },
  }
  const limpo = JSON.stringify(semDadosPessoais(sujo))
  assert.doesNotMatch(limpo, /JOAO|123456789|123\.456|12\.345|9BWZZZ|62999|C-1|00987/)
  assert.match(limpo, /ATIVO/)
  assert.match(limpo, /"ipva":100/)
})

test('base fora do ar aparece como não verificado, nunca como nada consta', async () => {
  const r = await demonstracao.relatorio('TST0003', todosItens)
  assert.equal(r?.resultados.leilao?.situacao, 'nao_verificado')
})

test('preço é a soma do que foi escolhido; nada repetido ou inventado passa', () => {
  assert.equal(montar([]).centavos, 1290)
  assert.equal(montar(['dono']).centavos, 2180)
  assert.equal(montar(['dividas']).centavos, 2280)
  assert.equal(montar(['leilao']).centavos, 2580)
  assert.equal(montar(listaExtras).centavos, 4460)
  assert.deepEqual([...montar(listaExtras).itens].sort(), [...todosItens].sort())
  for (const e of Object.values(extras)) assert.ok(e.junto < e.depois)
  for (const v of [undefined, 'dono', ['x'], ['toString'], ['dono', 'dono'], [1]]) assert.ok(!saoExtras(v))
})

test('cada combinação entrega exatamente o que promete', async () => {
  for (const p of [montar([]), ...listaExtras.map((e) => montar([e])), montar(listaExtras)]) {
    const r = await demonstracao.relatorio('TST0002', p.itens)
    assert.deepEqual(Object.keys(r!.resultados), p.itens)
  }
})

test('placa que não é de exemplo não recebe dado inventado', async () => {
  assert.equal(await demonstracao.previa('ABC1D23'), null)
})

test('limite de 10 prévias por hora', () => {
  for (let i = 0; i < 10; i++) assert.ok(!passouDoLimite('x', 1000))
  assert.ok(passouDoLimite('x', 1000))
  assert.ok(!passouDoLimite('x', 1000 + 3_600_001))
})

test('prévia grátis não entrega o que é pago', async () => {
  const p = await demonstracao.previa('TST0002')
  assert.deepEqual(Object.keys(p!).sort(), ['anoFabricacao', 'anoModelo', 'demonstracao', 'fabricante', 'modelo', 'placa'])
})

test('chassi sai só com o final', () => {
  assert.equal(soFinal('9BWZZZ377VT004251'), '4251')
  assert.equal(soFinal('12'), null)
  assert.equal(soFinal(null), null)
})

test('quilometragem esperada pela idade', () => {
  const hoje = new Date('2026-12-30T12:00:00')
  assert.deepEqual(kmEsperada(2016, 'passeio', hoje), [100_000, 130_000])
  assert.deepEqual(kmEsperada(2021, 'carga', hoje), [60_000, 70_000])
  assert.deepEqual(kmEsperada(2026, 'passeio', hoje), [10_000, 13_000])
  assert.equal(kmEsperada(2020, 'moto', hoje), null)
})

test('complemento só entra em relatório pago, soma ao que existe e não cobra repetido', async () => {
  const p = criarPedido('TST0002', [])
  assert.equal(criarComplemento(p.id, 'dividas'), null)
  await entregar(p)
  const c = criarComplemento(p.id, 'dividas')!
  assert.equal(c.centavos, 1590)
  assert.equal(acharPedido(p.id)!.consulta!.resultados.debitos, undefined)
  assert.equal(await entregar(c), p.id)
  assert.deepEqual(Object.keys(acharPedido(p.id)!.consulta!.resultados).sort(), ['debitos', 'financiamento', 'judicial', 'recall', 'roubo'])
  assert.equal(criarComplemento(p.id, 'dividas'), null)
  assert.ok(criarComplemento(p.id, 'leilao'))
})

test('dono sai só em parte, nunca nome completo nem CPF inteiro', async () => {
  assert.deepEqual(donoParcial('JOAO DA SILVA COSTA', '123.456.789-01'), { nome: 'JOAO S. C.', documento: '***.456.789-**' })
  assert.deepEqual(donoParcial('JOAO SILVA 12345678901', '12345678901'), { nome: 'JOAO S.', documento: '***.456.789-**' })
  assert.deepEqual(donoParcial('Loja X Ltda', '12345678000190'), { nome: 'Loja X Ltda', documento: '12.345.678/0001-90' })
  assert.equal(donoParcial('Maria', '***456***')!.documento, null)
  assert.equal(donoParcial(null, '12345678901'), null)
  const r = await demonstracao.relatorio('TST0002', basico.itens)
  assert.equal(r!.resultados.dono, undefined)
})
