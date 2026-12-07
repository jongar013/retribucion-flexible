# Calculadora de retribución flexible

Estima cuánto IRPF se ahorra una persona al cobrar parte del sueldo en comida, transporte público, guardería o seguro médico.

**Pruébala:** https://jongar013.github.io/retribucion-flexible/

## Qué hace

- Separa, partida a partida, lo que queda libre de IRPF y lo que no.
- Calcula el ahorro anual con el tipo marginal de IRPF que elijas.
- Avisa si lo cobrado de esta forma pasa del 30 % del sueldo.

## Límites que aplica

| Partida | Exento de IRPF |
|---|---|
| Comida | Hasta 11 € por día de trabajo |
| Transporte público | Hasta 1.500 € al año |
| Seguro médico | Hasta 500 € por persona asegurada |
| Escuela infantil (0 a 3 años) | Sin límite propio |
| Total cobrado en especie | Máximo 30 % del sueldo |

Fuente: Ley 35/2006 del IRPF (art. 42) y Real Decreto 439/2007 (arts. 45 y 46). Vale para el territorio común; el País Vasco y Navarra tienen su propia normativa. Lo exento de IRPF sí cotiza a la Seguridad Social. Es una estimación, no asesoramiento fiscal.

## Cómo está hecha

HTML, CSS y JavaScript sin librerías. La lógica de cálculo está separada de la pantalla (`calc.js`) y tiene pruebas automáticas:

```bash
npm test
```

Para verla en local hace falta un servidor (por ejemplo `python -m http.server`), porque usa módulos de JavaScript.
