/* Vecinda · configuración centralizada de precios.
   Única fuente de verdad: ningún otro archivo debe contener cifras de precio.
   TODAS las tarifas son hipótesis orientativas (práctica académica / MVP), sin validar con presidentes reales. */

const VECINDA_CONFIG = Object.freeze({
  notaValidacion: "Tarifa orientativa, sujeta a validación.",

  // Suscripción por rangos según el tamaño de la finca. La paga la comunidad, nunca el vecino.
  suscripcion: Object.freeze({
    // Cuota fija mensual por rango de nº de viviendas. Cada rango sale más barato por vivienda que el anterior
    // (medido con el rango completo: cuotaMensual / hasta). El último tramo debe terminar en maxViviendas.
    tramos: Object.freeze([
      Object.freeze({ desde: 1,   hasta: 20,  cuotaMensual: 40 }),    // 2,00 €/vivienda
      Object.freeze({ desde: 21,  hasta: 40,  cuotaMensual: 60 }),    // 1,50
      Object.freeze({ desde: 41,  hasta: 60,  cuotaMensual: 80 }),    // 1,33
      Object.freeze({ desde: 61,  hasta: 80,  cuotaMensual: 100 }),   // 1,25
      Object.freeze({ desde: 81,  hasta: 120, cuotaMensual: 130 }),   // 1,08
      Object.freeze({ desde: 121, hasta: 200, cuotaMensual: 180 }),   // 0,90
      Object.freeze({ desde: 201, hasta: 500, cuotaMensual: 350 }),   // 0,70
    ]),
    mesesGratisAnual: 2,         // pago anual = (12 - 2) mensualidades ≈ 16,7 % de descuento
    rangoObjetivo: Object.freeze([20, 80]),
    minViviendas: 1,
    maxViviendas: 500,
  }),
});

function normalizarViviendas(n, cfg = VECINDA_CONFIG.suscripcion) {
  const v = Math.floor(Number(n));
  if (!Number.isFinite(v) || v < cfg.minViviendas) return cfg.minViviendas;
  return Math.min(v, cfg.maxViviendas);
}

/* Índice del tramo de precio al que pertenece un nº de viviendas. */
function indiceTramo(viviendas, cfg = VECINDA_CONFIG.suscripcion) {
  const n = normalizarViviendas(viviendas, cfg);
  const i = cfg.tramos.findIndex(t => n >= t.desde && n <= t.hasta);
  return i < 0 ? cfg.tramos.length - 1 : i;
}

function cuotaMensual(viviendas, cfg = VECINDA_CONFIG.suscripcion) {
  return cfg.tramos[indiceTramo(viviendas, cfg)].cuotaMensual;
}

/* Precio por vivienda con el rango completo (comparable entre rangos). */
function precioViviendaTramo(t) { return t.cuotaMensual / t.hasta; }

function cuotaAnual(viviendas, cfg = VECINDA_CONFIG.suscripcion) {
  return cuotaMensual(viviendas, cfg) * (12 - cfg.mesesGratisAnual);
}

/* Resumen listo para pintar. `ciclo`: "mensual" | "anual". */
function resumenPrecio(viviendas, ciclo = "mensual", cfg = VECINDA_CONFIG.suscripcion) {
  const n = normalizarViviendas(viviendas, cfg);
  const mensual = cuotaMensual(n, cfg), anual = cuotaAnual(n, cfg);
  const esAnual = ciclo === "anual";
  const equivMensual = esAnual ? anual / 12 : mensual;
  return {
    viviendas: n, ciclo: esAnual ? "anual" : "mensual",
    mensual, anual,
    ahorroAnual: mensual * 12 - anual,
    totalPeriodo: esAnual ? anual : mensual,    // lo que se cobra en cada pago
    equivMensual,                               // coste mensual equivalente para la comunidad
    porVivienda: equivMensual / n,              // € / vivienda / mes
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { VECINDA_CONFIG, normalizarViviendas, indiceTramo, precioViviendaTramo, cuotaMensual, cuotaAnual, resumenPrecio };
}
