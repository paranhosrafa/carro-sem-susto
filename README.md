# Carro Sem Susto

Site para consultar o histórico de um carro usado pela placa.

## Ver no seu computador

Precisa do [Node.js](https://nodejs.org) 22.18 ou mais novo.

1. `npm install`
2. `npm run dev`
3. Abra http://localhost:3417

## Placas para testar

O site está em teste e só responde a três carros inventados:

- `TST0001`: carro limpo
- `TST0002`: carro com problemas
- `TST0003`: parte das bases fora do ar

O pagamento é simulado e nada é cobrado.

## O que falta para publicar

Fornecedor dos dados, Pix, banco de dados, envio por e-mail e dados da empresa. `npm run pronto` lista o que falta; ele reprova de propósito enquanto isso não estiver feito.

## Onde mexer

- `lib/planos.ts`: preços e o que vem em cada consulta
- `componentes/relatorio.tsx`: relatório trancado e relatório pago
- `app/estilo.css`: visual
- `npm test`: testes das regras

As fotos originais do carro não estão aqui, só as versões leves em `public/`. Por isso `scripts/fotos.mjs` não roda neste repositório sozinho.
