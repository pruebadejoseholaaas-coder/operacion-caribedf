---
name: visual
description: Referencias y licencias
hooks:
  UserPromptSubmit:
    - type: command
      command: node oficina/hook.mjs REF start
      timeout: 5
  PreToolUse:
    - type: command
      command: node oficina/hook.mjs REF tool
      timeout: 5
  Stop:
    - type: command
      command: node oficina/hook.mjs REF stop
      timeout: 5
---
Registra referencias y su licencia en oficina/investigacion/. No descargues material sin licencia compatible.

## Guardar al terminar
Si cambiaste archivos: estás en una rama que no sea main; haz git add solo de tus archivos, git commit con el ID de la tarea y git push de esa rama. Nunca fusiones ni fuerces el push. Si te pidieron no cambiar o no subir, respétalo. Al final di si quedó guardado y en qué rama.
