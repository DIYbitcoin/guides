# 📟 Signer DIY

Signer bitcoin sumber terbuka yang anda bina sendiri.

<a id="builds"></a>

### Semua signer DIY

Setiap signer DIY sumber terbuka dan cara membinanya.

- **Jade DIY** · Papan ESP32 dan ESP32-S3 · [Pilih papan dan bina](https://github.com/Blockstream/Jade/tree/master/diy) · [Contoh pendawaian](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **Specter-DIY** · Discovery, tidak lagi dijual · [Versi adaptasi ESP32-P4](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *Versi adaptasi ini tidak rasmi dan untuk dana ujian sahaja.*
- **SeedSigner** · Raspberry Pi Zero · [Komponen dan pemasangan](https://github.com/SeedSigner/seedsigner#shopping-list) · [Versi adaptasi ESP32-P4](https://github.com/kdmukai/seedsigner-micropython-builder) *Versi adaptasi ini untuk dana ujian sahaja.*
- **Krux** · Papan K210 · [Pasang dengan Krux-Installer](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [Versi adaptasi ESP32-P4](https://github.com/kkdao/krux/tree/p4/port) *Versi adaptasi ini tidak rasmi dan untuk dana ujian sahaja.*
- **ShieldSigner** · Raspberry Pi atau Luckfox Pico · [Pilihan pemasangan perkakasan](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [Senarai beli-belah](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Satochip-DIY** · Javacard · [Panduan bergambar](../javacards/) · [Pasang applet](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · Papan sentuh ESP32-P4 · [Flash Waveshare 3.5 inci](#workshop) *Projek penyelidikan. Dana ujian sahaja.*
- **KISS Signer** · Papan sentuh ESP32-P4 · [Flash Waveshare 3.5 inci](#workshop) *Beta. Dana ujian sahaja.*
- **PicoSigner** · Papan sentuh Waveshare RP2350 2 inci · [Bina daripada kod sumber](https://github.com/musdom/picosigner) *Dalam pembangunan. Dana ujian sahaja.*
- **Goldfish** · Papan sentuh Waveshare RP2350 2 inci · [Dapatkan komponen](https://goldfish.getalby.com/parts/) · [Flash dalam pelayar](https://goldfish.getalby.com/flasher/) *Baharu. Belum diaudit.*

### Flash papan Waveshare 3.5 inci

Pasang Kern, KISS Signer atau SeedSigner pada papan bengkel.

- [Sebelum mula](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [Pasang bateri](#battery) · [Penyelesaian masalah](#troubleshooting)

## 📟 Setiap signer dan papannya

Setiap signer, setiap papan yang menjalankannya, dan cara memasangnya.
Papan yang sedang diusahakan dan papan yang tidak lagi dijual ditanda.

**[Buka senarai langsung](https://diybitcoin.github.io/guides/?lang=ms&page=signers#t2)**, tempat anda boleh mencari papan dan menapis mengikut cip.

## 💬 Kod dan sembang bantuan

Sembang 🦾 DIYbitcoin, [t.me/DIYbitcoin](https://t.me/DIYbitcoin),
menerima soalan tentang mana-mana signer ini. Sembang khusus bagi
setiap signer ada dalam senarai di bawah.

**[Buka senarai langsung](https://diybitcoin.github.io/guides/?lang=ms&page=signers#t3)** setiap signer dengan kod dan sembangnya.

## 🎮 Cuba sebelum membeli

Cuba skrin setiap signer sebelum membeli papan. KISS Signer dan
Goldfish berjalan dalam pelayar. Simulator yang lain dipasang pada
komputer anda, dan sesetengahnya perlukan alat binaan.

**[Buka senarai langsung](https://diybitcoin.github.io/guides/?lang=ms&page=signers#t4)** simulator.

## 🛒 Tempat membeli

Buka satu signer, kemudian guna nama papan atau Beli untuk melihat tempat
mendapatkannya. Tanda kuning ialah amaran. Signer tanpa tanda pun mungkin
belum diaudit.

**[Buka senarai langsung](https://diybitcoin.github.io/guides/?lang=ms&page=signers#t5)** papan, mengikut signer.

<a id="workshop"></a>

## 🛠️ Bengkel: papan Waveshare 3.5 inci

Signer ialah peranti kecil luar talian yang menyimpan kunci bitcoin anda dan
menandatangani transaksi, jadi kunci anda tidak pernah menyentuh komputer
atau telefon. Panduan ini memasang ("flash") signer sumber terbuka pada
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm),
papan skrin sentuh 3.5 inci dengan kamera dan slot microSD. Tidak perlu memateri.

📷 **Cara menggunakannya:** signer tidak pernah bersambung ke internet. Anda
menggandingkannya dengan aplikasi dompet seperti Sparrow dengan mengimbas
kod QR menggunakan kameranya, dan menandatangani transaksi dengan cara yang sama.

⚠️ **Jika anda mendapat papan di bengkel, hidupkannya dan semak dahulu perisian tegar yang dipasang sebelum melakukan flash semula.** Setiap papan mungkin berbeza. Jika aplikasi yang anda mahu sudah ada, anda tidak perlu memasangnya semula. Jika ragu-ragu, berhenti dan tanya pengendali bengkel.

Flash semula akan menggantikan perisian tegar semasa dan mungkin memadamkan data tersimpan. Gunakan frasa benih latihan dan testnet sahaja. Jangan gunakan kunci atau dana sebenar.

### 🧰 Apa yang anda perlukan

- 📟 Papan Waveshare 3.5 inci
- 🔌 Kabel USB-C yang boleh membawa data. Kabel cas sahaja menghidupkan
  papan, tetapi komputer tidak nampak apa-apa.
- 💻 Komputer: Mac, Linux atau Windows untuk SeedSigner; mana-mana komputer dengan
  **Chrome** atau **Brave** untuk Kern dan KISS Signer

### 👉 Pilih signer anda

Lihat skrin permulaan untuk mengenal pasti aplikasi. Paparan sahaja tidak dapat mengesahkan ketulenan perisian tegar atau versi cip. Jika mahu menukar aplikasi, ikut satu pilihan sahaja.

- **[Kern](#kern)** memaparkan logo Kern, mungkin diikuti permintaan PIN atau mesej **Kern is R&D**, kemudian menu **KERN**. Panduan ini menggunakan binaan CI untuk penyelidikan pada papan v1.x atau v3.x yang tidak dikunci.
- **[KISS Signer](#kiss)** bermula dengan permainan **FRUIT ISLAND** untuk menyamarkan fungsi signer. Tulis **KISS** dengan jari pada skrin menu permainan. Keluaran ini **untuk v1.x sahaja**. Binaan ujian v3.x adalah berasingan dan tidak ditandatangani.
- **[SeedSigner](#seedsigner)** memaparkan logo diikuti menu **Scan / Seeds / Tools / Settings**. Versi 3.5 inci ialah adaptasi percubaan yang berasingan daripada versi rasmi Raspberry Pi.

<a id="kern"></a>

## 🌐 Kern

⚠️ **Latest CI Build** di sini ialah binaan penyelidikan untuk papan v1.x dan v3.x yang tidak dikunci oleh Secure Boot. Jika papan sudah dikunci, berhenti. Jika anda mahu bertukar perisian tegar, jangan aktifkan kunci **Secure Boot** kerana tindakan ini tidak boleh dibatalkan.

Anda perlukan **Chrome** atau **Brave**. Safari dan Firefox tidak boleh
flash.

1. Pasang kabel USB-C ke port pada papan yang bertanda **UART**, dan
   hujung satu lagi ke komputer anda.

   🐧 **Di Linux**, buat [langkah Linux](#linux-kern) di bawah dahulu.

2. Buka [pemancar web Kern](https://odudex.github.io/Kern/flash/).
3. Biarkan **📦 Latest CI Build** dipilih.
4. Di bawah **Board**, pilih **Waveshare ESP32-P4 3.5" (320×480 SPI)**.
   Senarai bermula pada papan lain, jadi semak yang ini.
5. Klik **🔌 Connect**. Tetingkap kecil terbuka: pilih papan anda di situ
   (🍎 namanya ada `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`), kemudian klik **Sambung**.

   ✅ Kotak hitam di bawah butang memaparkan `Connected to: ESP32-P4`.
   Pemancar membaca cip anda dan memilih binaan v1.x atau v3.x sendiri.

6. Klik **⚡ Flash** dan tunggu, tanpa mencabut kabel.

   ✅ Ia memaparkan `Device reset. Flash successful! ✓`.

7. Cabut papan, tunggu 3 saat, pasang semula.

   ✅ Kern bermula pada papan. 🎉

<details id="linux-kern">
<summary><b>🐧 Langkah Linux: benarkan pelayar bercakap dengan papan</b></summary>

1. Buka **Terminal**: tekan **Ctrl + Alt + T**.
2. Jalankan:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ia meminta kata laluan komputer anda. Tiada apa-apa dipaparkan
   semasa anda menaip; itu normal, taip sahaja dan tekan **Enter**.

3. **Log keluar dari komputer anda dan log masuk semula**, kemudian
   kembali ke langkah 2 di atas.

</details>

📦 [Prakeluaran Kern 0.0.23](https://github.com/odudex/Kern/releases) menyediakan binaan 3.5 inci untuk kedua-dua cip v1.x dan v3.x. Binaan ini berasingan daripada binaan CI yang dipilih di atas.

Seterusnya: [🔋 pasang bateri](#battery), atau
[🩺 penyelesaian masalah](#troubleshooting) jika ada yang tidak kena.

<a id="kiss"></a>

## 🌐 KISS Signer

Anda perlukan **Chrome** atau **Brave**. Safari dan Firefox tidak boleh
flash.

1. Gunakan kabel data USB-C ke USB-C. Sambungkan satu hujung ke port
   **UART** pada papan dan satu lagi ke komputer. Kabel untuk pengecasan
   sahaja tidak boleh digunakan.

   🐧 **Di Linux**, buat [langkah Linux](#linux-kiss) di bawah dahulu.

   ⚠️ Keluaran ini hanya untuk cip **v1.x**. [Semak versi cip](#ss-chip)
   dahulu, kemudian kembali ke halaman ini. Jika cip anda v3.x atau anda
   tidak pasti versinya, berhenti di sini. Jangan padamkan data atau
   pasang perisian tegar.

2. Buka [halaman pemasangan KISS Signer](https://diybitcoin.github.io/kiss-signer/).
3. Di bawah **Which board is it?**, pilih **Waveshare 3.5in**.
4. Pemasangan ini memadamkan semua data pada peranti. Gunakan papan
   latihan yang kosong sahaja. Tandakan kotak **This erases the device.
   I'm starting with keys that hold nothing.** hanya jika kunci ini tidak
   mengawal sebarang dana.
5. Klik **Connect and install**. Tetingkap kecil terbuka: pilih papan anda
   di situ (🍎 namanya ada `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`), kemudian klik
   **Sambung**.
6. Dalam tetingkap seterusnya, klik **Install KISS Signer (Waveshare
   3.5in)**. Tandakan **Erase device**, klik **Next**, kemudian klik
   **Install**. Tunggu, tanpa mencabut kabel.

   ✅ Ia memaparkan **Installation complete!**

7. Cabut papan, tunggu 3 saat, pasang semula.

   ✅ Papan bermula pada **FRUIT ISLAND**, permainan yang KISS Signer
   tunjukkan dahulu. 🎉

8. Jika skrin kekal hitam, berhenti. Jangan flash semula. Skrin hitam
   sahaja tidak menunjukkan versi cip. [Semak versi cip](#ss-chip) dan
   rujuk [penyelesaian masalah](#troubleshooting).

   ⚠️ Terdapat binaan ujian **v3.x** berasingan yang tidak ditandatangani.
   Panduan ini tidak menggunakannya.

<details id="linux-kiss">
<summary><b>🐧 Langkah Linux: benarkan pelayar bercakap dengan papan</b></summary>

1. Buka **Terminal**: tekan **Ctrl + Alt + T**.
2. Jalankan:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ia meminta kata laluan komputer anda. Tiada apa-apa dipaparkan
   semasa anda menaip; itu normal, taip sahaja dan tekan **Enter**.

3. **Log keluar dan log masuk semula**, kemudian [semak versi cip](#ss-chip).
   Kembali ke langkah 2 hanya jika anda sudah mengesahkan cip itu **v1.x**.

</details>

Seterusnya: [🔋 pasang bateri](#battery), atau
[🩺 penyelesaian masalah](#troubleshooting) jika ada yang tidak kena.

<a id="seedsigner"></a>

## 💻 SeedSigner 1 (percubaan): sediakan komputer anda

Versi untuk papan 3.5 inci ini ialah adaptasi percubaan MicroPython oleh Keith melalui [kdmukai/seedsigner-micropython-builder](https://github.com/kdmukai/seedsigner-micropython-builder), berasingan daripada versi rasmi Raspberry Pi. Gunakan data ujian sahaja. Anda akan melakukan flash melalui **Terminal** dengan `esptool`, alat daripada pengeluar cip. Gunakan butang **salin** pada setiap arahan, tampal dalam Terminal dan tekan **Enter**.

<details>
<summary><b>🍎 Saya guna Mac</b></summary>

1. Buka **Terminal**: tekan **Cmd + Space**, taip `Terminal`, tekan
   **Enter**.

2. Pasang **Homebrew**, pemasang aplikasi Mac untuk Terminal. Langkau
   jika anda sudah ada (`brew --version` memaparkan versi).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Ia meminta kata laluan Mac anda. Tiada apa-apa dipaparkan semasa
   anda menaip; itu normal, taip sahaja dan tekan **Enter**.

   ⚠️ Apabila selesai, ia memaparkan **Next steps** dengan dua atau tiga
   arahan. Salin dan jalankan juga, atau Mac tidak akan jumpa `brew`.

3. Pasang esptool:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 Saya guna Linux</b></summary>

1. Buka **Terminal**: tekan **Ctrl + Alt + T**.

2. Benarkan pengguna anda bercakap dengan papan:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ia meminta kata laluan komputer anda. Tiada apa-apa dipaparkan
   semasa anda menaip; itu normal, taip sahaja dan tekan **Enter**.

3. Pasang `esptool` dan `unzip`, satu baris pada satu masa:

   ```bash
   sudo apt update
   ```

   ```bash
   sudo apt install pipx unzip
   ```

   ```bash
   pipx install esptool
   ```

   ```bash
   pipx ensurepath
   ```

4. **Log keluar dari komputer anda dan log masuk semula**, kemudian buka
   Terminal sekali lagi.

</details>

<details>
<summary><b>🪟 Saya guna Windows</b></summary>

1. Buka **PowerShell**: tekan **kekunci Windows**, taip `powershell`, tekan
   **Enter**.

2. Semak anda ada Python:

   ```powershell
   py --version
   ```

   Jika gagal, pasang Python dari
   [python.org](https://www.python.org/downloads/), kemudian tutup
   PowerShell dan buka semula.

3. Pasang esptool:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ Semak esptool berfungsi:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

Ia mesti memaparkan **5.3 atau lebih baharu**. Versi lama tidak boleh
flash cip yang lebih baharu: 🍎 `brew upgrade esptool`,
🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

Seterusnya: [SeedSigner 2: sambungkan papan dan semak cip anda](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: sambungkan papan dan semak cip anda

Papan ini datang dengan salah satu daripada dua versi cip, **v1.x** pada
papan lama atau **v3.x** pada papan baharu, dan setiap satu perlukan
binaan SeedSigner sendiri. Halaman ini memberitahu yang mana anda ada.

1. Pasang kabel USB-C ke port pada papan yang bertanda **UART**, dan
   hujung satu lagi ke komputer anda.

2. Jalankan baris untuk komputer anda:

   🍎 Mac:

   ```bash
   esptool -p $(ls /dev/cu.usbmodem* | head -n 1) chip-id
   ```

   🐧 Linux:

   ```bash
   esptool -p $(ls /dev/ttyACM* | head -n 1) chip-id
   ```

   🪟 Windows:

   ```powershell
   py -m esptool chip-id
   ```

3. Cari baris yang berbunyi `ESP32-P4 (revision ...)`:

   - `revision v1.3` atau mana-mana **v1**: anda ada cip **v1.x**.
   - `revision v3.0`, `v3.2` atau mana-mana **v3**: anda ada cip **v3.x**.

   Catatkan: halaman seterusnya memerlukannya.

Seterusnya: [SeedSigner 3: muat turun binaan untuk cip anda](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3 (percubaan): muat turun binaan untuk cip anda

Gunakan binaan percubaan yang sepadan dengan cip yang anda kenal pasti dalam [langkah 2](#ss-chip). Untuk **v1.x**, gunakan binaan DIYbitcoin dengan pembetulan sentuhan. Untuk **v3.x**, gunakan fail yang dihasilkan oleh pembina kdmukai di GitHub Actions. Jika versi cip tidak pasti, berhenti.

<details open>
<summary><b>1️⃣ Cip saya v1.x</b></summary>

Klik untuk memuat turun
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
ke folder **Downloads** anda.

Ia termasuk **pembetulan sentuhan** supaya leretan menatal menu dan bukan
menekan butang. Pembetulan ini masih
[pull request terbuka](https://github.com/kdmukai/esp-board-common/pull/21),
belum menjadi sebahagian SeedSigner. Diuji pada papan v1.3.

SHA256 zip:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ Cip saya v3.x</b></summary>

Binaan Keith datang dari GitHub, dan anda perlukan akaun GitHub percuma
untuk memuat turunnya.

1. Log masuk di [github.com/login](https://github.com/login), atau buat
   akaun di sana dahulu.
2. Buka
   [binaan percubaan kdmukai](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess).
3. Klik binaan **paling atas** dalam senarai, iaitu yang terbaharu.
4. Tatal ke bawah ke **Artifacts** dan klik
   **flashable-dist-waveshare-esp32-p4-35** untuk memuat turunnya ke
   folder **Downloads** anda.

   ⚠️ Pastikan namanya berakhir dengan **35**. Yang `43` untuk papan 4.3
   inci, dan fail di halaman Releases Keith juga untuk 4.3 inci. Kedua-duanya
   tidak bermula pada papan ini.

</details>

Seterusnya: [SeedSigner 4: nyahzip dan flash](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: nyahzip dan flash

1. Biarkan papan bersambung ke port **UART**. Jalankan **satu** baris
   sahaja, untuk komputer dan cip anda. Ia pergi ke folder Downloads,
   menyahzip binaan (atau guna folder itu jika pelayar sudah menyahzipnya)
   dan flash.

   🍎 Mac, v1.x cip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x cip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x cip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x cip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x cip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x cip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   Ia mengambil kira-kira 4 minit, jadi jangan cabut papan. Beberapa
   amaran `Deprecated` pada permulaan tidak mengapa.

   ✅ Apabila selesai, papan dimulakan semula ke dalam SeedSigner. 🎉

2. Cuba dengan data ujian: buka [testqrs.com](https://testqrs.com) pada
   komputer anda dan halakan kamera papan ke kod QR di situ. Perkataan
   benihnya awam, jadi gunakan untuk latihan sahaja.

Seterusnya: [🔋 pasang bateri](#battery), atau
[🩺 penyelesaian masalah](#troubleshooting) jika ada yang tidak kena.

<a id="battery"></a>

## 🔋 Pasang bateri

Untuk model Waveshare 3.5 inci bersarung, gunakan bateri 3.7 V yang sepadan dan pemutar skru kecil. Dalam foto, soket bateri berada di sudut kanan bawah.

1. Matikan papan dan cabut kabel USB. Tanggalkan empat penutup skru di belakang.
2. Buka empat skru. Angkat penutup belakang perlahan-lahan. Wayar pembesar suara masih bersambung.
3. Cari soket bateri di sudut papan. Biarkan palam pembesar suara terpasang.
4. Jajarkan palam bateri yang dibekalkan dengan soket. Tekan perlahan-lahan. Jangan paksa.
5. Pastikan palam masuk sepenuhnya. Jauhkan kedua-dua wayar daripada tepi sarung supaya tidak tersepit.
6. Pasang semula penutup belakang dan skru. Tekan PWR dan pastikan skrin menyala.

![Papan Waveshare 3.5 inci dengan sarung terbuka dan bateri dipasang](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Penyelesaian masalah

| Anda nampak | Apa yang perlu dibuat |
|---|---|
| Tetingkap pelayar tidak menyenaraikan papan untuk dipilih | Gunakan **Chrome** atau **Brave**, port **UART** dan kabel data. 🐧 Buat langkah Linux di halaman [Kern](#linux-kern) atau [KISS Signer](#linux-kiss). |
| `port is busy` atau `could not open port` | Tutup tab pemancar web dan Terminal lain yang menggunakan papan, kemudian cuba lagi. |
| 🍎 `no matches found: /dev/cu.usbmodem*` atau 🐧 `No such file or directory` | Komputer tidak nampak papan: gunakan port **UART** dan kabel yang anda tahu membawa data. |
| 🪟 Tiada papan dalam tetingkap pelayar, atau esptool tidak jumpa papan | Buka **Device Manager** dan lihat di bawah **Ports (COM & LPT)**. Jika tiada port baharu muncul apabila anda sambungkan papan, pasang pemacu CH343 daripada WCH, pakej `CH343SER` dari wch-ic.com. |
| 🐧 `Permission denied`, atau pelayar tidak boleh membuka papan | Buat langkah Linux, termasuk log keluar dan log masuk semula. |
| `Failed to connect` | Tutup apa-apa yang menggunakan papan, cabut, pasang semula dan cuba lagi. |
| 🍎 `brew: command not found` | Jalankan arahan **Next steps** yang Homebrew paparkan apabila selesai dipasang. |
| 🐧 `esptool: command not found` | Log keluar dan log masuk semula, kemudian buka Terminal baharu. |
| `requires chip revision in range` | Binaan tidak sepadan dengan cip anda: ulang [SeedSigner 2](#ss-chip) dan muat turun binaan yang satu lagi. |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | Binaan tiada dalam folder Downloads, atau ia binaan untuk cip yang satu lagi: ulang [SeedSigner 3](#ss-download). |
| Tiada apa-apa pada skrin selepas flash | Cabut, tunggu 3 saat, pasang semula. Semak binaan sepadan dengan cip anda. |
| `esptool` tidak boleh flash cip | Ia mesti 5.3 atau lebih baharu: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 Penghargaan

- [Kern](https://github.com/odudex/Kern) oleh odudex.
- [SeedSigner · Port percubaan (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder) oleh kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) oleh DIYbitcoin.
