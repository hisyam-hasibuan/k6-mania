# 05 — Checks (Assertions)

## Tujuan

- Validasi response `POST /api/pizza` dengan `check()`

## Cara Menjalankan

```bash
k6 run 05-checks/script.js
```

## Latihan

1. Check: `timings.duration < 1500`
2. Check: jumlah ingredients `>= 2`
3. Sengaja ubah expected status — lihat rate turun

## Lanjut

→ [06 — Thresholds](../06-thresholds/)
