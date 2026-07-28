# 07 — VUs & Stages (Load Profile)

## Tujuan

- Ramp-up → steady → ramp-down di QuickPizza
- Demo spike ringan

## Cara Menjalankan

```bash
k6 run 07-vus-and-stages/script.js
k6 run 07-vus-and-stages/spike.js
```

Public QuickPizza: jaga VU kecil. Stress besar → lokal (`AUT.md`).

## Latihan

1. Steady `2m` @ 5 VU
2. Bandingkan load vs spike summary
3. Catat kapan latency naik

## Lanjut

→ [08 — Think Time & Sleep](../08-think-time/)
