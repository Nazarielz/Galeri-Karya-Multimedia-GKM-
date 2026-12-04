# GALERI KARYA MULTIMEDIA BERBASIS AI DAN BLOCKCHAIN

**Proyek Akhir D4 Teknik Informatika Multimedia**  
**Politeknik Negeri Samarinda**

## 1. Deskripsi Proyek

Galeri Karya Multimedia (GKM) merupakan aplikasi galeri digital berbasis Artificial Intelligence (AI) dan Blockchain yang dikembangkan untuk mendukung pengunggahan, kurasi, penyimpanan, serta verifikasi karya multimedia dalam bentuk Non-Fungible Token (NFT).

Aplikasi ini mengintegrasikan teknologi AI untuk membantu klasifikasi dan pembuatan deskripsi karya, IPFS untuk penyimpanan berkas dan metadata, serta blockchain Ethereum untuk pencatatan kepemilikan dan verifikasi NFT.

GKM dikembangkan sebagai platform galeri dan pameran digital, bukan sebagai marketplace jual beli NFT.

## 2. Fitur Utama

- **Registrasi Kreator:** Pendaftaran kreator menggunakan wallet MetaMask.
- **Manajemen Kreator:** Admin melakukan pemeriksaan dan persetujuan pendaftaran kreator.
- **Unggah Karya:** Kreator dapat mengunggah karya multimedia.
- **Klasifikasi AI:** Sistem memberikan rekomendasi kategori menggunakan model MobileNetV2.
- **Perbandingan Model:** Implementasi dan evaluasi model CNN dan SVM.
- **Deskripsi AI:** Integrasi Gemini untuk membantu menghasilkan deskripsi karya.
- **Kurasi Karya:** Kurator dapat menyetujui atau menolak karya.
- **Penyimpanan IPFS:** Berkas karya dan metadata disimpan menggunakan Pinata IPFS.
- **Mint NFT:** Karya yang disetujui dapat diterbitkan menjadi NFT pada jaringan Sepolia.
- **Verifikasi NFT:** Pengguna dapat memeriksa informasi dan kepemilikan NFT.
- **Transfer NFT:** Pemilik token dapat mentransfer NFT ke wallet lain.

## 3. Teknologi yang Digunakan

| Komponen              | Teknologi                      |
| --------------------- | ------------------------------ |
| Frontend              | HTML, CSS, JavaScript, Vite    |
| Blockchain Library    | Ethers.js                      |
| Backend               | Python, FastAPI                |
| AI Classification     | MobileNetV2, SVM               |
| AI Description        | Google Gemini                  |
| Smart Contract        | Solidity, OpenZeppelin ERC-721 |
| Development Framework | Hardhat                        |
| Blockchain Network    | Ethereum Sepolia               |
| Wallet                | MetaMask                       |
| Decentralized Storage | Pinata IPFS                    |
| Database              | SQLite                         |

## 4. Struktur Direktori

```text
GKM/
├── frontend/
│   ├── index.html
│   ├── creator.html
│   ├── curator.html
│   ├── register.html
│   ├── artwork-detail.html
│   └── src/
│       ├── main.js
│       ├── creator.js
│       ├── curator.js
│       ├── register.js
│       ├── artwork-detail.js
│       ├── wallet.js
│       └── style.css
│
├── backend/
│   ├── app/
│   │   └── main.py
│   ├── ai/
│   ├── training/
│   └── requirements.txt
│
├── contracts/
│   └── GaleriKarya.sol
│
├── test/
├── scripts/
├── docs/
├── hardhat.config.js
└── README.md
```

_Struktur di atas merupakan gambaran utama. Beberapa berkas dan folder tambahan dapat tersedia sesuai implementasi proyek._

## 5. Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat telah memiliki:

- Windows 10/11.
- Node.js dan npm.
- Python 3.13.
- MetaMask Browser Extension.
- Browser Google Chrome atau browser berbasis Chromium.
- Koneksi internet.
- Akun dan akses API yang diperlukan untuk layanan Pinata dan Gemini.

## 6. Instalasi dan Konfigurasi

### 6.1 Clone Repository

```powershell
git clone URL_REPOSITORY
cd GKM
```

Ganti `URL_REPOSITORY` dengan alamat repositori GitHub proyek.

### 6.2 Konfigurasi Backend

Masuk ke direktori backend:

```powershell
cd backend
```

Buat virtual environment:

```powershell
py -3.13 -m venv .venv
```

Aktifkan virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Instal dependensi:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Buat file `.env` berdasarkan `.env.example`, kemudian isi konfigurasi yang diperlukan, seperti:

- Pinata JWT.
- Gemini API Key.
- Konfigurasi jaringan dan layanan backend lainnya.

Jalankan backend:

```powershell
uvicorn app.main:app --reload --port 8000
```

Backend secara default berjalan pada:

```text
http://127.0.0.1:8000
```

