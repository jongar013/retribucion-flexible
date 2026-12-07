// Límites de exención del IRPF en territorio común (Ley 35/2006, art. 42, y RD 439/2007, arts. 45 y 46).
// No aplica a los territorios forales (País Vasco y Navarra), que tienen su propia normativa.
export const LIMITES = {
  comidaDia: 11,
  transporteAnual: 1500,
  seguroPersona: 500,
  topeSobreSalario: 0.3,
}

const cero = (n) => (Number.isFinite(n) && n > 0 ? n : 0)

export function calcular(e) {
  const salario = cero(e.salario)
  const tipo = cero(e.tipoMarginal) / 100
  const dias = cero(e.diasLaborables)

  const comida = { total: cero(e.comidaDia) * dias, exento: Math.min(cero(e.comidaDia), LIMITES.comidaDia) * dias }
  const transporteAnual = cero(e.transporteMes) * 12
  const transporte = { total: transporteAnual, exento: Math.min(transporteAnual, LIMITES.transporteAnual) }
  const guarderia = { total: cero(e.guarderiaAnual), exento: cero(e.guarderiaAnual) }
  const personas = Math.floor(cero(e.seguroPersonas))
  const seguro = {
    total: cero(e.seguroPrima) * personas,
    exento: Math.min(cero(e.seguroPrima), LIMITES.seguroPersona) * personas,
  }

  const partidas = { comida, transporte, guarderia, seguro }
  const totalEspecie = Object.values(partidas).reduce((s, p) => s + p.total, 0)
  const totalExento = Object.values(partidas).reduce((s, p) => s + p.exento, 0)
  const tope = salario * LIMITES.topeSobreSalario

  return {
    partidas,
    totalEspecie,
    totalExento,
    ahorroIrpf: totalExento * tipo,
    tope,
    superaTope: salario > 0 && totalEspecie > tope,
  }
}
