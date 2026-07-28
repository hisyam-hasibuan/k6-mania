# Application Under Test (AUT)

Workshop ini memakai **[QuickPizza](https://quickpizza.grafana.com/)** — demo app resmi Grafana untuk belajar k6.

Repo: https://github.com/grafana/quickpizza

## Base URL

```
https://quickpizza.grafana.com
```

## Auth (wajib di public)

Di `quickpizza.grafana.com`, hampir semua API butuh token — termasuk `POST /api/pizza` dan `GET /api/tools`.

Tanpa header auth → **401** `{"error":"authentication failed"}`.

### User demo (publik — bukan secret pribadi)

```text
username: default
password: 12345678
```

Sumber: [docs Grafana k6](https://grafana.com/docs/k6/latest/examples/get-started-with-k6/test-for-functional-behavior/).  
Boleh di-commit. Override lewat `-e QP_USERNAME` / `-e QP_PASSWORD` atau salin [`.env.example`](./.env.example) → `.env` (file `.env` di-ignore).

### Pola di script

```javascript
export function setup() {
  const res = http.post(`${BASE_URL}/api/users/token/login`, JSON.stringify({
    username: 'default',
    password: '12345678',
  }), { headers: { 'Content-Type': 'application/json' } });

  return { token: res.json('token') };
}

export default function (data) {
  http.post(`${BASE_URL}/api/pizza`, payload, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${data.token}`,
      'X-User-ID': '23423',
    },
  });
}
```

`setup()` jalan **sekali** sebelum VU mulai — cocok untuk materi pemula.

## Endpoint latihan

| Method | Path | Auth |
|--------|------|------|
| `POST` | `/api/users/token/login` | Tidak |
| `POST` | `/api/users` | Tidak (register) |
| `POST` | `/api/pizza` | Ya |
| `GET` | `/api/pizza/{id}` | Ya* |
| `GET` | `/api/tools` | Ya |
| `GET` | `/api/ingredients/{type}` | Ya |
| `POST` | `/api/ratings` | Ya |

\*tergantung deployment; di public, anggap perlu token.

Contoh body pizza:

```json
{
  "maxCaloriesPerSlice": 500,
  "mustBeVegetarian": false,
  "excludedIngredients": ["pepperoni"],
  "excludedTools": ["knife"],
  "maxNumberOfToppings": 6,
  "minNumberOfToppings": 2
}
```

## Aturan beban

- Public: small-scale (1–20 VU, singkat)
- Stress/spike besar → lokal:

```bash
docker run --rm -it -p 3333:3333 ghcr.io/grafana/quickpizza-local:latest
k6 run -e BASE_URL=http://localhost:3333 script.js
```

> Catatan: instance lokal kadang lebih longgar auth-nya; script workshop tetap login agar sama dengan public.
