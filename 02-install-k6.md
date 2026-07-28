# 02 — Install & Setup k6

## Tujuan

Setelah sesi ini, kamu bisa:

- Menginstall k6 di mesin lokal
- Menjalankan `k6 version`
- Menjalankan script k6 sederhana

## Install

### Windows (winget — direkomendasikan)

```powershell
winget install Grafana.k6
```

### Windows (Chocolatey)

```powershell
choco install k6
```

### macOS (Homebrew)

```bash
brew install k6
```

### Linux (Debian/Ubuntu)

```bash
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5B117694675298C751ACF76BEBBE83C3B59558A
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

### Docker (opsional)

```bash
docker pull grafana/k6
docker run --rm -i grafana/k6 run - <script.js
```

Dokumentasi resmi: https://grafana.com/docs/k6/latest/set-up/install-k6/

## Verifikasi Install

Buka terminal baru, lalu jalankan:

```bash
k6 version
```

Contoh output:

```
k6 v0.x.x (go1.x.x, windows/amd64)
```

Jika command tidak ditemukan:

- Restart terminal / IDE
- Pastikan PATH sudah memuat folder install k6
- Di Windows, coba buka PowerShell **baru** setelah `winget install`

## Perintah Dasar yang Sering Dipakai

```bash
# Jalankan script
k6 run script.js

# Override jumlah VU & durasi dari CLI
k6 run --vus 10 --duration 30s script.js

# Tampilkan summary lebih detail
k6 run --summary-trend-stats="avg,min,med,max,p(90),p(95),p(99)" script.js

# Simpan hasil ke JSON
k6 run --out json=results.json script.js
```

## Anatomi Script k6 (Preview)

```javascript
import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders, defaultRestrictions } from './lib/quickpizza.js';

export const options = {
  vus: 1,
  duration: '10s',
};

// Login sekali sebelum VU mulai (wajib di public QuickPizza)
export function setup() {
  return { token: login() }; // default / 12345678
}

export default function (data) {
  http.post(`${BASE_URL}/api/pizza`, JSON.stringify(defaultRestrictions), {
    headers: pizzaHeaders(data.token),
  });
  sleep(1);
}
```

| Bagian | Fungsi |
|--------|--------|
| `import` | Modul bawaan k6 + helper `lib/quickpizza.js` |
| `options` | Konfigurasi test (VU, durasi, stages, thresholds) |
| `setup()` | Jalan sekali: login dapat token |
| `default function` | Kode yang dijalankan berulang oleh setiap VU |

> Tanpa `Authorization: Bearer <token>`, public QuickPizza mengembalikan **401**.

## Smoke Test Pertama

```bash
k6 run 03-first-script/script.js
```

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `k6` tidak dikenali | Restart terminal; cek PATH |
| **401 authentication failed** | Pastikan ada `setup()` login + header Bearer |
| SSL / certificate error | Cek proxy/antivirus |
| Request timeout | Cek koneksi internet; naikkan timeout di script |
| Firewall perusahaan | Minta akses outbound ke domain target test |

## Checklist Sesi Ini

- [ ] `k6 version` berhasil
- [ ] Paham perintah `k6 run`
- [ ] Siap lanjut ke script pertama

## Latihan

1. Install k6 dan screenshot / catat output `k6 version`
2. Jalankan:

```bash
k6 run --vus 1 --duration 10s 03-first-script/script.js
```

> Atau lanjut langsung ke folder `03-first-script` setelah install.

3. Baca summary output: catat `http_reqs`, `http_req_duration`, dan `vus`

## Lanjut

→ [03 — Script Pertama](./03-first-script/)
