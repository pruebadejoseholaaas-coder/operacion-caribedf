// Conecta los 7 agentes con la oficina. Es seguro repetirlo. Uso: node oficina/instalar-hooks.mjs
import fs from 'node:fs';
import path from 'node:path';

const AGENTES = { director: 'DIR', geografo: 'GEO', visual: 'REF', disenador: 'MUN', programador: 'DEV', calidad: 'QA', coordinador: 'OPS' };
const bloque = rol => `hooks:
  UserPromptSubmit:
    - type: command
      command: node oficina/hook.mjs ${rol} start
      timeout: 5
  PreToolUse:
    - type: command
      command: node oficina/hook.mjs ${rol} tool
      timeout: 5
  Stop:
    - type: command
      command: node oficina/hook.mjs ${rol} stop
      timeout: 5
`;
for (const [nombre, rol] of Object.entries(AGENTES)) {
  const f = path.join('.github', 'agents', `${nombre}.agent.md`);
  if (!fs.existsSync(f)) { console.log(`No existe ${f}, lo salto.`); continue; }
  const t = fs.readFileSync(f, 'utf8');
  const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) { console.log(`${f}: no tiene encabezado, lo salto.`); continue; }
  if (/^hooks:/m.test(m[1])) { console.log(`${nombre}: ya conectado.`); continue; }
  fs.writeFileSync(f, `---\n${m[1]}\n${bloque(rol).trimEnd()}\n---\n` + t.slice(m[0].length));
  console.log(`${nombre}: conectado.`);
}
fs.mkdirSync(path.join('.github', 'hooks'), { recursive: true });
fs.writeFileSync(path.join('.github', 'hooks', 'oficina.json'), JSON.stringify({ hooks: {
  SubagentStart: [{ type: 'command', command: 'node oficina/hook.mjs', timeout: 5 }],
  SubagentStop: [{ type: 'command', command: 'node oficina/hook.mjs', timeout: 5 }]
} }, null, 2) + '\n');
console.log('Listo: .github/hooks/oficina.json creado.');
const sf = path.join('.vscode', 'settings.json');
if (!fs.existsSync(sf)) {
  fs.mkdirSync('.vscode', { recursive: true });
  fs.writeFileSync(sf, JSON.stringify({ 'chat.useHooks': true, 'chat.useCustomAgentHooks': true }, null, 2) + '\n');
  console.log('.vscode/settings.json creado.');
} else console.log('Ya tienes .vscode/settings.json: no lo toqué.');
