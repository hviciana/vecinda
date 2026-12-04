# Vecinda · Modelo de ingresos (documentación interna)

> Todas las cifras son **hipótesis orientativas** para una práctica académica / MVP. Ninguna está validada con presidentes reales.
> Fuente de verdad en código: [pricing.js](pricing.js). Tests: `node pricing.test.js`.

## Regla fundamental
- **Paga la comunidad como entidad** (aprobado por presidente y vecinos). Se publica en *Cuentas*, visible para todos.
- **El vecino es 100 % gratuito.** Nunca ve un muro de pago ni se le pide tarjeta.

## Modelo 1 · Suscripción escalonada (SaaS B2C)
| Viviendas | Mensual | Anual (2 meses gratis) | €/vivienda (mensual) |
|---|---|---|---|
| 20 | 40 € | 400 € | 2,00 € |
| 21-40 | 60 € | 600 € | 1,50 € |
| 41-60 | 80 € | 800 € | 1,33 € |
| 61-80 | 100 € | 1.000 € | 1,25 € |
| 81-120 | 130 € | 1.300 € | 1,08 € |
| 121-200 | 180 € | 1.800 € | 0,90 € |
| 200+ | 350 € | 3.500 € | 0,70 € |

Anual = 10 × mensual (≈ 16,7 % de descuento).
Rango objetivo: 20–80 viviendas.

## Modelo 2 · Freemium + servicios a la carta
- **Plan Base (gratis):** comunicación, tablón de avisos, reporte básico de incidencias.
- **Add-ons** (los contrata el presidente, cargo a la comunidad):
  - Pack Junta General Online: 45 € (pago único).
  - Reclamación de morosos: 25 € por expediente.
  - Puesta en marcha asistida: 60 € (pago único).

## Modelo 3 · Marketplace de gremios (B2B2C)
- **Gratis para la comunidad.** Lo financian los proveedores homologados.
- Flujo: incidencia → presidente pulsa *Solicitar 3 presupuestos homologados*.
- Monetización: *pay-per-lead* o **comisión del 5 %-8 %** sobre obra cerrada.

## Qué no está simulado en el prototipo
- No hay cobros reales ni servidor: contratar solo añade un cargo en *Cuentas*.
- Presupuestos: solo registra la solicitud; no hay proveedores ni respuestas.
- Por verificar: validez legal de la votación online y de las actas según la LPH; texto RGPD.