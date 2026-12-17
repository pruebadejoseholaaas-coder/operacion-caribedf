# Propuesta de experiencia jugable: Santo Domingo

**ID:** MUN-001
**Estado:** propuesta de diseño; no implementada
**Base:** ficha GEO-001 de Zona Colonial, auditoría geográfica del 17-12-2026,
README, auditorías, progreso, `src/*.js` y pruebas existentes.
**Criterio de evidencia:** lo comprobado en el prototipo se separa de la intención
de diseño. Los lugares cuya posición no está verificada se proponen como áreas de
investigación, no como geografía ya representada.

## Resumen

El prototipo ofrece una buena base de vida cotidiana —comercios, vecinos con rutinas,
vivienda, trabajos, transporte, clima y una misión encadenada—, pero todavía no una
experiencia de mundo abierto guiada por Santo Domingo ni un ciclo de atraco completo.
La siguiente etapa debería conectar los sistemas actuales mediante barrios legibles,
recorridos fiables, objetivos claros y progresión persistente; no añadir sistemas
paralelos antes de resolver los solapamientos enumerados abajo.

## Matriz: experiencia actual vs. experiencia objetivo

| Eje | Experiencia actual verificada | Experiencia objetivo jugable | Prioridad / condición |
|---|---|---|---|
| **Zonas de Santo Domingo** | El juego carga un recorte OSM bajo la etiqueta «Zona Colonial». El archivo conserva geometría de vías, edificios, agua y áreas verdes, pero no nombres de calles, direcciones ni usos. La auditoría cuenta 215 tramos de vía, 1.244 edificios y 13 áreas verdes. Plaza Los Almendros y Solar La Loma son creaciones del juego, no lugares reales verificados. | Crear una primera zona histórica orientable mediante hitos documentados y una zona cotidiana de barrio conectada a comercios, vivienda y plaza. Después ampliar en sectores jugables diferenciados: frente costero, área universitaria/institucional, barrios residenciales y corredor comercial/transporte. Cada sector debe tener nombre, límites, referencias, accesos y datos/licencia validados antes de presentarse como real. | **P0:** validar límites, hitos y coordenadas del recorte actual. **P1:** fichas GEO/REF para cada sector nuevo. No rotular como reales la plaza, el solar, las montañas o fachadas procedurales. |
| **Recorridos y orientación** | Hay minimapa y mapa, marcadores de casa, plaza, comercios, trabajo, misión y paradas; rutas peatonales calculadas sobre un grafo de calles con desplazamientos heurísticos hacia aceras. Las tres rutas de guagua tienen nombres temáticos y paradas generadas; no se verificó correspondencia con servicios reales. | Ofrecer recorridos cortos con intención: paseo de hitos; circuito de recados y comercios; trayecto casa–trabajo–parada; paseo de ocio. Un recorrido debe mostrar inicio, destino, hitos intermedios, distancia/tiempo aproximados y alternativa a pie o en transporte. Añadir nombres de calles solo cuando el dato cartográfico y su licencia estén conservados. | **P0:** validar conectividad de rutas, cruces y accesibilidad; representar con honestidad las líneas ficticias. La ficha menciona El Conde, Parque Colón, Las Damas, Fortaleza Ozama y Alcázar de Colón, pero no aporta coordenadas ni accesos: no dibujar todavía una ruta geográfica exacta entre ellos. |
| **Actividades** | Caminar/correr, conducir motoconcho, entrar a comercios e interiores, comprar/comer/cocinar, saludar vecinos, visitar la cancha, tomar una guagua (teletransporte a la parada siguiente), hacer encargos y completar turnos. Los NPC trabajan, descansan, compran, viajan y visitan bancos de la plaza. | Hacer que cada zona tenga un pequeño repertorio repetible y contextual: explorar/preguntar, recados de varios pasos, trabajo/servicio, actividad social o recreativa y desplazamiento. Dar a la plaza actividades más allá de sentarse; enlazar escuela/hospital/comercios con misiones y rutinas, sin convertir todos los edificios en interiores obligatorios. | **P1:** completar actividades de plaza y diálogos/eventos de barrio; priorizar recorridos completos y comprobables frente a más decoración. |
| **Economía** | 40 comercios con cuatro productos por tienda, precios en RD$, efectivo inicial, inventario, stock que se repone, ventas, costos/beneficios de tienda y compras de NPC. Tres turnos y encargos pagan efectivo; la reputación aumenta el pago de turnos. Comer/comprar y dormir restauran energía. No hay tarifa de guagua ni mercado entre barrios demostrado. | Dar propósito al dinero: gastos y recompensas legibles, precios coherentes por categoría, decisiones de abastecimiento/consumo y recompensas ligadas a la reputación. Separar economía del jugador, caja del comercio y compras simuladas; mostrar efectos antes de confirmar. Mantener opciones no punitivas para continuar la historia aunque el jugador tenga poco efectivo. | **P1:** definir un bucle de ingresos–gastos y revisar consistencia de precios/recompensas antes de añadir más productos. Las compras NPC y visitantes no deben duplicar ventas ni contar como personal. |
| **Sistemas del jugador** | Cuatro roles (Programador, Conductor, Planificador, Infiltrado) con habilidades Q; energía, dinero, inventario, vestuario, casa, teléfono, minimapa, moto, saludos, clima/día-noche y guardado local. La descripción de habilidades es más amplia que el objetivo real disponible. | Integrar las habilidades en retos concretos y opcionales; explicar límites, recarga y efecto. El teléfono debe ser el centro de encargos, contactos y estado de progresión; el mapa, el centro de orientación. El viaje en guagua debería ser una experiencia de abordaje/recorrido/bajada o indicarse explícitamente como viaje rápido. | **P0:** alinear promesas de rol con acciones existentes y elegir un único objetivo principal visible. **P1:** reemplazar la transición de guagua del jugador por una secuencia verificable antes de promocionarla como viaje a bordo. |
| **Misiones e historia** | El objetivo inicial es alcanzar un punto de encuentro y luego explorar. «El recado de Doña Rosa» pide comprar arroz y aceite, entregarlos y cocinar en casa; recompensa RD$650 y 8 de reputación. Encargos y turnos se gestionan aparte desde el teléfono. No se observa un ciclo jugable de atraco, preparación, ejecución y consecuencias. | Usar la misión vecinal como introducción a movimiento, compra, conversación, transporte y casa. Construir después una cadena de preparación cooperativa de sistemas (información, recursos, acceso, salida) y resolución no letal/alternativas, con consecuencias y regreso a la vida de barrio. Los hitos de la Zona Colonial pueden dar contexto, no implicar que existan accesos reales comprobados. | **P0:** decidir si la fantasía central será vida urbana, aventura criminal ficticia o ambas, y completar una cadena principal antes de expandirla mundialmente. No presentar el objetivo «Casa de Moneda» como una localización/interacción implementada sin evidencia. |
| **Progresión** | Efectivo y reputación (0–100), número de trabajos, misión completada y rol elegido se guardan. La reputación mejora el pago; la cancha puede dar energía/reputación. No hay árbol de desbloqueos, capítulos, niveles de barrio ni metas de largo plazo. | Escalonar por capítulos cortos: aprender la zona y sus servicios → ganar confianza y medios de transporte → abrir nuevas actividades/barrios → resolver una historia principal → desbloquear variaciones/repetición. La progresión debe premiar exploración, comunidad y trabajo, no solo acumular efectivo. | **P1:** fijar umbrales, recompensas, reinicios y persistencia antes de enlazar más misiones. Mantener acceso a actividades esenciales aunque no se alcance reputación. |
| **Ampliación mundial** | El cargador transforma un JSON OSM local y dibuja chunks; la geometría se convierte en edificios y calles procedurales. La selección de fachadas/distritos es heurística. No se conserva el pipeline completo de atribución/exportación ni etiquetas de uso del suelo, nombres o sentidos. No hay prueba en Android físico/GPU real. | Crecer por sectores contiguos con contratos de borde compartidos, hitos verificables y pruebas de navegación/rendimiento. Mantener una fuente maestra de topónimos y metadatos distinta de la geometría. Habilitar expansión hacia otras zonas de Santo Domingo solo tras validar datos, transición, densidad y actividad; el alcance mundial queda después de demostrar streaming, guardado y rendimiento en dispositivo. | **P0:** procedencia, licencia, límites y exactitud. **P1:** probar un sector contiguo pequeño. **P2:** evaluar escala de ciudad/país; no vender la carga por chunks como mundo mundial ya resuelto. |

