# Auditoría geográfica y de licencias

Fecha: 2026-12-17
Alcance: implementación geográfica actual y preparación para ampliar Santo Domingo.
Método: revisión de `src/world.js`, `src/barrio.js`, `src/tropicalLot.js`,
`public/world/world.json`, `public/mundo.html`, `CREDITS.md`, auditorías, README y pruebas.
No se atribuyó aquí ninguna calle o lugar real que el archivo cartográfico no conserve ni demuestre.

## Qué datos están implementados

- El mundo cargado es un recorte exportado de OpenStreetMap: `public/world/world.json`.
  Contiene el origen geográfico local `{ lat: 18.4745, lon: -69.88475 }`, calles, edificios,
  agua, zonas verdes, punto de aparición y meta. Las auditorías contabilizan **215 tramos
  de calle, 1.244 edificios y 13 zonas verdes**.
- `public/mundo.html` usa una consulta Overpass de calles, edificios, agua y áreas verdes
  dentro de un recuadro configurable. Convierte latitud/longitud a coordenadas locales x/z,
  clasifica la anchura aproximada de algunas vías y conserva una altura derivada de
  `height` o `building:levels`.
- `src/world.js` interpreta esos datos y genera calles con aceras, contenes, marcas, cruces,
  edificios extruidos con fachadas procedurales, farolas, bancos, papeleras, árboles,
  vegetación de parques y zonas de agua. La carga es por chunks de 200 unidades.
- El tráfico divide geométricamente los segmentos de calle y construye un grafo planar;
  las auditorías reportan un grafo probado de 579 nodos, 121 cruces y 10 paradas.
- La interfaz declara `Zona Colonial, Santo Domingo`; el menú de créditos reconoce
  los datos de OpenStreetMap bajo ODbL.
- `src/barrio.js` implementa una plaza inventada llamada **Plaza Los Almendros** en
  coordenadas locales `(-72, -24)`, con bancos, árboles, farolas y kiosco. Su nombre
  y geometría son datos de juego, no identificadores cartográficos verificados.
- `src/tropicalLot.js` implementa un solar inventado llamado **Solar La Loma** dentro
  de los límites locales `x 128..185`, `z -282..-212`. Incluye cerca, puerta, acera,
  zanja, vegetación, postes, edificios de fondo y horizonte; el código declara
  explícitamente que es un solar vacío del mapa OSM y no una copia del lugar real.
- Las tres líneas públicas usan nombres genéricos o temáticos:
  `Ruta Colonial`, `Ruta Universitaria` y `Ruta Malecón`. No se encontró en el alcance
  revisado una correspondencia verificada con rutas reales de transporte ni con
  paradas reales.

## Qué está incompleto o solo es decorativo

- **No hay nombre de calle ni topónimo en `world.json`.** Las vías y edificios están
  reducidos a geometría y metadatos mínimos (`width`, polígonos, altura e id). Por eso
  no es posible afirmar cuáles calles reales están implementadas a partir de ese archivo
  por sí solo.
- No se conservan etiquetas OSM importantes para precisión geográfica: nombres de calle,
  `addr:*`, uso real del suelo, patrimonio, `place`, `amenity`, `tourism`, acceso,
  sentido, carriles, topónimos ni fotos. La clasificación de fachadas/comercios es
  heurística por densidad, geometría o selección previa; no demuestra identidad real.
- La prueba visual y Android/GPU están pendientes. Las auditorías indican que la
  evidencia principal es Chromium headless con SwiftShader.
- No todos los edificios tienen interior; solo están cubiertos viviendas NPC, hospital,
  escuela, comercios y la casa del jugador.
- Faltan variedad arquitectónica adicional, cableado, estacionamientos dedicados,
  taxi/público completo y viaje del jugador dentro de una guagua.
- Faltan validación física vehículo-peatón, recorrido visual punta a punta de transporte,
  actividades amplias de plaza y sonido urbano/música original.
- Las fachadas se generan con texturas Canvas procedurales y paletas; no representan
  fotografías ni arquitectura verificada de Santo Domingo.
- Los edificios residenciales del `Solar La Loma` son solo fachadas de fondo y no son
  interiores explorables.
- Las montañas del horizonte son geometría genérica; no deben presentarse como el
  perfil geográfico real.

## Fuentes y licencia

- **OpenStreetMap:** la fuente cartográfica real confirmada por el proyecto es
  `https://www.openstreetmap.org/copyright`, con licencia ODbL según la atribución del
  proyecto. Los datos derivados pueden requerir atribución, conservación de avisos
  legales y cumplimiento de la distribución bajo ODbL. La atribución visible en
  `index.html` debe mantenerse si se distribuye el juego.
  Limitación: el proyecto no incluye, en la revisión realizada, una copia de la
  atribución completa de cada colaborador ni un registro de fecha/exportación,
  consulta Overpass ni recorte exacto usado para el `world.json` actual.
