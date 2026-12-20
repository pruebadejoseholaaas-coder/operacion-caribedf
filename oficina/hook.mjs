// Avisa a la oficina qué agente está trabajando. Lo ejecuta Copilot (hooks).
// Uso: node oficina/hook.mjs [ROL] [start|tool|stop]   Nunca escribe en pantalla ni falla.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const FILE = path.join(os.tmpdir(), 'oficina-presencia.json');
const MAP = { director: 'DIR', geografo: 'GEO', visual: 'REF', disenador: 'MUN', programador: 'DEV', calidad: 'QA', coordinador: 'OPS' };
const ROLES = new Set(Object.values(MAP));
const EVT = { usersubmit: 'start', userpromptsubmit: 'start', sessionstart: 'start', subagentstart: 'start',
  pretooluse: 'tool', posttooluse: 'tool', stop: 'stop', subagentstop: 'stop' };
let raw = '', hecho = false;

function fin() {
  if (hecho) return;
  hecho = true;
  try {
    let j = {};
    try { j = JSON.parse(raw || '{}'); } catch { j = {}; }
    const nombre = String(j.hook_event_name || j.hookEventName || '');
    const ev = ['start', 'tool', 'stop'].includes(process.argv[3]) ? process.argv[3] : (EVT[nombre.toLowerCase()] || '');
    const tipo = String(j.agent_type || j.agentType || j.agent_name || j.agent || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let rol = ROLES.has(process.argv[2]) ? process.argv[2] : MAP[Object.keys(MAP).find(k => tipo.includes(k))];
    let ex = {};
    try { ex = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { ex = {}; }
    const ahora = Date.now();
    ex._debug = { evento: nombre || ev, claves: Object.keys(j), rol: rol || null, cuando: new Date(ahora).toISOString() };
    if (rol && ev) {
      const p = ex[rol] || { acciones: 0 };
      const fresco = p.estado === 'trabajando' && ahora - (p.ultima || 0) < 90000;
      if (ev === 'start') { if (!fresco) { p.acciones = 0; p.desde = ahora; } p.estado = 'trabajando'; }
      else if (ev === 'tool') { if (!fresco) p.desde = ahora; p.estado = 'trabajando'; p.acciones = (p.acciones || 0) + 1; }
      else { p.estado = 'listo'; }
      p.ultima = ahora;
      ex[rol] = p;
    }
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(ex));
    fs.renameSync(tmp, FILE);
  } catch { /* nunca bloquear a Copilot */ }
  process.exit(0);
}

if (process.stdin.isTTY) fin();
else {
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', c => { if (raw.length < 200000) raw += c; });
  process.stdin.on('end', fin);
  setTimeout(fin, 1500);
}
