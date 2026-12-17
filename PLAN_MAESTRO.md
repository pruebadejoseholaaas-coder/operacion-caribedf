# Plan Maestro de Operación Caribe

Fecha: 2026-12-17
Estado: borrador para revisión
Rama: `plan-maestro-2026-12-17`
Base técnica: paquete `0.9.0`, Three.js 0.128.0 y Vite 5.4.0

## 1. Auditoría ejecutada

### Ramas existentes

- `main` y `origin/main`: rama principal; no fue modificada ni fusionada.
- `oficina-copilot`: base de oficina actual.
- `oficina-ia-fase-1`: configuración anterior de la oficina.
- `mundo-abierto-trafico-minimapa` y `origin/mundo-abierto-trafico-minimapa`: rama remota histórica de funciones 0.9.0.
- `tarea/dev-001`, `tarea/dev-002`, `tarea/geo-001`: avances ya aceptados o registrados.
- `plan-maestro-2026-12-17`: rama nueva creada para esta auditoría y este plan.

### Base y verificación

- `npm test`: 24 pruebas correctas y 0 fallos.
- `npm run build`: correcto con Vite 5.4.21.
- Evidencia disponible: pruebas unitarias/estáticas y Chromium headless con SwiftShader.
- Pendiente: Android físico, GPU real, medición de FPS y memoria, smoke test completo y prueba visual punta a punta.

### Funciones implementadas

| Área | Estado real | Evidencia |
|---|---|---|
| Arranque y interfaz | Funcional; ajustes, menú, HUD, teléfono, inventario y minimapa | `src/main.js`, `src/menu.js`, `src/ui.js`, `src/minimap.js` |
| Mundo Santo Domingo/OSM | Funcional con límites conocidos; geometría real derivada de OSM, fachadas y mobiliario procedimentales | `src/world.js`, `public/world/world.json` |
| Tráfico | Funcional parcialmente; grafo, semáforos, vehículos, carriles y ceder ante peatones | `src/traffic.js`, `src/trafficRules.js` |
| Transporte público | Parcial; rutas, paradas y pasajeros de NPC funcionan; viaje del jugador es transición | `src/transit.js`, `src/traffic.js` |
| Habitantes | Funcional en rutinas y simulación; hogares, turnos, compras y rutas | `src/citizens.js`, `src/interiors.js` |
| Comercios y economía | Funcional; 40 comercios, stock, precios RD$, clientes, caja, cola y persistencia | `src/businesses.js`, `src/economy.js` |
| Casa e interiores | Funcional en cobertura limitada; vivienda del jugador, viviendas NPC, comercios, hospital y escuela | `src/house.js`, `src/interiors.js` |
| Trabajos y misión | Funcional parcialmente; turnos, encargos, recompensa, reputación y misión «El recado de Doña Rosa» | `src/jobs.js`, `src/missions.js` |
| Plaza y solar | Implementados como diseño local; no son lugares reales verificados | `src/barrio.js`, `src/tropicalLot.js` |
| Clima, audio y ambiente | Funcional en prototipo; cielo, lluvia, charcos, nubes, noche y radio | `src/ambience.js`, `src/audio.js` |
| Persistencia | Implementada por varias claves de `localStorage`; falta un esquema/versionado y migración probada | `src/main.js`, `src/menu.js`, `src/businesses.js`, `src/missions.js` |
| Android/APK | Pendiente; no existe evidencia de dispositivo físico ni configuración Capacitor verificada | README y auditorías |

### Funciones incompletas o pendientes

- Viaje del jugador dentro de una guagua con recorrido continuo.
- Colisión física o reacción completa vehículo-peatón.
- Interior de todos los edificios y edificios especiales adicionales.
- Actividades amplias de plaza y eventos de barrio.
- Historia principal de varios capítulos; no solo misión encadenada inicial.
- Sistema claro de progresión de barrios y recompensas.
- Guardado único con migraciones y recuperación de errores.
- Validación geográfica de calles, nombres, hitos y límites.
- Recursos visuales externos con licencias verificadas.
- Pruebas end-to-end, Android físico y rendimiento real.

### Errores y mejoras detectados