- **GoDominicanRepublic:** la ficha local actual para Zona Colonial usa como referencia
  `https://www.godominicanrepublic.com/destinations/santo-domingo/`, pero parafrasea
  sin establecer coordenadas ni permiso de reutilización. La ficha señala que la página
  no muestra una licencia abierta y que no deben reutilizarse texto o imágenes.
- **Three.js:** `MIT`, registrado en `CREDITS.md` y en los créditos visibles.
- **Overpass:** los resultados son derivados de datos OSM y heredan las obligaciones
  de atribución y licencia. El uso de servicios públicos no implica licencia propia
  independiente ni disponibilidad garantizada.
- **Nombres y archivos originales:** personajes, nombres, comercios y audio se declaran
  generados internamente, pero `CREDITS.md` sigue teniendo un marcador que pide
  completar recursos externos. No se encontraron en el alcance una licencia verificada
  para fotografías, modelos o fuentes tipográficas de terceros.
- Antes de añadir una fotografía, plano, modelo, mapa turístico, grabación o texto
  ajeno se debe registrar autor, URL original, licencia exacta, modificación realizada
  y permiso de uso comercial si aplica.

## Dependencias para ampliar la ciudad

1. **Datos y pipeline geográfico:** mantener exportaciones OSM con nombres, etiquetas,
   fechas, origen, bbox y licencia; considerar librerías de proyección/geom geográficas
   solo cuando el formato actual deje de ser suficiente.
2. **Herramientas de red y caché:** el generador necesita acceso a Overpass o una fuente
   OSM equivalente. Conviene cachear/exportar datos para que el juego no haga consultas
   en tiempo de ejecución y validar limites de uso.
3. **Dependencias actuales:** el proyecto solo declara `three@0.128.0` y `vite@^5.4.0`.
   No existe en `package.json` una dependencia geoespacial, de mapas, de rutas peatonales
   ni de carga/licencia. La ampliación puede empezar con datos JSON derivados y pruebas,
   sin añadir una librería hasta que una necesidad concreta lo exija.
4. **Geometría y navegación:** el grafo de tráfico necesita pasos topológicos y peatonales
   verificables. Para calles históricas y zonas reales también hacen falta datos de
   sentido, carril, ancho, escalones/accesibilidad, cruces, acera y topónimos.
5. **Contenido visual:** referencias autorizadas, preferiblemente con licencia compatible
   para OSM/ODbL o licencia clara del desarrollador, además de un proceso de atribución.
   No reutilizar marcas, fotografías, fachadas o textos solo porque sean de dominio público
   general o aparezcan en una web sin licencia visible.
6. **Pruebas:** validar conversión latitud/longitud, límites, altura, spawn libre,
   colisiones, rutas, interiores y posición de hitos. Comparar contra mapas o visitas
   reales sin inferir precisión de una sola captura.
7. **Plataforma:** para ampliar a Android puede requerirse Capacitor y pruebas físicas;
   para texturas/LOD se requiere medir GPU y memoria. Ambas son dependencias operativas,
   no están confirmadas por la configuración actual.

## Incertidumbres que deben quedar visibles

- No se puede demostrar que el recuadro actual cubra exactamente la Zona Colonial; los
  límites de entrada existen en `public/mundo.html`, pero no se verificaron aquí contra
  un mapa publicado ni contra coordenadas oficiales de cada lugar.
- No se puede asignar con seguridad una dirección o geometría específica a los hitos
  de la ficha local hasta verificar coordenadas y polígono en una fuente cartográfica
  compatible y con licencia adecuada.
- `Plaza Los Almendros` y `Solar La Loma` son nombres y diseños locales no comprobados
  como lugares reales.
- Las líneas de transporte no tienen ruta real ni horarios verificados en el alcance.
- La descripción «con calles reales» es válida solo en el sentido limitado de geometría
  derivada de OSM; no prueba que calles, fachadas, comercios o nombres específicos sean
  una representación precisa del entorno.

## Fuentes revisadas

- `src/world.js`
- `src/barrio.js`
- `src/tropicalLot.js`
- `src/transit.js`
- `public/world/world.json`
- `public/mundo.html`
- `CREDITS.md`
- `AUDITORIA.md`
- `AUDITORIA_OPERACION_CARIBE.md`
- `OPERACION_CARIBE_PROGRESS.md`
- `README.md`
- `package.json`
- `oficina/investigacion/zona-colonial-santo-domingo.md`