## Esqueleto de zonas y recorridos

### Núcleo inicial: Zona Colonial (hitos de la ficha GEO-001)

La ficha verificada recoge cinco hitos —Calle El Conde, Parque Colón, Calle Las Damas,
Fortaleza Ozama y Alcázar de Colón— a partir de una fuente turística que no indica
licencia abierta. Se puede usar la lista como **brief de diseño**, no copiar texto o
imágenes ni fijar coordenadas con esa sola fuente.

Recorridos propuestos, sujetos a validación cartográfica:

1. **Paseo de encuentro:** punto de inicio → hito confirmado de Calle El Conde/Parque
   Colón → interacción de orientación → regreso o siguiente encargo.
2. **Recorrido histórico:** hitos confirmados de Calle Las Damas, Fortaleza Ozama y
   Alcázar de Colón como destinos independientes. Convertirlos en una ruta continua
   solo después de comprobar posiciones, conexión peatonal, entradas y accesibilidad.
3. **Circuito cotidiano:** casa → comercio → parada de guagua o trabajo → espacio
   recreativo → casa. La Plaza Los Almendros puede cumplir ese rol como lugar ficticio
   del prototipo hasta que exista investigación que la vincule a un solar real.

### Expansión de Santo Domingo

Antes de escoger nombres de barrios nuevos, GEO debe proponer sectores con fuente,
coordenadas y límites compatibles con OSM. El orden jugable recomendado es:

