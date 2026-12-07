import { calcular } from './calc.js'

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const form = document.getElementById('formulario')
const NOMBRES = { comida: 'Comida', transporte: 'Transporte', guarderia: 'Guardería', seguro: 'Seguro médico' }

function leer() {
  const datos = {}
  for (const campo of form.elements) {
    if (campo.name) datos[campo.name] = parseFloat(campo.value)
  }
  return datos
}

function pintar() {
  const r = calcular(leer())
  document.getElementById('ahorro').textContent = euros.format(r.ahorroIrpf)

  document.getElementById('resumen').textContent = r.totalEspecie > 0
    ? `Cobras ${euros.format(r.totalEspecie)} al año de esta forma. De eso, ${euros.format(r.totalExento)} queda libre de IRPF.`
    : 'Rellena al menos una partida para ver el cálculo.'

  const filas = document.getElementById('filas')
  filas.replaceChildren(...Object.entries(r.partidas).map(([clave, p]) => {
    const tr = document.createElement('tr')
    for (const texto of [NOMBRES[clave], euros.format(p.total), euros.format(p.exento)]) {
      const td = document.createElement('td')
      td.textContent = texto
      tr.append(td)
    }
    return tr
  }))

  const aviso = document.getElementById('aviso')
  aviso.hidden = !r.superaTope
  aviso.textContent = r.superaTope
    ? `Te pasas del tope: con tu sueldo puedes cobrar así como mucho ${euros.format(r.tope)} al año. Baja alguna partida.`
    : ''
}

form.addEventListener('input', pintar)
pintar()
