# 04 — HTTP Requests

## Tujuan

- Beberapa request setelah login di `setup()`
- `POST /api/pizza`, `GET /api/tools`, `GET /api/pizza/{id}`

## Cara Menjalankan

```bash
k6 run 04-http-requests/script.js
```

## Latihan

1. Ubah restrictions
2. Ganti `X-User-ID`
3. Log jumlah ingredients
4. Coba `GET /api/ingredients/topping` dengan Bearer token

## Lanjut

→ [05 — Checks](../05-checks/)
