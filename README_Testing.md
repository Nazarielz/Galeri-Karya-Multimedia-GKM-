# DOKUMENTASI PENGUJIAN DAN CODE COVERAGE GKM

## 1. Pendahuluan

Dokumentasi ini berisi hasil pengujian sistem Galeri Karya Multimedia (GKM) berbasis AI dan Blockchain. Pengujian dilakukan untuk memastikan fungsi backend dan smart contract berjalan sesuai kebutuhan sistem.

## 2. Smart Contract Testing

Pengujian smart contract dilakukan menggunakan Hardhat untuk memeriksa fungsi dan aturan pada kontrak GaleriKarya.

**Hasil Pengujian:**

- Total pengujian: 21
- Status: 21 passing

**Perintah pengujian:**

```powershell
npx hardhat test
```

## 3. Smart Contract Code Coverage

Code coverage digunakan untuk mengetahui seberapa banyak kode smart contract yang telah tercakup dalam pengujian otomatis.

Pengujian coverage dijalankan menggunakan perintah:

```powershell
npx hardhat coverage
```

**Hasil Coverage:**

| Metrik     | Persentase |
| ---------- | ---------: |
| Statements |     92,86% |
| Branches   |     90,63% |
| Functions  |     87,50% |
| Lines      |     95,65% |

Laporan lengkap tersedia pada folder `Coverage/` dalam file `index.html` beserta file pendukungnya.

## 4. Backend Testing

Pengujian backend dilakukan menggunakan Pytest untuk memeriksa fungsi dan endpoint pada layanan FastAPI.

**Hasil Pengujian:**

- Total pengujian: 12
- Status: 12 passed

**Perintah pengujian:**

```powershell
pytest -v
```

## 5. Daftar Bukti Pengujian

Folder ini menyertakan:

1. Screenshot hasil Smart Contract Testing.
2. Screenshot hasil Smart Contract Code Coverage.
3. Laporan HTML Code Coverage.
4. Screenshot hasil Backend Testing.

## 6. Kesimpulan

Berdasarkan hasil pengujian, seluruh 21 pengujian smart contract dan 12 pengujian backend berhasil dijalankan. Hasil code coverage smart contract juga menunjukkan bahwa seluruh metrik mencapai lebih dari 80%.

Dokumentasi ini menjadi bukti pengujian fungsional dan cakupan kode pada proyek Galeri Karya Multimedia.
