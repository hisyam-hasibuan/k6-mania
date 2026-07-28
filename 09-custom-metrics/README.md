# 09 — Custom Metrics

## Tujuan

- Counter / Rate / Trend untuk KPI (pizza ordered, jumlah ingredients)
- Threshold pada custom metric

## Cara Menjalankan

```bash
k6 run 09-custom-metrics/script.js
```

Cari `pizzas_ordered`, `business_ok`, `pizza_duration`, `ingredients_count`.

## Latihan

1. Threshold: rata-rata ingredients > 2 (pakai Trend + analisis manual dulu)
2. Counter terpisah untuk request vegetarian
3. `business_ok: rate>0.99`

## Lanjut

→ [10 — Data Parameterization](../10-data-parameterization/)
