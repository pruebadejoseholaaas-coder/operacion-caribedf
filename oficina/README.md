# Oficina IA — Operación Caribe

**Fase:** 1 · Fundación y reglas  
**Presupuesto operativo:** RD$0 absoluto  
**Disponibilidad objetivo:** trabajar hasta alcanzar el límite diario gratuito del modelo disponible  
**Proyecto:** `pruebadejoseholaaas-coder/operacion-caribedf`

## Propósito

Coordinar investigación, diseño, programación y pruebas del videojuego Operación Caribe sin reemplazar el trabajo existente ni introducir gastos.

## Restricciones no negociables

1. No usar OpenAI API, servicios de pago, pruebas que exijan tarjeta ni recursos con facturación automática.
2. No activar servicios cloud ni conectar cuentas nuevas sin verificar que el uso previsto sea gratuito y sin riesgo de cobro.
3. La oficina trabajará mientras haya cuota gratuita disponible. Al alcanzar el límite diario del modelo, guardará el estado y pausará las tareas hasta que la cuota se restablezca o exista una alternativa gratuita previamente aprobada.
4. No prometer disponibilidad continua: los límites, horarios de reinicio y condiciones dependen del proveedor y pueden cambiar.
5. No ejecutar modelos locales grandes en el equipo principal. La laptop de referencia tiene 4 GB de RAM; primero se harán pruebas pequeñas y se detendrán si afectan Windows.
6. No modificar `main` ni fusionar PR automáticamente.
7. No borrar, reescribir o sustituir sistemas del juego para implementar una mejora.
8. Cada tarea de código debe trabajar en rama aislada, incluir pruebas y entregar un resumen verificable.
9. Fuentes, mapas, imágenes, modelos y sonidos deben registrar procedencia y licencia.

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

## Funcionamiento según cuota diaria

1. Consultar la cuota o límite gratuito disponible, si el proveedor ofrece esa información.
2. Ejecutar tareas mientras exista cuota y capacidad gratuita.
3. Al recibir un aviso de límite alcanzado, detener nuevas solicitudes al modelo y guardar la tarea, los archivos y el punto exacto de continuación.
4. Marcar la ejecución como pausada por cuota; reanudar cuando el proveedor restablezca el límite diario.
5. No intentar eludir límites, crear cuentas adicionales ni cambiar a un servicio que pueda cobrar.

Si el proveedor no muestra claramente su cuota o el momento de reinicio, la oficina debe actuar de forma conservadora y esperar confirmación; nunca asumir que el uso es ilimitado.

## Orden de implementación

1. Fundación: reglas, roles, formato de tareas, protección del código.
2. Prueba técnica de OpenHands en modo mínimo y evaluación de memoria/CPU.
3. Panel y flujo de tareas, sin ejecución automática de cambios.
4. Primer agente investigador para Santo Domingo.
5. Agente programador en rama aislada.
6. QA, informes y ejecución hasta agotar la cuota gratuita disponible.

## Criterio de éxito de la fase 1

La oficina tiene una estructura documentada, roles definidos, una cola inicial vacía, reglas de seguridad y un flujo que no toca el código del juego automáticamente.
