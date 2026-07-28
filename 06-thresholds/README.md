# 06 — Thresholds (SLA / Pass-Fail)

## Tujuan

- Menetapkan SLA (`thresholds`)
- Test gagal (exit ≠ 0) jika SLA tidak terpenuhi

## Catatan public AUT

Ke `quickpizza.grafana.com`, pakai threshold relatif longgar (mis. `p(95)<1500`).  
Untuk SLA ketat, lebih baik QuickPizza lokal.

## Cara Menjalankan

```bash
k6 run 06-thresholds/script.js
```

## Latihan

1. Longgarkan `p(95)` → `3000` (pass)
2. Perketat → `50` (fail)
3. Diskusikan kapan SLA ketat masuk akal

## Lanjut

→ [07 — VUs & Stages](../07-vus-and-stages/)
