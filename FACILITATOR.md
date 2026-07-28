# Panduan Fasilitator Workshop

Materi pendukung untuk instruktur / mentor.

## Setup Ruangan

- Pastikan peserta sudah install k6 **sebelum** sesi (kirim link `02-install-k6.md`)
- Cadangan: 1–2 laptop mentor jika ada masalah install
- Internet stabil (AUT default: [QuickPizza](https://quickpizza.grafana.com/) — lihat AUT.md)
- Tekankan: public hanya small-scale; stress/spike agresif pakai QuickPizza lokal (Docker)

## Alur Saran (1 hari, ~6 jam efektif)

| Waktu | Aktivitas |
|-------|-----------|
| 0:00–0:20 | Ice breaking + tujuan workshop |
| 0:20–0:50 | Materi 01 (konsep) + diskusi latihan |
| 0:50–1:10 | Install check + 03 first script |
| 1:10–1:50 | 04 HTTP + 05 Checks |
| 1:50–2:10 | Break |
| 2:10–3:00 | 06 Thresholds + 07 Stages (+ spike demo) |
| 3:00–3:40 | 08 Think time + 09 Metrics |
| 3:40–4:20 | 10 Data + 11 Scenarios |
| 4:20–4:30 | Break singkat |
| 4:30–5:45 | 12 Mini project |
| 5:45–6:00 | Share-out hasil + retrospektif |

## Tips Mengajar

- Demo dulu 2–3 menit, baru peserta praktek
- Paksa peserta **membaca summary** setiap run (jangan hanya “hijau/jalan”)
- Tanyakan: “Apa arti p95 di hasilmu?”
- Jika API publik lambat, longgarkan threshold sementara dan jelaskan alasannya

## Jawaban Diskusi Singkat (01)

1. Flash sale → **spike** (+ load untuk peak terencana, stress untuk cari limit)
2. Pantau `http_req_duration` p95 dan `http_req_failed` / checks rate
3. Load = beban sesuai kapasitas diharapkan; stress = dorong melewati batas sampai rusak

## Variasi Durasi

- **2 jam:** 01–06 saja + demo stages
- **Half-day:** sampai 09 + project dipersingkat
- **2 hari:** hari 1 sampai 08, hari 2 scenarios + project + presentasi

## Troubleshooting Cepat Peserta

| Gejala | Arahkan ke |
|--------|------------|
| k6 tidak ketemu | Restart terminal, cek PATH |
| Banyak timeout | Cek net / ganti target / naikkan sleep |
| Threshold selalu fail | Longgarkan dulu, bahas jaringan vs app |
| SharedArray path error | Pastikan `k6 run` dari folder yang benar |