1. **Conectar y dar contexto al recorte actual:** nombres de calles/hitos y al menos
   una ruta a pie completa.
2. **Añadir un tejido residencial y comercial conectado:** más rutinas, servicios y
   opciones de transporte; comprobar que no todo se resuelva con un comercio a menos
   de 150 m.
3. **Añadir frente costero y corredor institucional/universitario:** candidatos de
   investigación sugeridos por las etiquetas «Malecón» y «Universitaria», que hoy son
   nombres de rutas ficticias, no prueba de una ruta o cobertura real.
4. **Escalar a otras áreas urbanas y, después, a otras ciudades:** solo cuando las
   transiciones entre sectores, el rendimiento, persistencia y licencias estén
   resueltos.

## Misiones y progresión recomendadas

- **Introducción:** completar el punto de encuentro actual; presentar controles, mapa,
  teléfono y marcadores sin competir con otros objetivos.
- **Vida de barrio:** conservar «El recado de Doña Rosa» como tutorial de compra,
  inventario, desplazamiento y casa; añadir diálogo y una alternativa de ruta, no más
  pasos de compra sin contexto.
- **Confianza:** las relaciones de vecinos ya suben al saludar, pero deben producir
  consecuencias comunicadas (pista, favor o acceso a actividad) para que no sean solo
  un contador.
- **Trabajo y movilidad:** escoger entre turnos, encargo y viaje; conectar la parada con
  el destino sin saltos ocultos al jugador.
- **Capítulos posteriores:** preparar recursos/información, afrontar un objetivo
  narrativo y volver al barrio con cambios visibles. Las habilidades de rol deben
  ofrecer soluciones distintas y comprobables.
- **Recompensas:** combinar RD$, reputación, acceso a servicios/actividades y
  reconocimiento narrativo; evitar que los trabajos repetibles sean la única progresión.

## Duplicaciones, dependencias y bloqueos detectados

### Duplicación/solapamiento

1. **Dos capas de objetivos:** el punto de encuentro/`missionDone` vive en `main.js`,
   mientras la misión de Doña Rosa persiste en `missions.js` y trabajos/entregas en
   `jobs.js`. El marcador puede mostrar más de un destino y la franja principal prioriza
   trabajo/encargo sobre el objetivo inicial, pero la misión de historia se consulta en
   el teléfono. Falta una jerarquía clara de objetivo activo.
2. **Dos clases de clientes:** `businesses.js` tiene visitantes autónomos sencillos y
   `citizens.js` implementa compras con ruta, cola, interior, pago y salida. Comparten
   stock y registro de ventas, pero no son el mismo flujo; los indicadores pueden
   mezclarse si no distinguen comprador simulado, NPC con rutina y jugador.
3. **Dos experiencias de transporte:** NPCs permanecen asociados a guaguas reales y
   bajan en su parada; el jugador aparece en la siguiente parada con fundido. La
   diferencia es una discontinuidad de diseño, no una dependencia circular.
