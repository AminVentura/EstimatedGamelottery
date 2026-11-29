// Tests del bloque «Último sorteo oficial de cada juego» de la portada.
// Ejecutar desde la raíz:  node --test tests/web/ultimos-sorteos.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { bloqueUltimosSorteos } from '../../scripts/lib/ultimos-sorteos.mjs';

test('una fila por juego con datos, con su fecha, sus números y el enlace a su análisis', () => {
  const html = bloqueUltimosSorteos({
    powerball: { fecha: '2026-11-26', numeros: '01 02 03 04 05 · PB 06' },
    win4: { fecha: '2026-11-28', numeros: 'Mediodía 1234 · Noche 5678' },
  }, '2026-11-29');
  assert.equal((html.match(/<tr class="border-t/g) || []).length, 2);
  assert.match(html, /href="\/analisis\/powerball\.html">Powerball<\/a>/);
  assert.match(html, /2026-11-26<\/td><td[^>]*>01 02 03 04 05 · PB 06</);
  assert.match(html, /href="\/analisis\/win-4\.html">Win 4/);
  assert.match(html, /NY Open Data el 2026-11-29/);
  assert.doesNotMatch(html, /Mega Millions<\/a>/);
});

test('sin datos de ningún juego no publica una tabla vacía', () => {
  assert.equal(bloqueUltimosSorteos({}, '2026-11-29'), '');
  assert.equal(bloqueUltimosSorteos({ pick10: { fecha: '', numeros: '1' } }, '2026-11-29'), '');
});

test('escapa el texto que viene del conjunto de datos', () => {
  const html = bloqueUltimosSorteos({ take5: { fecha: '2026-11-28', numeros: '<b>1</b>' } }, '2026-11-29');
  assert.match(html, /&lt;b&gt;1&lt;\/b&gt;/);
});
