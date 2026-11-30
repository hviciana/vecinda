// Ejecutar con: node pricing.test.js
const assert = require("node:assert/strict");
const { VECINDA_CONFIG, normalizarViviendas, indiceTramo, precioViviendaTramo, cuotaMensual, cuotaAnual, resumenPrecio } = require("./pricing.js");

// Cuota fija por rango, con salto en los bordes
assert.equal(cuotaMensual(1), 40);
assert.equal(cuotaMensual(20), 40);
assert.equal(cuotaMensual(21), 60);
assert.equal(cuotaMensual(40), 60);
assert.equal(cuotaMensual(50), 80);
assert.equal(cuotaMensual(80), 100);
assert.equal(cuotaMensual(81), 130);
assert.equal(cuotaMensual(121), 180);
assert.equal(cuotaMensual(500), 350);
assert.equal(indiceTramo(35), 1);

// Los tramos cubren 1..maxViviendas sin huecos ni solapes
const tr = VECINDA_CONFIG.suscripcion.tramos;
assert.equal(tr[0].desde, 1);
assert.equal(tr[tr.length - 1].hasta, VECINDA_CONFIG.suscripcion.maxViviendas);
tr.slice(1).forEach((x, i) => assert.equal(x.desde, tr[i].hasta + 1));
// Cada rango es más barato por vivienda que el anterior, y más caro en total
tr.slice(1).forEach((x, i) => {
  assert.ok(precioViviendaTramo(x) < precioViviendaTramo(tr[i]));
  assert.ok(x.cuotaMensual > tr[i].cuotaMensual);
});

// Pago anual = 10 mensualidades (2 gratis)
assert.equal(cuotaAnual(20), 400);
assert.equal(cuotaAnual(50), 800);
assert.equal(cuotaAnual(80), 1000);
assert.equal(resumenPrecio(50, "anual").ahorroAnual, 160);

// Desglose por vivienda
assert.equal(resumenPrecio(20).porVivienda, 2);
assert.equal(resumenPrecio(40).porVivienda, 1.5);
assert.equal(resumenPrecio(80).porVivienda, 1.25);
assert.ok(Math.abs(resumenPrecio(50, "anual").porVivienda - 800 / 12 / 50) < 1e-9);
assert.equal(resumenPrecio(50, "anual").totalPeriodo, 800);
assert.equal(resumenPrecio(50, "mensual").totalPeriodo, 80);

// Entradas raras: vacío, negativo, decimal, texto, enorme
assert.equal(normalizarViviendas(""), 1);
assert.equal(normalizarViviendas(-5), 1);
assert.equal(normalizarViviendas(0), 1);
assert.equal(normalizarViviendas("abc"), 1);
assert.equal(normalizarViviendas(undefined), 1);
assert.equal(normalizarViviendas(20.9), 20);
assert.equal(normalizarViviendas(99999), VECINDA_CONFIG.suscripcion.maxViviendas);
assert.equal(cuotaMensual("50"), 80);

// El catálogo tiene lo acordado
const precios = Object.fromEntries(VECINDA_CONFIG.servicios.map(s => [s.id, s.precio]));
assert.deepEqual(precios, { junta: 45, morosos: 25, onboarding: 60 });
assert.equal(VECINDA_CONFIG.marketplace.costeParaComunidad, 0);
assert.equal(VECINDA_CONFIG.marketplace.presupuestosPorSolicitud, 3);

console.log("pricing.js: todos los tests OK");
