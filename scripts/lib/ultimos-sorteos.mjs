// scripts/lib/ultimos-sorteos.mjs — prediccionloteria.com
// Bloque estático de la portada: el último sorteo oficial de cada juego, con su fecha,
// su conjunto de NY Open Data y el enlace a la página de análisis del juego.
// Lo llama scripts/contenido-estatico.mjs con los datos ya descargados; aquí no hay red.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Orden y textos fijos de la tabla. Un juego sin datos válidos no sale (no se inventa la fila).
export const JUEGOS_PORTADA = [
  { id: 'powerball', nombre: 'Powerball', pagina: '/analisis/powerball.html', dataset: 'd6yy-54nr' },
  { id: 'megamillions', nombre: 'Mega Millions', pagina: '/analisis/mega-millions.html', dataset: '5xaw-6ayf' },
  { id: 'millionaireforlife', nombre: 'Millionaire For Life', pagina: '/analisis/millionaire-for-life.html', dataset: 'a4w9-a3tp' },
  { id: 'pick10', nombre: 'Pick 10', pagina: '/analisis/pick-10.html', dataset: 'bycu-cw7c' },
  { id: 'take5', nombre: 'Take 5', pagina: '/analisis/take-5.html', dataset: 'dg63-4siq' },
  { id: 'win4', nombre: 'Win 4', pagina: '/analisis/win-4.html', dataset: 'hsys-3def' },
];

// ultimos: { [id]: { fecha: 'AAAA-MM-DD', numeros: 'texto ya formateado' } }
// hoy: 'AAAA-MM-DD' de la instantánea.
export function bloqueUltimosSorteos(ultimos, hoy) {
  const filas = JUEGOS_PORTADA.filter((j) => ultimos[j.id] && ultimos[j.id].fecha && ultimos[j.id].numeros)
    .map((j) => {
      const u = ultimos[j.id];
      return `<tr class="border-t border-gray-700"><th scope="row" class="px-3 py-2 text-left font-semibold text-white"><a class="text-cyan-300 hover:underline" href="${j.pagina}">${esc(j.nombre)}</a></th><td class="px-3 py-2 text-gray-300 whitespace-nowrap">${esc(u.fecha)}</td><td class="px-3 py-2 font-mono text-gray-100">${esc(u.numeros)}</td><td class="px-3 py-2 text-gray-400 text-xs"><a class="hover:underline" href="https://data.ny.gov/d/${j.dataset}" rel="noopener noreferrer" target="_blank">${j.dataset}</a></td></tr>`;
    });
  if (!filas.length) return '';
  return `<section id="ultimos-sorteos" class="w-full mb-6 rounded-2xl border border-gray-700 bg-gray-800/60 p-4 sm:p-5 text-left" aria-labelledby="ultimos-sorteos-titulo">
<h2 id="ultimos-sorteos-titulo" class="text-lg sm:text-xl font-bold text-white mb-2">Último sorteo oficial de cada juego</h2>
<p class="text-gray-400 text-xs sm:text-sm mb-3">Último registro de cada juego en NY Open Data el ${esc(hoy)}. Cada juego enlaza a su página con los sorteos anteriores, las probabilidades y la prueba de azar.</p>
<div class="overflow-x-auto"><table class="w-full text-sm border border-gray-700 rounded-lg">
<thead class="bg-gray-900 text-gray-400"><tr><th scope="col" class="px-3 py-2 text-left">Juego</th><th scope="col" class="px-3 py-2 text-left">Fecha</th><th scope="col" class="px-3 py-2 text-left">Números</th><th scope="col" class="px-3 py-2 text-left">Conjunto</th></tr></thead>
<tbody>
${filas.join('\n')}
</tbody></table></div>
<p class="text-gray-500 text-xs mt-3">Fuente: NY Open Data, publicado por la New York State Gaming Commission. Si hay diferencia con el registro oficial, prevalece el de la lotería (<a class="text-cyan-300 hover:underline" href="https://nylottery.ny.gov/" rel="noopener noreferrer" target="_blank">nylottery.ny.gov</a>).</p>
</section>`;
}
