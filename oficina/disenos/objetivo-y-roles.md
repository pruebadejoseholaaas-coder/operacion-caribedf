# Objetivo principal y acciones de los roles

**ID:** MUN-002  
**Estado:** propuesta basada en el juego actual; no implementa cambios.

## Objetivo que verá el jugador

**Llega al punto de encuentro.**

Es un único objetivo principal, claro y ya realizable: el juego muestra «Objetivo:
llega al punto de encuentro» junto con la distancia, marca el destino y lo da por
alcanzado cuando el jugador se acerca a menos de cinco unidades. Se completa
desplazándose; no requiere una mecánica nueva. Al completarlo, el juego cambia el texto
a «Explora la ciudad», pero esa instrucción posterior no forma parte del objetivo
principal de esta propuesta.

**Verificación:** `src/main.js`, `GOAL`, inicialización del marcador tras cargar el
mundo y bloque de objetivo en el bucle principal (`missionDistance`, `missionDone`;
aprox. líneas 337, 491–499 y 641–649).

## Acciones comunes

Con cualquier rol elegido se puede caminar, conducir el motoconcho cercano y usar las
interacciones generales del juego. En teclado, WASD/flechas mueven al jugador; E
interactúa, F abre la interacción de comercio, P abre el teléfono y Q activa la
habilidad del rol. La elección y sus controles de rol están en `src/main.js`:
`ROLES`, `pick`, `useAbility` y el manejador `keydown` (aprox. líneas 211 y 323–364).
Las interacciones se distribuyen desde `interact`.

## Qué hace cada rol hoy

- **Programador:** al activar Q, aparecen marcadores sobre los peatones durante seis
  segundos. Esos marcadores identifican NPC visibles; no permiten controlar cámaras ni
  se ha verificado una acción de hackeo. El panel de mensajes de radio se muestra para
  este rol, pero sus textos se generan periódicamente aparte y no son una acción de Q.
  **Verificación:** `src/main.js`, definición `ROLES` y `roleTick` (`n.mk.visible` y
  `FEED`; aprox. líneas 323–330 y 364–372).

- **Conductor:** al activar Q, obtiene un turbo temporal: multiplica por 1,5 la
  velocidad al caminar y, al conducir, la velocidad máxima y la aceleración de la moto.
  La descripción de la tarjeta dice 70 %, pero el valor aplicado es 1,5 (50 % más);
  aquí se registra lo implementado, no el texto promocional. También puede usar el
  motoconcho con los controles comunes. **Verificación:** `src/main.js`, `roleTick`,
  cálculo `turbo` y movimiento a pie/moto (aprox. líneas 364–370 y 566–578); montarse y
  bajarse se gestiona en `toggle`.

- **Planificador:** al activar Q, aparece un haz sobre el punto de encuentro y la
  interfaz indica la distancia a ese punto durante ocho segundos. No calcula una ruta
  ni señala una Casa de Moneda: el destino conectado en el código es `GOAL`, el mismo
  punto de encuentro del objetivo principal. **Verificación:** `src/main.js`,
  `roleTick` (`beam.visible` y distancia a `GOAL`), además de la asignación del destino
  tras cargar el mundo (aprox. líneas 367–369 y 491–499).

- **Infiltrado:** no tiene una acción de rol con efecto implementado. Q inicia el
  temporizador y la recarga genéricos, y la interfaz muestra «Distracción», pero no hay
  código que paralice peatones ni que aplique otro efecto del Infiltrado. Puede usar
  las acciones comunes, como cualquier rol. **Verificación:** `src/main.js`, entrada
  `inf` en `ROLES`, `useAbility` y `roleTick` (aprox. líneas 323–327 y 364–372); en
  `roleTick` solo se aplican efectos específicos a `prog` y `plan`.

## Fuentes verificadas

- `oficina/protocolo.md`: alcance, separación entre propuesta e implementación y
  registro del trabajo.
- `oficina/cola.json`: ficha MUN-002 y criterio de aceptación.
- `src/main.js`: objetivo, selección/controles de roles, movimiento y efectos de Q.
- `src/missions.js`: misión adicional «El recado de Doña Rosa»; no se toma como objetivo
  principal de esta propuesta porque el objetivo de encuentro ya es visible en el HUD y
  está conectado al marcador de mundo.
