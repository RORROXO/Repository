# Stage 4 — REST API performance report

**Date:** 30 November 2026
**Selected technique:** pagination for `GET /books` (Error #20)
**Scope:** Stage 3 baseline versus Stage 4 pagination, using the same 10,000-book benchmark dataset.

## Summary

Pagination reduced the JMeter p95 for `GET /books` at concurrency 50 from **2,391.4 ms** to **169.0 ms**, a **92.9% reduction**. The baseline run range was 2,128.6–2,468.8 ms; the after range was 151.5–174.9 ms. The median improvement of 2,222.4 ms exceeds the full 340.2 ms baseline spread.

The response size reported by JMeter fell from 83,057 to 463 bytes per response (99.4%). Apache Bench measured the compressed response body falling from 82,888 to 330 bytes (99.6%). At concurrency 50, AB throughput rose from 39.27 to 2,159.51 requests/s and p95 fell from 1,885 to 58 ms.

JMeter's `GET /books` throughput at concurrency 50 moved in the other direction: its median fell from 5.28 to 2.88 requests/s. JMeter cycles through four endpoints in one thread group, while AB measures only `/books`; both measurements are reported without combining them. Background applications remained open during the runs, and load varied between repetitions.

## Change and API contract

`GET /books` now accepts `page` and `size`, defaulting to page 1 and 20 items. `size` is limited to 1–100. The response has `items`, `page`, `size`, and the full `total`; rows are ordered by ID. A page beyond the last row returns an empty `items` array and the same `total`. Invalid page or size values return HTTP 400. `GET /books/{id}` keeps its existing response.

`BookDao.listPage` applies ordering, limit, and offset in SQLite, and `BookDao.count` obtains the total. `BookService.listPage` validates the parameters and returns a `Page<Book>`. The browser requests the first 100 items and uses `total` for its book count.

## Environment

| Component | Measured environment |
|---|---|
| OS | Windows NT 10.0, build 26200.9974; registry reports Windows 10 Home Single Language, DisplayVersion 25H2 |
| CPU | 13th Gen Intel Core i7-13700H; 20 logical processors |
| RAM | 16 GiB installed |
| Java | Eclipse Temurin 26.0.2.1+1 |
| Gradle | 9.7.1 |
| Application heap | `-Xms512m -Xmx512m` |
| JMeter | 5.6.3, non-GUI mode |
| Apache Bench | 2.3, Apache HTTP Server 2.4.71 package |
| Database | SQLite `database-bench.db` |
| Seed | 10,000 books, 1,000 members, 5,000 loans (1,000 overdue), 1,000 reservations |

The application was started from `installDist` with `DB_URL=jdbc:sqlite:database-bench.db`. A fresh server process was used for each concurrency level; JMeter and AB ran sequentially against that process. The Gradle daemon was stopped before measured runs. The same logical database image was used for baseline and after; the measured endpoints only read it.

## Measurement method

- Apache Bench: `-k -n 2000`, concurrency 1, 10, 50, and 100, with `Accept-Encoding: gzip`. One `-n 500 -c 10` warm-up was discarded.
- JMeter: `docs/bench/library.jmx`, 60-second scheduler, infinite loop, four REST samplers, and the seeded book-ID CSV. One warm-up per level was discarded. Three measured runs followed.
- Server processes were restarted between concurrency levels. JMeter and AB were never run at the same time.
- The tables show the median of the three measured runs, followed by the minimum and maximum. JMeter bytes are the per-run average `bytes` value from the JTL; AB `Document Length` is the compressed response body. Compare byte changes within each tool.
- The JMeter plan defaults to a zero-second ramp. At c=100, all-at-once startup repeatedly produced `Connection refused` errors. To obtain three zero-error runs, both baseline and after c=100 used a 5-second ramp. The active thread count remained 100. All other concurrency levels used a zero-second ramp. Initial zero-ramp c=100 attempts and AB attempts without the required gzip header were excluded; they are not part of the measured runs.

### JMeter — `GET /books`

| Concurrency | RPS, median [min–max] | p50 ms | p95 ms | p99 ms | Bytes/response | Errors |
|---:|---:|---:|---:|---:|---:|---:|
| 1 baseline | 9.51 [1.65–11.27] | 18 [18–113] | 21 [20–149] | 104.20 [24.24–161] | 83,057 [83,057–83,057] | 0% |
| 1 after | 10.28 [7.48–11.70] | 1 [1–1] | 2 [2–3] | 4 [3–4] | 463 [463–463] | 0% |
| 10 baseline | 6.50 [4.63–6.58] | 346.50 [333–405] | 445.45 [412–1,246] | 489.99 [443.16–1,602] | 83,057 [83,057–83,057] | 0% |
| 10 after | 3.48 [2.14–3.81] | 3 [2–13] | 34 [25–34.60] | 34.48 [34–46.46] | 463 [463–463] | 0% |
| 50 baseline | 5.28 [4.90–5.57] | 1,731 [1,723–1,862.50] | 2,391.40 [2,128.60–2,468.80] | 2,566.55 [2,517.35–2,751.72] | 83,057 [83,057–83,057] | 0% |
| 50 after | 2.88 [2.70–3.45] | 43 [35–46.50] | 169 [151.50–174.90] | 246.91 [221.71–261.55] | 463 [463–463] | 0% |
| 100 baseline | 2.88 [1.55–4.92] | 5,164 [4,615–11,439.50] | 15,326.95 [5,935.40–15,820] | 16,660.04 [6,730.78–16,909.36] | 83,057 [83,057–83,057] | 0% |
| 100 after | 3.06 [2.96–3.10] | 53 [52–58] | 245.20 [233.40–321.10] | 469.60 [425.89–493.18] | 463 [463–463] | 0% |

### Apache Bench — `GET /books`

| Concurrency | RPS, median [min–max] | p50 ms | p95 ms | p99 ms | Body bytes | Failed requests |
|---:|---:|---:|---:|---:|---:|---:|
| 1 baseline | 56.38 [56.27–56.52] | 17 [17–18] | 19 [19–19] | 20 [20–21] | 82,888 [82,888–82,888] | 0 |
| 1 after | 540.15 [533.73–620.78] | 2 [2–2] | 3 [3–4] | 4 [3–5] | 330 [330–330] | 0 |
| 10 baseline | 46.13 [45.84–46.69] | 217 [214–219] | 278 [275–280] | 301 [295–309] | 82,888 [82,888–82,888] | 0 |
| 10 after | 2,155.08 [1,941.88–2,232.25] | 4 [3–4] | 14 [12–17] | 23 [17–30] | 330 [330–330] | 0 |
| 50 baseline | 39.27 [38.41–39.31] | 1,229 [1,207–1,239] | 1,885 [1,786–1,926] | 2,098 [1,994–2,152] | 82,888 [82,888–82,888] | 0 |
| 50 after | 2,159.51 [1,589.26–2,358.47] | 19 [18–19] | 58 [50–128] | 83 [70–217] | 330 [330–330] | 0 |
| 100 baseline | 17.96 [13.27–36.75] | 3,437 [2,630–8,159] | 11,282 [3,621–13,111] | 12,467 [3,968–14,465] | 82,888 [82,888–82,888] | 0 |
| 100 after | 1,841.16 [1,389.87–1,880.17] | 43 [36–43] | 180 [127–185] | 330 [179–522] | 330 [330–330] | 0 |

## Charts

The charts show the medians from the JMeter `GET /books` rows. The p95 chart uses a logarithmic y-axis.

![JMeter GET /books throughput by concurrency](bench/charts/throughput.svg)

![JMeter GET /books p95 by concurrency](bench/charts/p95.svg)

## Interpretation and Stage 4 errors

At c=50, the p95 reduction is 92.9%, well above the 20% target and larger than the observed baseline spread. Pagination also reduced response bytes by over 99% in both tools. The dedicated AB test confirms that the single endpoint can serve many more requests after pagination. JMeter throughput for this sampler fell at c=50 while its latency and bytes improved; its thread group cycles through four endpoints, so the throughput values are retained as context rather than described as an improvement.

| Error | Stage 4 status |
|---|---|
| #19 — No performance baseline | Closed: baseline and after runs, dashboards, raw JTL and AB output are retained. |
| #20 — Unbounded result set | Closed: `/books` is paginated and `BookPaginationTest` covers ordering, totals, empty pages, and invalid limits. |
| #21 — No response compression | Not present at the Stage 3 baseline: `Content-Encoding: gzip` was already returned. No compression technique was applied in Stage 4. |
| #22 — No read cache | Open for a future stage; no cache was implemented. |

Only pagination was implemented as the Stage 4 performance technique. The other read-cache work remains open.

## Verification and evidence

`./gradlew build`, `./gradlew test`, and `./gradlew test --tests cl.ucn.disc.arqsist.library.BookPaginationTest` passed. `./gradlew seedBench` created the benchmark database and CSV; `./gradlew installDist` and `./gradlew --stop` completed. A REST smoke check confirmed default page 1/size 20, page 2/size 7 with IDs 8–14, an empty page 101 with total 10,000, an unchanged `/books/1` response, and HTTP 400 for invalid page/size values.

Raw JMeter JTLs, dashboards, AB output, server logs, and warm-ups are in `docs/bench/baseline/` and `docs/bench/after/`. The plan is `docs/bench/library.jmx`; its CSV is `docs/bench/book-ids.csv`.

## Limitations

Other desktop applications remained open to preserve the user's current work. The baseline has noticeable run-to-run variation, especially for c=1 and c=100. The c=100 JMeter measurements use the documented 5-second ramp deviation; all three measured runs still had 0% errors. The JMeter and AB request rates are not directly comparable because one cycles through four endpoints and the other requests only `/books`.
