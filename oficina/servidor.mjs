// Servidor local de la oficina. Sin dependencias, sin internet, sin costo.
// Uso: node oficina/servidor.mjs   (puerto 4000)
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const COLA = path.join(dir, 'cola.json');
const PAGE = path.join(dir, 'oficina.html');
const PORT = Number(process.env.PORT) || 4000;
const ROLES = ['DIR', 'GEO', 'REF', 'MUN', 'DEV', 'QA', 'OPS'];
const TIPOS = ['pedido', 'pregunta', 'idea', 'error', 'material'];
const PRIOS = ['normal', 'alta'];

const send = (r, code, type, body) => {
  r.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  r.end(body);
};
const json = (r, code, o) => send(r, code, 'application/json; charset=utf-8', JSON.stringify(o));

http.createServer(async (q, r) => {
  try {
    const u = new URL(q.url, 'http://localhost').pathname;
    if (q.method === 'GET' && (u === '/' || u === '/oficina.html')) return send(r, 200, 'text/html; charset=utf-8', await fs.readFile(PAGE));
    if (q.method === 'GET' && u === '/cola.json') return send(r, 200, 'application/json; charset=utf-8', await fs.readFile(COLA));
    if (q.method === 'GET' && u === '/api/presencia') {
      try { return send(r, 200, 'application/json; charset=utf-8', await fs.readFile(path.join(os.tmpdir(), 'oficina-presencia.json'))); }
      catch { return json(r, 200, {}); }
    }
    if (q.method === 'GET' && u === '/api/estado') return json(r, 200, { ok: true });
    if (q.method === 'POST' && u === '/api/mensaje') {
      const o = q.headers.origin;
      if (o && new URL(o).host !== q.headers.host) return json(r, 403, { error: 'origen no permitido' });
      let b = '';
      for await (const c of q) { b += c; if (b.length > 20000) return json(r, 413, { error: 'mensaje muy largo' }); }
      const m = JSON.parse(b);
      const texto = String(m.texto || '').trim().slice(0, 2000);
      if (!texto) return json(r, 400, { error: 'mensaje vacío' });
      const tipo = TIPOS.includes(m.tipo) ? m.tipo : 'pedido';
      const prioridad = PRIOS.includes(m.prioridad) ? m.prioridad : 'normal';
      const role = ROLES.includes(m.rol) ? m.rol : 'DIR';
      const cola = JSON.parse(await fs.readFile(COLA, 'utf8'));
      if (!Array.isArray(cola.tasks)) cola.tasks = [];
      const n = cola.tasks.filter(t => t.role === role).length + 1;
      const id = `${role}-${String(n).padStart(3, '0')}`;
      const ahora = new Date().toISOString();
      cola.tasks.push({
        id, role, title: texto.slice(0, 80), criteria: '', status: 'ready', branch: '',
        request: texto, type: tipo, priority: prioridad, from: 'usuario', created: ahora,
        log: [`${ahora}: mensaje del usuario (${tipo}, ${prioridad})`]
      });
      const tmp = COLA + '.tmp';
      await fs.writeFile(tmp, JSON.stringify(cola, null, 2) + '\n');
      await fs.rename(tmp, COLA);
      return json(r, 200, { ok: true, id });
    }
    return json(r, 404, { error: 'no encontrado' });
  } catch (e) {
    return json(r, 500, { error: 'error interno' });
  }
}).listen(PORT, () => console.log(`Oficina lista en el puerto ${PORT}. Ábrela desde la pestaña Puertos.`));
