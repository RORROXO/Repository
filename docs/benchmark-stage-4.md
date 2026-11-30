# Etapa 4 — Informe de rendimiento de la API REST

**Fecha:** 30 de noviembre de 2026

**Técnica seleccionada:** paginación para `GET /books` (Error #20)

**Alcance:** comparación entre la línea base de Stage 3 y la paginación de Stage 4, usando el mismo conjunto de datos de prueba con 10.000 libros.

## Resumen

La paginación redujo el p95 de JMeter para `GET /books` con concurrencia 50 de **2.391,4 ms** a **169,0 ms**, una **reducción del 92,9 %**. El intervalo de la línea base fue de 2.128,6–2.468,8 ms; el intervalo posterior al cambio fue de 151,5–174,9 ms. La mejora de la mediana, 2.222,4 ms, supera todo el rango de variación de la línea base, de 340,2 ms.

El tamaño de respuesta informado por JMeter bajó de 83.057 a 463 bytes por respuesta (99,4 %). Apache Bench midió una reducción del cuerpo comprimido de la respuesta de 82.888 a 330 bytes (99,6 %). Con concurrencia 50, la tasa de solicitudes de AB subió de 39,27 a 2.159,51 solicitudes/s y el p95 bajó de 1.885 a 58 ms.

La tasa de solicitudes de JMeter para `GET /books` con concurrencia 50 cambió en la dirección contraria: su mediana bajó de 5,28 a 2,88 solicitudes/s. JMeter recorre cuatro rutas en un mismo grupo de hilos, mientras que AB mide solo `/books`; ambos resultados se informan por separado y no se combinan. Las aplicaciones en segundo plano permanecieron abiertas durante las mediciones, y la carga varió entre repeticiones.

## Cambio y contrato de la API

`GET /books` ahora acepta `page` y `size`, con valores predeterminados de página 1 y 20 elementos. `size` está limitado al intervalo 1–100. La respuesta contiene `items`, `page`, `size` y el `total` completo; los registros se ordenan por ID. Una página posterior al último registro devuelve un arreglo `items` vacío y el mismo `total`. Los valores inválidos de página o tamaño devuelven HTTP 400. `GET /books/{id}` conserva su respuesta anterior.

`BookDao.listPage` aplica en SQLite el orden, el límite y el desplazamiento; `BookDao.count` obtiene el total. `BookService.listPage` valida los parámetros y devuelve un `Page<Book>`. El navegador solicita los primeros 100 elementos y usa `total` para mostrar el número de libros.

## Entorno

| Componente | Entorno medido |
|---|---|
| Sistema operativo | Windows NT 10.0, compilación 26200.9974; el registro informa Windows 10 Home Single Language, versión 25H2 |
| CPU | Intel Core i7-13700H de 13.ª generación; 20 procesadores lógicos |
| RAM | 16 GiB instalados |
| Java | Eclipse Temurin 26.0.2.1+1 |
| Gradle | 9.7.1 |
| Memoria de la aplicación (heap) | `-Xms512m -Xmx512m` |
| JMeter | 5.6.3, modo sin interfaz gráfica |
| Apache Bench | 2.3, paquete Apache HTTP Server 2.4.71 |
| Base de datos | SQLite `database-bench.db` |
| Datos iniciales | 10.000 libros, 1.000 miembros, 5.000 préstamos (1.000 vencidos), 1.000 reservas |

La aplicación se inició desde `installDist` con `DB_URL=jdbc:sqlite:database-bench.db`. Se usó un proceso de servidor nuevo para cada nivel de concurrencia; JMeter y AB se ejecutaron secuencialmente contra ese proceso. Se detuvo el proceso en segundo plano de Gradle antes de las mediciones. Se usó la misma imagen lógica de base de datos para la línea base y para la medición posterior; las rutas medidas solo leen sus datos.

## Método de medición

- Apache Bench: `-k -n 2000`, concurrencias 1, 10, 50 y 100, con la cabecera `Accept-Encoding: gzip`. Se descartó un calentamiento `-n 500 -c 10`.
- JMeter: `docs/bench/library.jmx`, programador de 60 segundos, ciclo infinito, cuatro solicitudes REST configuradas y el CSV de IDs de libros. Se descartó un calentamiento por nivel. Después se hicieron tres corridas medidas.
- Los procesos del servidor se reiniciaron entre niveles de concurrencia. JMeter y AB nunca se ejecutaron al mismo tiempo.
- Las tablas muestran la mediana de las tres corridas medidas, seguida por el mínimo y el máximo. Los bytes de JMeter corresponden al promedio por corrida del valor `bytes` en el JTL; `Document Length` de AB corresponde al cuerpo comprimido de la respuesta. Las variaciones de bytes se comparan dentro de cada herramienta.
- El plan de JMeter usa por defecto una rampa de cero segundos. Con c=100, el inicio simultáneo produjo repetidamente errores `Connection refused`. Para obtener tres corridas sin errores, tanto la línea base como la medición posterior con c=100 usaron una rampa de 5 segundos. La cantidad activa de hilos siguió siendo 100. Los demás niveles de concurrencia usaron una rampa de cero segundos. Los intentos iniciales con c=100 y rampa cero, y los intentos de AB sin la cabecera gzip requerida, se excluyeron; no forman parte de las corridas medidas.

### JMeter — `GET /books`

| Concurrencia | Solicitudes/s, mediana [mín–máx] | p50 ms | p95 ms | p99 ms | Bytes/respuesta | Errores |
|---:|---:|---:|---:|---:|---:|---:|
| 1 línea base | 9.51 [1.65–11.27] | 18 [18–113] | 21 [20–149] | 104.20 [24.24–161] | 83,057 [83,057–83,057] | 0% |
| 1 después | 10.28 [7.48–11.70] | 1 [1–1] | 2 [2–3] | 4 [3–4] | 463 [463–463] | 0% |
| 10 línea base | 6.50 [4.63–6.58] | 346.50 [333–405] | 445.45 [412–1,246] | 489.99 [443.16–1,602] | 83,057 [83,057–83,057] | 0% |
| 10 después | 3.48 [2.14–3.81] | 3 [2–13] | 34 [25–34.60] | 34.48 [34–46.46] | 463 [463–463] | 0% |
| 50 línea base | 5.28 [4.90–5.57] | 1,731 [1,723–1,862.50] | 2,391.40 [2,128.60–2,468.80] | 2,566.55 [2,517.35–2,751.72] | 83,057 [83,057–83,057] | 0% |
| 50 después | 2.88 [2.70–3.45] | 43 [35–46.50] | 169 [151.50–174.90] | 246.91 [221.71–261.55] | 463 [463–463] | 0% |
| 100 línea base | 2.88 [1.55–4.92] | 5,164 [4,615–11,439.50] | 15,326.95 [5,935.40–15,820] | 16,660.04 [6,730.78–16,909.36] | 83,057 [83,057–83,057] | 0% |
| 100 después | 3.06 [2.96–3.10] | 53 [52–58] | 245.20 [233.40–321.10] | 469.60 [425.89–493.18] | 463 [463–463] | 0% |

### Apache Bench — `GET /books`

| Concurrencia | Solicitudes/s, mediana [mín–máx] | p50 ms | p95 ms | p99 ms | Bytes del cuerpo | Solicitudes fallidas |
|---:|---:|---:|---:|---:|---:|---:|
| 1 línea base | 56.38 [56.27–56.52] | 17 [17–18] | 19 [19–19] | 20 [20–21] | 82,888 [82,888–82,888] | 0 |
| 1 después | 540.15 [533.73–620.78] | 2 [2–2] | 3 [3–4] | 4 [3–5] | 330 [330–330] | 0 |
| 10 línea base | 46.13 [45.84–46.69] | 217 [214–219] | 278 [275–280] | 301 [295–309] | 82,888 [82,888–82,888] | 0 |
| 10 después | 2,155.08 [1,941.88–2,232.25] | 4 [3–4] | 14 [12–17] | 23 [17–30] | 330 [330–330] | 0 |
| 50 línea base | 39.27 [38.41–39.31] | 1,229 [1,207–1,239] | 1,885 [1,786–1,926] | 2,098 [1,994–2,152] | 82,888 [82,888–82,888] | 0 |
| 50 después | 2,159.51 [1,589.26–2,358.47] | 19 [18–19] | 58 [50–128] | 83 [70–217] | 330 [330–330] | 0 |
| 100 línea base | 17.96 [13.27–36.75] | 3,437 [2,630–8,159] | 11,282 [3,621–13,111] | 12,467 [3,968–14,465] | 82,888 [82,888–82,888] | 0 |
| 100 después | 1,841.16 [1,389.87–1,880.17] | 43 [36–43] | 180 [127–185] | 330 [179–522] | 330 [330–330] | 0 |

## Gráficos

Los gráficos muestran las medianas de las filas de JMeter para `GET /books`. El gráfico del p95 usa un eje vertical logarítmico.

![Tasa de solicitudes de JMeter para GET /books según la concurrencia](bench/charts/throughput.svg)

![p95 de JMeter para GET /books según la concurrencia](bench/charts/p95.svg)

## Interpretación y errores de Stage 4

Con c=50, la reducción del p95 es del 92,9 %, muy por encima del objetivo del 20 % y mayor que la variación observada en la línea base. La paginación también redujo los bytes de respuesta en más de un 99 % en ambas herramientas. La prueba específica de AB confirma que la ruta, medida por separado, puede atender muchas más solicitudes después de la paginación. La tasa de solicitudes de JMeter para esta ruta bajó con c=50 mientras mejoraban la latencia y el tamaño de la respuesta; como su grupo de hilos recorre cuatro rutas, se conserva esta tasa como contexto y no se presenta como una mejora.

| Error | Estado en Stage 4 |
|---|---|
| #19 — No hay línea base de rendimiento | Cerrado: se conservaron las corridas antes y después, los paneles, los JTL originales y las salidas de AB. |
| #20 — Conjunto de resultados sin límite | Cerrado: `/books` usa paginación y `BookPaginationTest` verifica el orden, los totales, las páginas vacías y los límites inválidos. |
| #21 — Sin compresión de respuesta | No estaba presente en la línea base de Stage 3: ya se devolvía `Content-Encoding: gzip`. En Stage 4 no se aplicó una técnica de compresión. |
| #22 — Sin caché de lectura | Sigue abierto para una etapa futura; no se implementó caché. |

La paginación fue la única técnica de rendimiento implementada en Stage 4. El trabajo de caché de lectura queda pendiente.

## Verificación y evidencias

Pasaron `./gradlew build`, `./gradlew test` y `./gradlew test --tests cl.ucn.disc.arqsist.library.BookPaginationTest`. `./gradlew seedBench` creó la base de datos y el CSV de la prueba de rendimiento; `./gradlew installDist` y `./gradlew --stop` finalizaron correctamente. Una comprobación de la API REST confirmó la página 1/tamaño 20 predeterminados, la página 2/tamaño 7 con IDs 8–14, una página 101 vacía con total 10.000, la respuesta sin cambios de `/books/1` y HTTP 400 para valores inválidos de página o tamaño.

Los JTL originales de JMeter, los paneles, las salidas de AB, los registros del servidor y los calentamientos están en `docs/bench/baseline/` y `docs/bench/after/`. El plan está en `docs/bench/library.jmx`; su CSV, en `docs/bench/book-ids.csv`.

## Limitaciones

Otras aplicaciones de escritorio permanecieron abiertas para preservar el trabajo actual del usuario. La línea base presenta variación entre corridas, especialmente con c=1 y c=100. Las mediciones de JMeter con c=100 usan la desviación documentada de rampa de 5 segundos; aun así, las tres corridas medidas tuvieron 0 % de errores. Las tasas de solicitudes de JMeter y AB no son directamente comparables: JMeter recorre cuatro rutas y AB solicita únicamente `/books`.
