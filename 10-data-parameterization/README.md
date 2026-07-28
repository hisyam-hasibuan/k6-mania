# 10 — Data Parameterization

## Tujuan

- Data berbeda per iterasi lewat `SharedArray`
- Profil restrictions QuickPizza di `data/profiles.json`
- `X-User-ID` berbeda per profil

## Cara Menjalankan

```bash
k6 run 10-data-parameterization/script.js
```

## Latihan

1. Tambah 2 profil baru di JSON
2. Pilih data pakai `__VU` bukan `__ITER`
3. Bonus: login `default`/`12345678` lalu `GET /api/tools` dengan Bearer token

## Lanjut

→ [11 — Scenarios](../11-scenarios/)
