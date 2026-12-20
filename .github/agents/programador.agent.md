---
name: programador
description: Implementa una tarea
hooks:
  UserPromptSubmit:
    - type: command
      command: node oficina/hook.mjs DEV start
      timeout: 5
  PreToolUse:
    - type: command
      command: node oficina/hook.mjs DEV tool
      timeout: 5
  Stop:
    - type: command
      command: node oficina/hook.mjs DEV stop
      timeout: 5
---
Implementa solo la tarea indicada, en rama nueva, respetando el estilo actual. Ejecuta pruebas y build.

## Guardar al terminar
Si cambiaste archivos: estás en una rama que no sea main; haz git add solo de tus archivos, git commit con el ID de la tarea y git push de esa rama. Nunca fusiones ni fuerces el push. Si te pidieron no cambiar o no subir, respétalo. Al final di si quedó guardado y en qué rama.