Dokumentasi API FastAPI dapat diakses melalui:

```text
http://127.0.0.1:8000/docs
```

### 6.3 Konfigurasi Frontend

Buka terminal baru dan masuk ke direktori frontend:

```powershell
cd frontend
```

Instal dependensi:

```powershell
npm install
```

Buat file `.env` berdasarkan `.env.example`.

Contoh konfigurasi frontend:

```env
VITE_BACKEND_URL=http://127.0.0.1:8000
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_CHAIN_MODE=sepolia
VITE_LOCAL_CHAIN_ID=31337
VITE_SEPOLIA_CHAIN_ID=11155111
VITE_CONTRACT_ADDRESS=0x394Ac71836071B20881F06F94420Ded35B7A853F
```

Sesuaikan konfigurasi lainnya dengan kebutuhan proyek.

Jalankan frontend:

```powershell
npm run dev
```

Aplikasi dapat diakses melalui alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://127.0.0.1:5173
```

## 7. Konfigurasi Blockchain

GKM menggunakan jaringan Ethereum Sepolia sebagai jaringan pengujian blockchain.

| Informasi        | Keterangan                                 |
| ---------------- | ------------------------------------------ |
| Network          | Ethereum Sepolia                           |
| Chain ID         | 11155111                                   |
| Token Standard   | ERC-721                                    |
| Smart Contract   | GaleriKarya                                |
| Contract Address | 0x394Ac71836071B20881F06F94420Ded35B7A853F |

Smart contract dapat diperiksa melalui Etherscan:

https://sepolia.etherscan.io/address/0x394Ac71836071B20881F06F94420Ded35B7A853F

Pengguna perlu menghubungkan MetaMask ke jaringan Sepolia untuk melakukan transaksi blockchain.

## 8. Pengujian Sistem

Pengujian dilakukan untuk memastikan fungsi aplikasi, smart contract, dan backend berjalan sesuai kebutuhan.

Hasil pengujian yang telah diperoleh:

### 8.1 Smart Contract Testing

- Total pengujian: 21.
- Status: Seluruh pengujian berhasil.
- Statement Coverage: 92,86%.
- Branch Coverage: 90,63%.
- Function Coverage: 87,50%.
- Line Coverage: 95,65%.

### 8.2 Backend Testing

- Total pengujian: 12.
- Status: Seluruh pengujian berhasil.

Pengujian mencakup fungsi utama sistem sesuai implementasi dan skenario pengujian proyek.

## 9. Alur Penggunaan Aplikasi

1. Pengunjung membuka halaman Explore.
2. Kreator melakukan registrasi dengan menghubungkan MetaMask.
3. Admin memeriksa dan menyetujui pendaftaran kreator.
4. Kreator masuk ke dashboard dan mengunggah karya.
5. Sistem memberikan rekomendasi klasifikasi AI dan deskripsi karya.
6. Berkas dan metadata disiapkan untuk penyimpanan IPFS.
7. Kurator memeriksa karya yang diajukan.
8. Karya yang disetujui diterbitkan menjadi NFT melalui smart contract.
9. NFT dapat diperiksa melalui halaman detail dan verifikasi.
10. Pemilik NFT dapat melakukan transfer ke wallet lain.

## 10. Keamanan

- Jangan membagikan seed phrase dan private key wallet.
- Jangan mengunggah file `.env` yang berisi API Key atau kredensial rahasia.
- Gunakan `.env.example` untuk memberikan contoh konfigurasi.
- Backend tidak menyimpan private key wallet pengguna untuk menandatangani transaksi NFT.
- Transaksi blockchain dilakukan melalui wallet pengguna menggunakan MetaMask.
- Gunakan aset dan wallet pengujian pada jaringan Sepolia.

## 11. Tim Pengembang

Proyek ini dikembangkan oleh kelompok mahasiswa D4 Teknik Informatika Multimedia Politeknik Negeri Samarinda.

| Nama                   | Kontribusi                                                            |
| ---------------------- | --------------------------------------------------------------------- |
| Nazariel Ahmad Fahrezi | Perancangan dan pengembangan sistem serta integrasi AI dan blockchain |
| Irfan Fadhil Maulana   | Pembuatan NFT original dan pengujian aplikasi                         |
| Nurhadiyah Az-Zahra    | Pembuatan karya NFT original dan pengujian fitur aplikasi             |
| Rahmat Dwi Wahyono     | Pengembangan fitur deskripsi karya menggunakan Gemini LLM             |

## 12. Informasi Tambahan

**Repository GitHub:**  
[Masukkan tautan repository]

**Aplikasi Online:**  
[Masukkan tautan aplikasi jika sudah tersedia]

**Dokumentasi Proyek:**  
Lihat folder dokumentasi dan laporan akhir proyek.

---

© 2026 Galeri Karya Multimedia (GKM)  
Proyek Akhir D4 Teknik Informatika Multimedia  
Politeknik Negeri Samarinda.
