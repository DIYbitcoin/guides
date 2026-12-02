# 🤝 Katkıda bulun

Katkıda bulunabileceğin FOSS projeleri: kod, testler, çeviriler, belgeler, hata bildirimleri.

## 🧭 Nasıl katkıda bulunulur

Her projenin issue ve PR'lar için kendi kuralları var. Başlamadan önce:

1. **Önce projenin kurallarını oku.** Tablolarda bağlantısı olan CONTRIBUTING.md dosyası issue'ları, PR'ları, commit mesajlarını ve testleri nasıl istediğini anlatır. Yoksa README'sini ve yakın zamanda birleştirilmiş birkaç PR'ı oku, maintainer'ların neyi kabul ettiğini gör.

2. **Issue mu, PR mı?** Projeye bağlı, o yüzden 1. maddedeki kurallarına bak. Çoğu proje düzelttiğin ve test ettiğin bir hata için PR kabul eder, yeni bir özellik ya da büyük bir değişiklik için önce issue ister.

3. **Güvenlik hataları gizli kalır.** Bir hata birinin fonlarını kaybetmesine ya da seed kelimelerinin sızmasına yol açabiliyorsa, onu asla bir issue'da, PR'da ya da sohbette paylaşma. Projenin SECURITY.md dosyasında yazdığı şekilde bildir. Yoksa önce bir maintainer'a özelden ulaş.

4. **İyi bir PR hazırla.** Başkasının işini tekrarlamamak için önce açık issue ve PR'lara bak, değişikliği küçük tut, neyi düzelttiğini ve nasıl test ettiğini yaz, PR'daki inceleme yorumlarına cevap ver.

5. **Issue'nu ya da PR'ını Telegram sohbetlerinde paylaşma.** Maintainer'lar GitHub'daki her yeni issue ve PR'ı zaten görüyor.

## 🛠️ DIY signer'lar

| Proje | Ne olduğu | Katkı | Güvenlik |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | M5StickV ve Maix Amigo gibi K210 kartları için signer | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | ESP32 kartları için signer, DIY yapılır ya da satın alınır | Yok | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | Raspberry Pi Zero için signer | Yok | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | Raspberry Pi Zero ve Luckfox Pico için SeedSigner fork'u | Yok | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | STM32F469 discovery kartı için signer | Yok | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | Boş bir javacard için Satochip applet'leri | Yok | Yok |
| [Kern](https://github.com/odudex/Kern) | ESP32-P4 dokunmatik kartları için signer | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | ESP32-P4 dokunmatik kartları için signer | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 Kütüphaneler

| Proje | Ne olduğu | Katkı | Güvenlik |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Krux, SeedSigner ve Specter-DIY'ın kullandığı Python bitcoin kütüphanesi | Yok | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Jade ve KISS Signer'ın kullandığı C bitcoin kütüphanesi | Yok | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | bitcoin cüzdanları yapmak için Rust kütüphanesi | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | BDK için silent payments, hâlâ deneysel | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | Yok |

## 🟠 Bitcoin

### 👛 Cüzdanlar

| Proje | Ne olduğu | Katkı | Güvenlik |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | Mobil cüzdan | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | Masaüstü cüzdanı | Yok | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ Katman 1

| Proje | Ne olduğu | Katkı | Güvenlik |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | bitcoin düğüm yazılımı | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | Rust ile yazılmış tam düğüm | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | Utreexo üzerine kurulu hafif tam düğüm | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | Kendi düğümün için Electrum sunucusu, düğüm rehberinde kullanılır | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Sparrow geliştiricisinden Electrum sunucusu | Yok | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
