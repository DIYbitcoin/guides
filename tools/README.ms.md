# 🧰 Alat berguna

Alat percuma buatan orang bitcoin lain yang membantu dengan apa yang
disediakan oleh panduan ini. Setiap entri menerangkan apa fungsinya,
cara menggunakannya dan kenapa ia membantu.

## 🖥️ Alat nod

Untuk nod yang anda sediakan dengan [panduan nod](../nodes/), atau
mana-mana nod Bitcoin Core.

### 📊 Papan pemuka kesihatan addrman

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
kod di [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**Apa itu:** nod anda menyimpan buku alamat nod bitcoin lain yang
boleh disambunginya, dalam fail bernama `peers.dat`. Halaman ini membaca
fail itu dan menyemak sama ada ia sihat: kebanyakan alamat masih
berfungsi, dan alamat itu datang daripada banyak rangkaian dan penyedia
yang berbeza. Jika buku alamat anda penuh dengan alamat yang mati atau
yang serupa, lebih mudah bagi seseorang untuk mengepung nod anda dengan
nod mereka sendiri dan menunjukkan pandangan bitcoin yang palsu kepadanya
("serangan eclipse").

**Kenapa ia membantu:** anda nampak sekali imbas sama ada nod anda
bersambung dengan baik, dengan tanda betul atau pangkah untuk setiap
semakan dan carta di bawahnya.

**Cara menggunakannya:**

1. Pada komputer anda, bukan nod, salin buku alamat dari nod ke dalam
   folder Downloads anda:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. Buka papan pemuka dan klik **Choose peers.dat**, kemudian pilih
   fail dalam Downloads.
3. Apabila selesai, padam salinan dalam Downloads.

🔒 **Privasi:** `peers.dat` tidak menyimpan kunci, syiling atau dompet,
hanya alamat nod lain. Kod halaman ini membuka fail
di dalam pelayar anda dan tidak menghantar apa-apa ke mana-mana. Walau
bagaimanapun, jangan siarkan fail itu atau tangkapan skrinnya, kerana
senarai itu boleh membantu seseorang mengenal pasti nod anda.

🧅 Jika nod anda berjalan melalui Tor sahaja (langkah 10 panduan nod),
kebanyakan alamat ialah alamat `.onion`. Itu dijangka.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**Apa itu:** Bitcoin Network Operations Collective, forum awam tempat
pengendali nod dan penyelidik berkongsi apa yang mereka lihat pada
rangkaian bitcoin: peer yang pelik, mesej yang gagal, gangguan dan alat
pemantauan baharu. Papan pemuka addrman di atas dikongsi di situ dahulu.

**Kenapa ia membantu:** ia bukan alat yang anda jalankan, ia tempat
untuk dilihat apabila nod anda berkelakuan pelik. Cari di situ dahulu,
dan jika belum ada sesiapa yang melihatnya, siarkan apa yang dipaparkan
oleh `debug.log` nod anda. Membaca tidak memerlukan akaun.

## 📟 Alat signer

### 🧪 Latihan menghantar pada signet

Signet ialah rangkaian bitcoin latihan: syilingnya percuma dan tiada
nilai, jadi anda boleh menghantar dan menerima dengan signer anda tanpa
risiko.

🌐 Syiling signet percuma: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Sediakan Sparrow**

- Pasang Sparrow dari [sparrowwallet.com/download](https://sparrowwallet.com/download/)
- Mulakannya pada signet:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- Pada skrin pertama: Configure Server > Public Server > mempool.space

**2. Tetapkan signer anda kepada testnet** (sebelum memuatkan perkataan benih anda)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: butang tetapan pada skrin utama > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Tambah signer anda ke dalam Sparrow**

- File > New Wallet > taip satu nama > Create Wallet
- Klik Airgapped Hardware Wallet, kemudian Scan… di sebelah signer anda
  (tiada dalam senarai? guna SeedSigner > Scan…)
- Tunjukkan QR kunci awam signer kepada kamera komputer riba:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Klik Apply

**4. Dapatkan syiling percuma**

- Dalam Sparrow klik Receive dan salin alamatnya
- Tampal ke dalam [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)
- Tunggu dalam Transactions, ia boleh mengambil masa beberapa minit

**5. Hantar**

- Send: masukkan alamat dan jumlah > Create Transaction >
  Finalize Transaction for Signing > Show QR
- Imbas QR dengan signer anda, semak alamat dan jumlah, tandatangan:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- Dalam Sparrow klik Scan QR dan tunjukkan QR yang sudah ditandatangani
- Pilihan: semak dahulu dengan alat pratonton di bawah
- Klik Broadcast Transaction

### 🔍 Semak transaksi sebelum anda menghantarnya

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(untuk bitcoin sebenar: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**Apa itu:** tampal transaksi yang sudah ditandatangani dan lihat dengan
tepat alamat mana yang mendapat berapa banyak, sebelum apa-apa dihantar
keluar.

**Cara menggunakannya:**

1. Dalam Sparrow, selepas anda mengimbas semula QR yang sudah
   ditandatangani, salin transaksi yang sudah ditandatangani itu
2. Buka halaman pratonton dan hidupkan **offline mode**, supaya halaman
   itu tidak mencari syiling anda pada pelayan mempool.space
3. Tampal dan klik Preview
4. Semak alamat dan jumlah sepadan dengan apa yang anda mahu hantar.
   Kemudian kembali ke Sparrow untuk menyiarkannya, bukan halaman ini

### 🔩 Pilih sandaran logam untuk perkataan benih anda

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**Apa itu:** Jameson Lopp menguji 75 sandaran logam untuk perkataan
benih terhadap api, karat dan himpitan, dan memberi gred kepada
setiap satu.

**Kenapa ia membantu:** kertas boleh terbakar dan basah. Ini menunjukkan
sandaran logam mana yang bertahan, dan kit DIY yang murah mendapat skor
yang baik: SAFU Ninja DIY (A-, kira-kira $15) dan Steel Wallet DIY (A,
kira-kira $20).

## 🕵️ Alat privasi

### 🔎 Lihat apa yang didedahkan oleh transaksi

🌐 [am-i.exposed](https://am-i.exposed/),
kod di [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**Apa itu:** pengimbas privasi. Tampal transaksi, alamat atau transaksi
yang belum ditandatangani daripada Sparrow, dan ia memberi skor dari 0
hingga 100 serta apa yang boleh diketahui oleh orang yang memerhatikan
blockchain: output mana yang mungkin baki anda, syiling mana yang nampak
seperti milik orang yang sama, jumlah bulat yang mendedahkan bayaran, dan
banyak lagi.

**Kenapa ia membantu:** anda boleh mengesan kesilapan privasi sebelum
menandatangani, semasa ia masih boleh dibaiki, contohnya dengan memilih
syiling lain dalam Sparrow.

**Cara menggunakannya:**

1. Dalam Sparrow, selepas **Finalize Transaction for Signing**, klik
   **File > Save PSBT > To Clipboard > As Base64**
2. Buka [am-i.exposed](https://am-i.exposed/), tampal ke dalam kotak dan
   baca hasilnya
3. Baiki apa yang boleh dalam Sparrow, kemudian tandatangani dengan
   signer anda seperti biasa

🔒 **Privasi:** menampal transaksi yang belum ditandatangani dengan cara
ini tidak menghantarnya ke mana-mana, pelayar anda yang membuat semakan.
Jangan tekan **Look up on mempool.space** pada halaman hasil. Itu
memberitahu mempool.space syiling mana yang akan anda belanjakan dan ke
mana ia pergi.

Mencari alamat atau ID transaksi sentiasa bertanya kepada mempool.space,
yang kemudian nampak alamat IP anda bersama apa yang anda cari. Gunakan
Tor Browser untuk carian itu.
