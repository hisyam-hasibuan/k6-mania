# 03 — Script Pertama

## Tujuan

- Script k6 pertama ke QuickPizza
- Memahami `setup()` (login sekali) + `default function`

## Kenapa ada login?

Public QuickPizza mengembalikan **401** tanpa token — termasuk `/api/pizza`.  
Materi ini login dengan user demo:

```text
username: default
password: 12345678
```

Lihat [AUT.md](../AUT.md).

## Cara Menjalankan

```bash
k6 run 03-first-script/script.js
```

Harusnya log menampilkan nama pizza dan `http_req_failed` rendah  
(request login di `setup` + request pizza di loop).

## Latihan

1. Ubah `duration` / `vus`
2. Set `mustBeVegetarian: true`
3. Log `res.status` jika masih 401 — cek token

## Lanjut

→ [04 — HTTP Requests](../04-http-requests/)