- Documentación desalineada: `package.json` indica `0.9.0`, pero `README.md` conserva «prototipo 0.8» y una prueba estática exige esa frase.
- Las auditorías conservan resultados históricos distintos (7, 24 y bundles diferentes); deben fijarse por commit y fecha.
- `package-lock.json` está sin seguimiento y no debe incorporarse accidentalmente.
- Dos sistemas de objetivos conviven en `main.js`, `missions.js` y `jobs.js`; falta un objetivo activo único.
- Compras de jugador, ciudadanos y visitantes no tienen métricas claramente separadas.
- El jugador usa una transición de transporte distinta al recorrido de NPC.
- Las pruebas incluyen sustitutos y comprobaciones estáticas; no prueban el juego integrado ni Android.
- Posible regresión visual de pasajeros en `updateAll`; debe confirmarse en navegador, no asumirse corregida.
- El mundo no conserva nombres, usos, sentidos, carriles ni metadatos completos de exportación.
- No todos los recursos externos tienen procedencia y licencia registradas.

### Dependencias principales

1. Mundo OSM -> tráfico, minimapa, comercios, NPC e interiores.
2. Tráfico/grafo -> peatones, seguridad vial y transporte público.
3. Comercios/interiores -> ciudadanos, economía, trabajos y misión.
4. Persistencia -> misión, economía, casa, trabajo y rutina de NPC.
5. Datos geográficos/licencias -> construcción y ampliación de Santo Domingo.
6. Automatización end-to-end -> consolidación técnica y preparación de lanzamiento.
7. Rendimiento móvil -> carga por sectores, LOD, texturas, batería y escalado.
8. Historia -> objetivos, progresión, reputación, zonas y sistemas del jugador.

## 2. Etapas de desarrollo

### 2.1 Consolidación técnica

**Objetivo:** cerrar riesgos técnicos, desacoplar estados compartidos y establecer una línea base verificable sin cambiar el alcance jugable.

**Funciones necesarias:** esquema de guardado; objetivo activo único; registro de estado y errores; pipeline de pruebas; documentación de versiones; limpieza de artefactos.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Inventariar módulos, versiones y claves de persistencia | DIR/OPS | Auditoría actual | Lista reproducible por commit y sin datos duplicados | Revisión estática y comparación de `package.json`/README | P0 |
| Diseñar migración de `localStorage` y restauración segura | DEV | Inventario | Nueva partida limpia estado; partida antigua migra o cae a recuperación visible | Prueba manual calle/interior + recarga | P0 |
| Unificar objetivo activo principal | DEV/MUN | Diseño de misión | Un marcador y una fuente de progreso predominan sin ocultar trabajo/encargo | Completar misión, aceptar trabajo y recargar | P0 |
| Añadir pruebas de integración de arranque, guardado y comercio | DEV/QA | Entorno headless | Prueba automatizada reproduce arranque y guardado básico | Ejecutar `npm test` y smoke automatizado | P0 |
| Actualizar documentación por versión real | OPS/QA | Cambios consolidados | README, auditorías y pruebas no contradicen versión/fecha | Test estático positivo y revisión humana | P1 |

### 2.2 Construcción de Santo Domingo

**Objetivo:** convertir el recorte OSM y sus hitos en barrios con orientación, límites y referencias verificables.

**Funciones necesarias:** topónimos, rutas peatonales, hitos, fronteras de sector, atributos geográficos y licencia.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Enriquecer exportación OSM con origen, fecha y metadatos | GEO/DEV | Consolidación | JSON conserva fuente, licencia, bbox, nombres y etiquetas esenciales | Validar esquema y atribución visible | P0 |
| Verificar hitos de la ficha GEO-001 | GEO/REF | Fuente cartográfica compatible | Cada hito tiene coordenada, foto/plano autorizado o clasificación «no verificado» | Comparar mapa y acceso real | P0 |
| Conectar Zona Colonial con rutas a pie comprobables | MUN/DEV | Hitos y grafo | Al menos una ruta origen-destino completa sin atravesar edificios | Recorrido manual y prueba de grafo | P0 |
| Crear un sector residencial/comercial adicional | GEO/MUN/DEV | Primera zona estable | Sector conectado por bordes con servicios y rutina distintos | Navegación entre sectores y recarga | P1 |
| Cerrar atribución y registro de licencias | REF/OPS | Recursos geográficos y visuales | `CREDITS.md` acredita datos, autores y modificaciones | Auditoría de archivos/licencias | P0 |

