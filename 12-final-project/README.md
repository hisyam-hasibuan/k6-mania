# 12 — Mini Project (Final Workshop)

## Brief

Uji performa alur QuickPizza di **[quickpizza.grafana.com](https://quickpizza.grafana.com/)**.

**User journey:**

1. **Setup** — register + login (Bearer token)
2. **Recommend** — `POST /api/pizza` (profil dari `data/profiles.json`) — tanpa auth
3. **Tools** — `GET /api/tools` — **dengan** token
4. **Rate** — `POST /api/ratings` — dengan token

## Acceptance Criteria (SLA)

| Metrik | Target |
|--------|--------|
| Error rate | `< 2%` |
| Checks pass rate | `> 95%` |
| p95 duration | `< 2000ms` |
| `journey_ok` | `> 90%` |
| Stages + SharedArray + custom metrics | wajib |

## Cara Menjalankan

```bash
k6 run --vus 1 --duration 20s 12-final-project/script.js
k6 run 12-final-project/script.js
```

Isi hasil di [REPORT.md](./REPORT.md).  
Jika laporan berisi data internal, salin ke `REPORT.local.md` (file itu di-ignore git).

## Catatan auth

`GET /api/tools` dan `/api/ratings` akan **401** tanpa `Authorization: Bearer <token>`.  
Lihat [AUT.md](../AUT.md).
