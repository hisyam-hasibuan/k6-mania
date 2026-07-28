# 01 — Pengenalan Performance Testing

## Apa itu Performance Testing?

Performance testing adalah pengujian untuk mengukur **seberapa cepat, stabil, dan scalable** sebuah sistem saat menerima beban tertentu.

Bukan untuk mencari bug fungsional (seperti unit/UI test), melainkan untuk menjawab:

- Berapa banyak user yang bisa dilayani sekaligus?
- Seberapa cepat response time di bawah beban?
- Di mana bottleneck-nya?
- Apakah sistem tetap stabil jika dijalankan lama?

## Jenis Performance Test

| Jenis | Tujuan | Ciri |
|-------|--------|------|
| **Load Test** | Validasi SLA di beban normal/peak | Beban sesuai ekspektasi production |
| **Stress Test** | Cari breaking point | Beban dinaikkan terus sampai gagal |
| **Spike Test** | Uji lonjakan mendadak | Traffic naik tajam lalu turun |
| **Soak / Endurance** | Cari memory leak & degradasi | Beban sedang, durasi panjang |
| **Smoke / Sanity** | Cek script & sistem hidup | Beban sangat kecil, singkat |

```
Load     :  ========
Stress   :  ============>>>> (naik terus)
Spike    :  ==^^^^==
Soak     :  ========== (lama)
Smoke    :  =
```

## Metrik yang Sering Dilihat

| Metrik | Arti | Contoh Target |
|--------|------|----------------|
| **Response Time / Latency** | Waktu sampai response diterima | p95 < 500ms |
| **Throughput (RPS)** | Request per detik | ≥ 100 RPS |
| **Error Rate** | Persentase request gagal | < 1% |
| **Virtual Users (VUs)** | User simultan yang disimulasikan | 50 VUs |
| **Percentile (p90, p95, p99)** | Nilai di mana X% request lebih cepat | p95 < 800ms |

### Kenapa Percentile, bukan Average?

Average mudah “dicurangi” oleh outlier. Percentile lebih jujur untuk SLA:

- **p95 < 500ms** artinya 95% request selesai di bawah 500ms
- Sisanya 5% boleh lebih lambat (tapi tetap pantau p99)

## Virtual Users (VU) vs Real Users

Di k6, **VU** adalah aktor virtual yang menjalankan script secara berulang.

Satu VU ≠ satu manusia nyata, tapi cukup mendekati pola traffic jika:

- Think time realistis
- Flow mengikuti user journey
- Data tidak selalu sama

## Kapan Melakukan Performance Test?

- Sebelum rilis fitur kritis (checkout, login, payment)
- Setelah perubahan infrastruktur (DB, cache, CDN)
- Secara rutin di CI untuk regresi performa
- Saat kapasitas planning (event besar, campaign)

## Tools Overview: Mengapa k6?

| Keunggulan k6 | Penjelasan |
|---------------|------------|
| Script JavaScript | Mudah dipelajari developer & QA |
| CLI-first | Cocok untuk CI/CD |
| Ringan & efisien | Bisa generate beban besar dari mesin kecil |
| Checks & Thresholds | Pass/fail otomatis berdasarkan SLA |
| Open source + Cloud | Lokal gratis, cloud opsional |

Alternatif lain: JMeter, Gatling, Locust, Artillery — masing-masing punya trade-off.

## Istilah yang Sering Muncul

- **Baseline** — hasil performa awal sebagai pembanding
- **Bottleneck** — bagian sistem yang membatasi performa
- **Ramp-up** — menaikkan VU secara bertahap
- **Ramp-down** — menurunkan VU secara bertahap
- **Warm-up** — periode awal sebelum pengukuran “serius”
- **SLA / SLO** — target performa yang disepakati
- **AUT** — Application Under Test (target yang diuji)

## AUT di Workshop Ini

Kita memakai **[QuickPizza](https://quickpizza.grafana.com/)** (demo Grafana) sebagai target latihan.

Detail & aturan beban: lihat [AUT.md](./AUT.md).

## Latihan (Diskusi)

Jawab singkat (boleh tulis di notes):

1. Tim kamu akan mengadakan flash sale. Jenis test apa yang paling relevan, dan kenapa?
2. SLA produk: “95% request harus < 800ms, error < 1%”. Metrik k6 apa yang akan kamu pantau?
3. Bedakan *load test* vs *stress test* dengan contoh sederhana (misalnya toko online).

## Lanjut

→ [02 — Install & Setup k6](./02-install-k6.md)