4. **Estado repartido:** guardado general, economía, misión y ajustes usan claves
   distintas de `localStorage`; además `missionDone` y la misión encadenada representan
   progresos diferentes. Esto eleva el riesgo de nueva partida/carga con estados
   aparentemente contradictorios.

### Dependencias y bloqueos

- **No se detectan importaciones circulares en `src/*.js`:** `main.js` orquesta los
  módulos; las dependencias entre ciudadanos, interiores, comercios y tráfico se pasan
  mediante APIs/callbacks. Sí existe acoplamiento de ejecución y orden de inicialización:
  los ciudadanos reasignan trabajos al conectarse los interiores y se restauran después
  de crear tráfico/negocios.
- **Bloqueo geográfico:** el JSON no conserva topónimos, direcciones, usos, acceso,
  carriles ni sentido. No se puede verificar la ubicación exacta de la ficha ni la
  identidad de las fachadas. La posición de cada nuevo hito depende de una fuente
  cartográfica/atribución más completa.
- **Bloqueo de narrativa:** todavía no hay una cadena de atraco de principio a fin, y
  la habilidad/objetivo del Planificador hace referencia a un destino que no constituye
  por sí solo un sistema jugable verificado.
- **Bloqueo de transporte y seguridad:** viaje de jugador discontinuo; vehículos ceden
  ante peatones pero no hay colisión física vehículo-peatón. La auditoría deja pendiente
  la validación visual de un viaje completo y pruebas en Android/GPU real.
- **Bloqueo de escala:** el grafo peatonal deriva del grafo de vías y usa offsets/
  reparaciones geométricas; no equivale a una red real de aceras, pasos accesibles o
  cruces semaforizados peatonales.
- **Bloqueo de documentación:** `package.json` identifica versión 0.9.0, mientras el
  README conserva «prototipo 0.8» y la prueba estática exige expresamente ese texto.
  Los informes principales tienen fecha de noviembre, mientras la ficha GEO y la
  auditoría geográfica son de diciembre. La versión/fecha publicable no es coherente.
- **Bloqueo de validación:** las auditorías describen 24 pruebas y compilación correcta,
  mayormente con Chromium headless/SwiftShader; no se ha probado Android físico/GPU real.
  La revisión aquí fue de lectura y no volvió a ejecutar build ni tests.

## Criterios de aceptación para la siguiente propuesta

1. Cada hito real tiene fuente, fecha, ubicación, atribución/licencia y estado explícito
   de verificación.
2. Hay al menos un recorrido que un jugador puede completar a pie y otro que usa
   transporte; ambos tienen origen/destino inequívocos y no dependen de teleportación
   silenciosa.
3. La historia ofrece un objetivo activo principal; encargos y turnos pueden coexistir
   sin ocultar el progreso de la misión.
4. Las compras de jugador, NPC de rutina y visitantes se distinguen en caja, stock,
   estadísticas y persistencia.
5. Se puede continuar la partida tras reinicio con misión, economía, trabajo y posición
   coherentes; nueva partida limpia todas esas capas.
6. La expansión de sector conserva rutas en bordes, nombres y atribución OSM; el juego
   sigue mostrando una descripción honesta de lo que es procedural o ficticio.

## Referencias de trabajo

- `oficina/investigacion/zona-colonial-santo-domingo.md` (ficha GEO-001; cinco hitos,
  sin coordenadas verificadas y sin licencia abierta confirmada para la fuente).
- `oficina/investigacion/auditoria-geografica-santo-domingo.md` (cobertura,
  limitaciones geográficas, procedencia y expansión).
- `AUDITORIA.md`, `AUDITORIA_OPERACION_CARIBE.md`,
  `OPERACION_CARIBE_PROGRESS.md`, `README.md`.
- `src/main.js`, `src/world.js`, `src/traffic.js`, `src/transit.js`,
  `src/citizens.js`, `src/interiors.js`, `src/businesses.js`, `src/economy.js`,
  `src/jobs.js`, `src/missions.js`, `src/house.js`, `src/ui.js`, `src/minimap.js`.
- Pruebas existentes: `tests/*.test.mjs` (24 casos reportados por auditoría; cobertura
  centrada en reglas económicas, transporte, tráfico, rutinas de NPC, plaza, solar y
  comprobaciones estáticas).