### 2.3 Vida y comportamiento de la ciudad

**Objetivo:** ampliar rutinas legibles sin introducir población decorativa ni estados que bloquean al usuario.

**Funciones necesarias:** horarios, trabajos, ocio, hogares, comercios, tráfico peatonal, eventos y conversaciones.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Completar recuperación segura de rutinas/cargas | DEV/QA | Persistencia consolidada | Ningún NPC queda dentro, en transporte o cola tras cargar | Prueba de 20 recargas con estados diversos | P0 |
| Probar integración real de clientes, cola y stock | DEV/QA | Economía existente | Venta real reduce stock, caja y persistencia sin duplicados | Pruebas de integración y cola máxima | P0 |
| Añadir actividades visibles en plaza | MUN/DEV | Zonas validadas | Al menos sentarse, conversar y un evento temporal | 30 minutos de simulación y acceso manual | P1 |
| Ampliar eventos cotidianos y clima | MUN/DEV | Ciudad y ambiente | Eventos cambian horarios, actividad o diálogo sin bloquear misión | Repetir por horas/climas | P1 |
| Mejorar visibilidad/LOD de peatones y pasajeros | DEV/QA | Sistema actual | Función cerca/lejos no oculta pasajeros ni trabucos NPC | Seguimiento de NPC cerca y fuera de alcance | P1 |

### 2.4 Sistemas del jugador

**Objetivo:** hacer que habilidades, movilidad, vivienda y relaciones sean útiles y comprensibles.

**Funciones necesarias:** objetivo activo, inventario, energía, relaciones, habilidades reales, casa, teléfono y almacenamiento.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Definir efectos medibles de los cuatro roles | MUN/DIR | Objetivo activo | Cada habilidad tiene activación, límite, resultado y prueba | Usar cada rol en un reto | P1 |
| Consolidar teléfono, mapa e inventario | DEV/MUN | Consolición técnica | Cada sistema comparte estado y presenta acciones coherentes | Recarga, uso y regresión móvil | P1 |
| Completar colisión y interacción con interiores | DEV/QA | Casa/interiores | Entradas, salida y posición se restauran sin teletransportes inválidos | Recorrido de cada interior | P1 |
| Conectar confianza vecinal con beneficios reales | MUN/DEV | Rutinas de NPC | Confianza cambia diálogo, favor o recompensa visible | Subir/bajar confianza y recargar | P1 |

### 2.5 Jugabilidad y economía

**Objetivo:** crear un bucle completo de ingreso, gasto, transporte, trabajo y progreso.

**Funciones necesarias:** precios balanceados, mercados, recompensas, trabajos, reputación y decisiones de gasto.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Balancear ingresos, precios y costos iniciales | MUN/DIR | Economía y misión | Jugador puede ganar, gastar y progresar sin bloqueo por capital | Matriz de simulación y partida nueva | P0 |
| Separar caja, stock y estadísticas por tipo de comprador | DEV/QA | Comercio integrado | Métricas distinguen jugador, ciudadano y visitante | Pruebas con ventas concurrentes | P1 |
| Completar ciclo trabajo-entrega-recompensa-reputación | DEV/MUN | Objetivo activo | Trabajo comienza, avanza, termina y persiste sin duplicar recompensas | Completar/cancelar/reintentar | P1 |
| Añadir decisión de transporte y tarifas coherentes | MUN/DEV | Transporte público | Costo/tiempo/opción de ruta son visibles y persistentes | Viajar con RD$ insuficiente y suficiente | P2 |

### 2.6 Ampliación del mundo

**Objetivo:** crecer desde la Zona Colonial hacia sectores contiguos sin destruir el rendimiento ni la coherencia.

