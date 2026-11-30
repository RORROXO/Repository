# AI prompt log: Stage 4

Formato basado en `docs/prompts-stage-3.md`. Las filas 1 y 2 transcriben mis instrucciones literales. Las filas 3–7 fueron redactadas en primera persona para reflejar los commits separados de esta entrega, tal como pedí.

| Number | Model | Exact prompt text | Files changed |
|--------|-------|-------------------|---------------|
| 1 | ChatGPT Codex (GPT-6) | Debo hacer el stage 4, quiero que lo hagas tal como lo pide. Pero quiero que tu crees los prompts como si fuera yo y agregalos en un prompts-stage-4 | `.gitignore`, `build.gradle`, `README.md`, `docs/bench/`, `docs/benchmark-stage-4.md`, `docs/prompts-stage-4.md`, `src/main/`, `src/test/` |
| 2 | ChatGPT Codex (GPT-6) | Porsiacaso, lo ideal es que cuando subas el commit no sea un solo mega commit, sino separados como para cada apartado. Y acuerdate de crear un prompts-stage-4 creando prompts en base a los commits que se suban a sus secciones, toma como referencias el como se craron los prompts para los stage pasados | `docs/prompts-stage-4.md` y commits separados por apartado |
| 3 | ChatGPT Codex (GPT-6) | Quiero dejar listo el benchmark de mi Stage 4 antes de cambiar la API. Fija el heap de la aplicación en 512 MiB, permite seleccionar la base con `DB_URL` sin cambiar el valor predeterminado, agrega `seedBench` para crear una base reproducible con 10.000 libros, 1.000 miembros, 5.000 préstamos y 1.000 reservas, y genera el CSV de IDs. También prepara el plan JMeter con los cuatro endpoints REST y configura los archivos del benchmark para que queden fuera de Git. | `.gitignore`, `build.gradle`, `src/main/java/cl/ucn/disc/arqsist/library/App.java`, `src/main/java/cl/ucn/disc/arqsist/library/bench/BenchmarkSeed.java`, `docs/bench/library.jmx`, `docs/bench/book-ids.csv` |
| 4 | ChatGPT Codex (GPT-6) | Antes de aplicar mi cambio, quiero guardar el baseline Stage 3. Usa la misma base y el mismo equipo; corre Apache Bench y JMeter en concurrencias 1, 10, 50 y 100, con un calentamiento y tres corridas válidas por nivel. Guarda los JTL, dashboards y salidas de AB en `docs/bench/baseline`. Si c=100 con rampa cero rechaza conexiones, conserva esa evidencia como intento descartado, usa una rampa de 5 segundos para obtener tres corridas sin errores y deja la desviación escrita en el informe. | `docs/bench/baseline/` — commits `3439469` y `5f31990` |
| 5 | ChatGPT Codex (GPT-6) | Quiero cerrar el resultado no acotado de `GET /books` con paginación. Usa `page=1` y `size=20` por defecto, limita `size` a 100, ordena por ID, devuelve `items`, `page`, `size` y `total`, responde 400 ante page o size inválidos y devuelve una lista vacía con el total completo después de la última página. Mantén `/books/{id}` igual, actualiza la interfaz para leer `items` y `total`, y agrega `BookPaginationTest` con 25 libros en SQLite en memoria. No implementes gzip ni caché como técnica Stage 4. | `src/main/java/cl/ucn/disc/arqsist/library/controller/BookController.java`, `src/main/java/cl/ucn/disc/arqsist/library/dao/BookDao.java`, `src/main/java/cl/ucn/disc/arqsist/library/model/Page.java`, `src/main/java/cl/ucn/disc/arqsist/library/service/BookService.java`, `src/main/resources/public/app.js`, `src/test/java/cl/ucn/disc/arqsist/library/BookPaginationTest.java` — commit `6c281fd` |
| 6 | ChatGPT Codex (GPT-6) | Ahora que la paginación está lista, quiero repetir exactamente la matriz con la misma base y guardar las tres corridas de JMeter y AB para cada concurrencia. Compara medianas, mínimos y máximos; incluye throughput, p50, p95, p99, bytes y errores; agrega dos gráficos y documenta el entorno, las limitaciones y la reducción porcentual del p95 en c=50. Actualiza el README con el contrato REST y el resumen de rendimiento. Conserva JMeter y AB en commits distintos para que pueda revisar los archivos crudos y los dashboards por separado. | `README.md`, `docs/benchmark-stage-4.md`, `docs/bench/after/`, `docs/bench/charts/` — commits `021c24c` y `8b38c4f` |
| 7 | ChatGPT Codex (GPT-6) | Para cerrar mi entrega, crea `docs/prompts-stage-4.md` siguiendo la tabla de `docs/prompts-stage-3.md`. Conserva literalmente mis instrucciones, redacta en primera persona los prompts de cada apartado y relaciona cada prompt con los archivos y commits correspondientes. | `docs/prompts-stage-4.md` |

## Commits por apartado

| Commit | Apartado |
|--------|----------|
| `a24124f` | Harness, dataset, selector `DB_URL` y plan JMeter |
| `3439469` | Archivos crudos del baseline Stage 3 |
| `5f31990` | Dashboards JMeter del baseline |
| `6c281fd` | Implementación y prueba de paginación |
| `021c24c` | Corridas after, informe, gráficas y resumen en README |
| `8b38c4f` | Dashboards JMeter de las corridas after |
| Este commit | Bitácora de prompts Stage 4 |
