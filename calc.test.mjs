import assert from 'node:assert/strict'
import { test } from 'node:test'
import { calcular } from './calc.js'

test('la comida solo exime hasta 11 € al día', () => {
  const r = calcular({ salario: 30000, tipoMarginal: 30, diasLaborables: 200, comidaDia: 13 })
  assert.equal(r.partidas.comida.total, 2600)
  assert.equal(r.partidas.comida.exento, 2200)
})

test('el transporte exime como máximo 1.500 € al año', () => {
  const r = calcular({ salario: 30000, tipoMarginal: 30, transporteMes: 150 })
  assert.equal(r.partidas.transporte.total, 1800)
  assert.equal(r.partidas.transporte.exento, 1500)
})

test('el seguro médico exime hasta 500 € por persona', () => {
  const r = calcular({ salario: 30000, tipoMarginal: 30, seguroPrima: 600, seguroPersonas: 3 })
  assert.equal(r.partidas.seguro.total, 1800)
  assert.equal(r.partidas.seguro.exento, 1500)
})

test('el ahorro es la parte exenta por el tipo marginal', () => {
  const r = calcular({ salario: 30000, tipoMarginal: 30, guarderiaAnual: 2000 })
  assert.equal(r.totalExento, 2000)
  assert.equal(r.ahorroIrpf, 600)
})

test('avisa si lo cobrado en especie supera el 30 % del sueldo', () => {
  const r = calcular({ salario: 10000, tipoMarginal: 19, guarderiaAnual: 4000 })
  assert.equal(r.tope, 3000)
  assert.equal(r.superaTope, true)
})

test('los valores vacíos o negativos cuentan como cero', () => {
  const r = calcular({ salario: -1, tipoMarginal: 'x', comidaDia: -5, diasLaborables: 200 })
  assert.equal(r.totalEspecie, 0)
  assert.equal(r.ahorroIrpf, 0)
  assert.equal(r.superaTope, false)
})
