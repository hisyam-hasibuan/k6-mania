# k6 Cheatsheet (Pemula)

## Install & Run

```bash
k6 version
k6 run script.js
k6 run --vus 10 --duration 30s script.js
k6 run -e BASE_URL=https://quickpizza.grafana.com script.js
k6 run --out json=results.json script.js
```

## Skeleton Script (QuickPizza + auth)

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';
import {
  BASE_URL,
  login,
  pizzaHeaders,
  defaultRestrictions,
} from './lib/quickpizza.js';

export const options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '1m', target: 10 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'], // longgar jika AUT publik
    checks: ['rate>0.99'],
  },
};

export function setup() {
  return { token: login() }; // default / 12345678
}

export default function (data) {
  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify(defaultRestrictions),
    { headers: pizzaHeaders(data.token) }
  );
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(1);
}
```

## Auth cepat

```text
POST /api/users/token/login
username: default
password: 12345678

Header: Authorization: Bearer <token>
```

Tanpa token di public QuickPizza → **401 authentication failed**.

## HTTP Cepat

```javascript
http.post(url, JSON.stringify(body), { headers });
http.get(url, { headers });
res.status;
res.json('pizza.name');
res.timings.duration;
```

## Checks & Thresholds

```javascript
check(res, {
  'status 200': (r) => r.status === 200,
});

thresholds: {
  http_req_failed: ['rate<0.01'],
  http_req_duration: ['p(95)<1500'],
  checks: ['rate>0.99'],
}
```

## Data & Env

```javascript
import { SharedArray } from 'k6/data';
const data = new SharedArray('d', () => JSON.parse(open('./data.json')));
const item = data[__ITER % data.length];
const base = __ENV.BASE_URL || 'https://quickpizza.grafana.com';
```

## Custom Metrics

```javascript
import { Counter, Rate, Trend } from 'k6/metrics';
const ok = new Rate('business_ok');
ok.add(true);
```

## Built-in Metrics yang Sering Dibaca

| Metric | Arti |
|--------|------|
| `http_reqs` | total request |
| `http_req_duration` | latency |
| `http_req_failed` | error rate |
| `iterations` | loop selesai |
| `vus` / `vus_max` | virtual users |

## Keputusan Cepat Jenis Test

| Butuh | Pakai |
|-------|-------|
| Script & app hidup? | Smoke (1 VU, singkat) |
| SLA peak hour? | Load + stages |
| Cari limit sistem? | Stress (naikkan terus) |
| Event mendadak? | Spike |
| Stabil berjam-jam? | Soak |
