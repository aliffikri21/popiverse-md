# Popiverse 3D — Mascot Deathmatch

Game multiplayer 3D berbasis web (*Three.js* + *Socket.IO*) di mana pemain mengendalikan maskot 3D melalui smartphone (*controller*) untuk saling mendorong lawan keluar dari pulau hingga terjatuh ke air.

## Fitur Utama
- **5 Maskot 3D Prosedural** ([public/mascots.js](public/mascots.js)):
  - **Ryuhi** (`ryuhi`)
  - **Milky** (`milky`)
  - **Mato** (`mato`)
  - **Suro** (`suro`)
  - **Boyo** (`boyo`)
- **Controller Smartphone** ([public/controller.html](public/controller.html)): Scan QR Code atau buka URL untuk memilih nama, warna, dan maskot, lalu kendalikan karakter secara *real-time*.
- **Mode Deathmatch**:
  - Leaderboard langsung di layar utama ([public/index.html](public/index.html)).
  - Pemain/bot pertama yang mencapai **3 eliminasi** memenangkan permainan (**Permainan Selesai**).
  - Tombol **Main Lagi** mereset semua karakter/bot dan otomatis me-refresh controller di HP.
- **Bot & Batas Pemain**: Maksimal **8 karakter** (kombinasi pemain dan bot) di pulau.

## Cara Menjalankan Secara Lokal
1. Install dependensi:
   ```bash
   npm install
   ```
2. Jalankan server:
   ```bash
   node server.js
   ```
3. Buka layar utama di browser:
   `http://localhost:3000`
4. Scan QR Code yang tampil (atau buka `/controller.html` di HP pada jaringan WiFi yang sama).

## Struktur File Penting
- `server.js` — Server Express & Socket.IO untuk sinkronisasi pemain dan aksi.
- `public/index.html` — Dunia 3D (Three.js), fisika dorong/jatuh, leaderboard Deathmatch, dan manajemen bot.
- `public/mascots.js` — Generator model 3D untuk Ryuhi, Milky, Mato, Suro, dan Boyo.
- `public/controller.html` — Antarmuka gamepad untuk HP.
