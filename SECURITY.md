# Keamanan untuk repo publik

Checklist singkat sebelum `git push` ke remote publik.

## Aman di-commit

| Isi | Status |
|-----|--------|
| Materi markdown & script latihan | OK |
| Kredensial demo publik QuickPizza (`default` / `12345678`) | OK — dari [docs Grafana](https://grafana.com/docs/k6/latest/examples/get-started-with-k6/test-for-functional-behavior/), dilabeli di kode |
| Template `12-final-project/REPORT.md` (kosong) | OK |
| `.env.example` | OK |

## Jangan di-commit

- File `.env` / secret pribadi / token staging internal
- Hasil run: `results.json`, `*.har`, summary k6
- Laporan peserta yang sudah diisi (pakai `REPORT.local.md` — sudah di-ignore)
- Path mesin lokal, email pribadi, kredensial API kantor
- Screenshot yang menampilkan data internal

Lihat [`.gitignore`](./.gitignore).

## Tips peserta

```bash
# Override tanpa mengedit kode
k6 run -e BASE_URL=https://quickpizza.grafana.com 03-first-script/script.js

# Jangan hardcode token/password AUT internal di script yang di-push
```

Jika mengarahkan workshop ke API staging milik perusahaan: simpan URL & secret di `.env` lokal saja, atau documentasikan tanpa nilai rahasia.
