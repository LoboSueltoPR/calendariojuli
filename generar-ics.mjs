// Arma calendario-AÑO.ics (el enlace de "Sumar a mi calendario") desde cada fechas-AÑO.js.
// Uso: node generar-ics.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const aca = import.meta.url;
const ctx = {};
vm.createContext(ctx);
for (const a of [2027]) vm.runInContext(readFileSync(new URL(`fechas-${a}.js`, aca), 'utf8'), ctx);
for (const { anio, actualizado, fechas: todas } of Object.values(ctx.CALENDARIOS)) {

const esFecha = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const ids = new Set();
for (const f of todas) {
  const mal = m => { throw new Error(`${f.id || f.t}: ${m}`); };
  if (!f.id || ids.has(f.id)) mal('id vacío o repetido');
  ids.add(f.id);
  if (!['ac', 'fe', 'ev'].includes(f.c)) mal('tipo desconocido');
  if (f.modo === 'definir') { if (!/^\d{4}-\d{2}$/.test(f.mes || '')) mal('falta el mes'); continue; }
  if (!esFecha(f.a)) mal(`fecha inválida: ${f.a}`);
  if (f.b && !esFecha(f.b)) mal(`fecha inválida: ${f.b}`);
  if (f.b && f.b < f.a) mal('termina antes de empezar');
}

const fechas = todas.filter(f => !f.oculto);

const CAT = { ac: 'Académico', fe: 'Feriado', ev: 'Evento' };
const PRE = { desde: 'Desde hoy: ', hasta: 'Último día: ' };
const compacta = s => s.replace(/-/g, '');
const masUno = s => new Date(Date.parse(s) + 864e5).toISOString().slice(0, 10);
const escapar = s => s.replace(/([,;\\])/g, '\\$1');
// El formato pide renglones de hasta 75 bytes; los que siguen empiezan con un espacio.
const plegar = s => {
  const out = []; let r = '', n = 0;
  for (const c of s) {
    const b = Buffer.byteLength(c);
    if (n + b > 74) { out.push(r); r = ' '; n = 1; }
    r += c; n += b;
  }
  return [...out, r].join('\r\n');
};

const lineas = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//Calendario academico UNISAL ${anio}//ES`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  `X-WR-CALNAME:Calendario Académico UNISAL ${anio}`, 'X-WR-TIMEZONE:America/Argentina/Buenos_Aires',
  'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
  ...fechas.filter(f => f.modo !== 'definir').flatMap(f => {
    const texto = escapar((PRE[f.modo] || '') + f.t);
    return [
      'BEGIN:VEVENT', `UID:unisal${anio}-${f.id}@calendariojuli`, `DTSTAMP:${compacta(actualizado)}T120000Z`,
      `DTSTART;VALUE=DATE:${compacta(f.a)}`, `DTEND;VALUE=DATE:${compacta(masUno(f.b || f.a))}`,
      `SUMMARY:${texto}`, `CATEGORIES:${CAT[f.c]}`, 'TRANSP:TRANSPARENT',
      // Aviso el día anterior a las 9; los feriados no avisan.
      ...(f.c === 'fe' ? [] : ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${texto}`, 'TRIGGER:-PT15H', 'END:VALARM']),
      'END:VEVENT',
    ];
  }),
  'END:VCALENDAR',
];
writeFileSync(new URL(`calendario-${anio}.ics`, aca), lineas.map(plegar).join('\r\n') + '\r\n');
console.log(`calendario-${anio}.ics: ${lineas.filter(l => l === 'BEGIN:VEVENT').length} fechas`);
}
