# 08 — Think Time & Sleep

## Tujuan

- Simulasi user minta beberapa rekomendasi pizza dengan think time
- Bandingkan throughput dengan vs tanpa sleep

## Cara Menjalankan

```bash
k6 run 08-think-time/script.js
k6 run 08-think-time/no-sleep.js
```

## Latihan

1. Bandingkan `http_reqs`
2. Think time 1–5 detik
3. Diskusikan kapan sleep boleh hampir nol

## Lanjut

→ [09 — Custom Metrics](../09-custom-metrics/)
