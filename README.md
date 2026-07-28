# k6 Bootcamp — Performance Testing untuk Pemula

Workshop hands-on untuk belajar **performance testing** menggunakan [Grafana k6](https://k6.io/).

## Siapa materi ini untuk?

- QA / SDET yang baru mulai performance testing
- Backend / fullstack yang ingin uji API sendiri
- Siapa pun yang ingin paham konsep load, stress, dan soak test

## Prasyarat

- Dasar HTTP (GET, POST, status code)
- Dasar JavaScript (variabel, fungsi, object)
- Terminal / Command Prompt

## Struktur Materi

| # | Topik | File / Folder |
|---|--------|----------------|
| — | Pilih AUT (QuickPizza & alternatif) | [AUT.md](./AUT.md) |
| 01 | Pengenalan Performance Testing | [01-intro-performance-testing.md](./01-intro-performance-testing.md) |
| 02 | Install & Setup k6 | [02-install-k6.md](./02-install-k6.md) |
| 03 | Script Pertama | [03-first-script/](./03-first-script/) |
| 04 | HTTP Requests | [04-http-requests/](./04-http-requests/) |
| 05 | Checks (Assertions) | [05-checks/](./05-checks/) |
| 06 | Thresholds (SLA) | [06-thresholds/](./06-thresholds/) |
| 07 | VUs & Stages (Load Profile) | [07-vus-and-stages/](./07-vus-and-stages/) |
| 08 | Think Time & Sleep | [08-think-time/](./08-think-time/) |
| 09 | Custom Metrics | [09-custom-metrics/](./09-custom-metrics/) |
| 10 | Data Parameterization | [10-data-parameterization/](./10-data-parameterization/) |
| 11 | Scenarios | [11-scenarios/](./11-scenarios/) |
| 12 | Mini Project (Final) | [12-final-project/](./12-final-project/) |

## Cara Pakai

1. Baca materi berurutan dari `01` → `12`
2. Di setiap folder praktik, buka `README.md` lalu jalankan script-nya
3. Kerjakan **Latihan** di akhir tiap topik sebelum lanjut

```bash
# Contoh menjalankan script
k6 run 03-first-script/script.js
```

## Target API Latihan (AUT)

Default workshop: **[QuickPizza](https://quickpizza.grafana.com/)** — demo app resmi Grafana untuk k6.

Detail endpoint, aturan beban, dan cara jalan lokal (Docker): **[AUT.md](./AUT.md)**.

> Public QuickPizza untuk small-scale saja. Stress/spike besar → jalankan lokal.

## Durasi Estimasi Workshop

| Sesi | Materi | Durasi |
|------|--------|--------|
| Sesi 1 | 01–04 | ~1.5 jam |
| Sesi 2 | 05–08 | ~1.5 jam |
| Sesi 3 | 09–11 | ~1.5 jam |
| Sesi 4 | 12 (project) | ~1–2 jam |

## Hasil yang Diharapkan

Setelah selesai, peserta mampu:

- Menjelaskan perbedaan load / stress / soak test
- Menulis script k6 dari nol
- Memakai checks & thresholds
- Mendesain load profile (ramp-up, steady, ramp-down)
- Menjalankan skenario multi-VU dengan data dinamis
- Membuat laporan singkat hasil performance test

## Aman untuk share publik?

Repo ini disiapkan untuk GitHub/GitLab publik. Ringkasannya:

- Tidak ada path mesin, email pribadi, atau secret internal
- Login QuickPizza memakai **kredensial demo publik** Grafana (`default` / `12345678`) — bukan akun pribadi
- Output test, `.env`, dan laporan terisi di-ignore (lihat [`.gitignore`](./.gitignore) & [SECURITY.md](./SECURITY.md))

Sebelum push: pastikan tidak menambahkan URL/token staging kantor ke script.

Selamat belajar!
