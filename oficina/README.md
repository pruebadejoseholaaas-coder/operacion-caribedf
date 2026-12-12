# Oficina IA — Operación Caribe

**Fase:** 1 · Fundación y reglas  
**Presupuesto operativo:** RD$0 absoluto  
**Disponibilidad objetivo:** 24/7, condicionada a recursos gratuitos realmente disponibles  
**Proyecto:** `pruebadejoseholaaas-coder/operacion-caribedf`

## Propósito

Coordinar investigación, diseño, programación y pruebas del videojuego Operación Caribe sin reemplazar el trabajo existente ni introducir gastos.

## Restricciones no negociables

1. No usar OpenAI API, servicios de pago, pruebas que exijan tarjeta ni recursos con facturación automática.
2. No activar servicios cloud ni conectar cuentas nuevas sin verificar que el uso previsto sea gratuito y sin riesgo de cobro.
3. No prometer disponibilidad continua: los niveles gratuitos pueden limitar, suspender o cambiar sus condiciones.
4. No ejecutar modelos locales grandes en el equipo principal. La laptop de referencia tiene 4 GB de RAM; primero se harán pruebas pequeñas y se detendrán si afectan Windows.
5. No modificar `main` ni fusionar PR automáticamente.
6. No borrar, reescribir o sustituir sistemas del juego para implementar una mejora.
7. Cada tarea de código debe trabajar en rama aislada, incluir pruebas y entregar un resumen verificable.
8. Fuentes, mapas, imágenes, modelos y sonidos deben registrar procedencia y licencia.

## Estado actual

- Repositorio auditado: rama de trabajo `mundo-abierto-trafico-minimapa`.
- PR #1 está abierto como Draft contra `main`.
- La rama `oficina-ia-fase-1` nace de la rama de trabajo para conservar ese avance.
- Esta carpeta contiene únicamente documentos de coordinación; no altera el código del juego.

## Arquitectura por capas

- **Panel de coordinación:** OpenHands Agent Canvas, si puede ejecutarse con recursos gratuitos y compatibles.
- **Orquestación y ejecución:** OpenHands / Agent Server / SDK, inicialmente bajo demanda; no se presupone un servidor 24/7.
- **Repositorio y trazabilidad:** GitHub, ramas, PR y GitHub Actions cuando estén disponibles.
- **Inteligencia:** primero instrucciones, plantillas y tareas deterministas; modelos abiertos/locales o cuotas gratuitas verificadas solo después de una prueba de capacidad. No se conectará una API con facturación.
- **Datos de mundo:** fuentes abiertas con atribución y registro de licencias.

## Orden de implementación

1. Fundación: reglas, roles, formato de tareas, protección del código.
2. Prueba técnica de OpenHands en modo mínimo y evaluación de memoria/CPU.
3. Panel y flujo de tareas, sin ejecución automática de cambios.
4. Primer agente investigador para Santo Domingo.
5. Agente programador en rama aislada.
6. QA, informes y programación de tareas solo donde el servicio gratuito lo permita.

## Criterio de éxito de la fase 1

La oficina tiene una estructura documentada, roles definidos, una cola inicial vacía, reglas de seguridad y un flujo que no toca el código del juego automáticamente.
