Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| Hydro.js (SSR compiler) | 8.24 | 0.84 | 52,059 | 50,670–54,824 | 2.05 | 56 | 26.2 | ✓ |
| Astro | 0.33 | 6.16 | 6,628 | 6,386–6,699 | 27.63 | 141 | 479.4 | ✓ |
| Next.js | 134.55 | 26.42 | 591 | 565–594 | 128.23 | 301 | 5,049.6 | ✓ |
| Qwik | 34.79 | 83.29 | 462 | 446–474 | 159.51 | 158 | 251.3 | ✓ |
| React Router (Remix) | 113.19 | 36.07 | 375 | 372–447 | 196.31 | 156 | 378.7 | ✓ |