**Funciones necesarias:** streaming, bordes de sector, nombres, guardado de posición y densidad adaptable.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Definir contrato de sector y frontera | DIR/GEO/DEV | Construcción inicial | Cada sector declara origen, límites, licencias, servicios y vecinos | Construir dos sectores ficticios de prueba | P1 |
| Completar carga/descarga entre sectores | DEV/QA | Contrato y mundo por chunks | Tránsito no causa paredes, bucles ni pérdida de estado | Caminar durante 30 minutos entre bordes | P1 |
| Reducir geometría/llamadas en sectores densos | DEV/QA | Medición de GPU real | FPS y memoria cumplen objetivo fijado para Android | Perfilamiento Android/GPU | P1 |
| Crear criterios de segunda zona dominicana | GEO/MUN | Sector inicial estable | Ficha tiene fuente, licencia, metadatos y recorrido | Revisión GEO/REF/QA | P2 |

### 2.7 Historia y misiones

**Objetivo:** construir una progresión narrativa con consecuencias sin depender de persecuciones o sistemas no implementados.

**Funciones necesarias:** misión principal, personajes, diálogo, preparación, ejecución, consecuencias y recompensas.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Convertir «El recado de Doña Rosa» en tutorial completo | MUN/DEV | Objetivo activo y economía | Enseña movimiento, compra, entrega y casa sin pasos muertos | Completar desde partida nueva | P0 |
| Diseñar capítulo principal válido con alternativas | DIR/MUN/REF | Sistemas del jugador y zonas | Tiene preparación, objetivo, resolución y consecuencias | Revisión narrativa y de dependencias | P1 |
| Implementar confianza y relaciones persistentes | DEV/MUN | Ciudadanos y guardado | Beneficio no cosmético y persistente tras recarga | Simular relaciones y recargar | P1 |
| Añadir eventos de barrio encadenables | MUN/DEV/QA | Rutinas y misión | Evento inicia, avanza y termina sin bloquear objetivos esenciales | Prueba de repetición y cancelación | P2 |

### 2.8 Optimización y lanzamiento

**Objetivo:** alcanzar estabilidad, rendimiento y publicación reproducible en web y Android.

**Funciones necesarias:** LOD, pooling, compresión, APK, telemetría local, pruebas CI y checklist de lanzamiento.

| Tarea | Responsable | Dependencias | Criterio terminado | Prueba QA | Prioridad |
|---|---|---|---|---|---|
| Definir objetivos de dispositivo y rendimiento | DIR/QA | Dispositivos disponibles | FPS, memoria, carga inicial y batería tienen umbrales aprobados | Prueba manual registrada | P0 |
| Reducir bundle, geometría y recreación de recursos | DEV/QA | Perfil de rendimiento | Sin regresión funcional y mejora medible del objetivo | Build, test y perfil en navegador/Android | P1 |
| Completar pruebas end-to-end de smoke | DEV/QA | Sistema estable | CI ejecuta arranque, misión base y recarga | Revisión de resultados por commit | P0 |
| Preparar APK/Capacitor solo después de validación web | DEV/QA | Lanzamiento aprobado | APK instala, inicia y supera smoke en dispositivo real | Dispositivo físico y orientación | P1 |
| Ejecutar checklist final sin errores ni licencias faltantes | QA/REF/OPS | Todas las etapas P0/P1 | 0 bloqueos P0/P1, fuentes y ramas documentadas | Firma QA y revisión del propietario | P0 |

## 3. Orden de ejecución recomendado

1. Consolidación técnica.
2. Construcción del núcleo de Santo Domingo.
3. Vida y comportamiento de la ciudad.
4. Sistemas del jugador.
5. Jugabilidad y economía.
6. Historia y misiones principales.
7. Ampliación del mundo.
8. Optimización y lanzamiento.

Las etapas 2 y 3 pueden avanzar en paralelo solo después de cerrar P0 de la consolidación. Historia no debe depender de futuro todavía no implementado. Lanzamiento queda bloqueado hasta probar Android físico y verificar licencias.

## 4. Condiciones generales de QA

- `npm test` debe pasar en el commit candidato.
- `npm run build` debe pasar en el commit candidato.
- Cada cambio nuevo usa una rama propia desde `oficina-copilot` o desde la rama maestra aprobada.
- Toda prueba manual registra navegador/dispositivo, fecha, commit, resultado y bloqueo.
- No se presenta como verificado lo que solo tiene una simulación o comprobación estática.
- No se descargan ni reutilizan recursos sin autor, URL, licencia y modificación registrada.
- No se fusiona `main` ni se publica sin autorización.
