# 📟 DIY signer'lar

Kendin yaptığın açık kaynak bitcoin signer'ları.

<a id="builds"></a>

### Tüm DIY signer'lar

Her açık kaynak DIY signer ve nasıl yapılacağı.

- **Krux** · K210 kartları · [Krux-Installer ile yükle](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [ESP32-P4 uyarlaması](https://github.com/kkdao/krux/tree/p4/port) *Resmi değil. Yalnızca test fonları.*
- **Jade DIY** · ESP32 ve ESP32-S3 kartları · [Bir kart seç ve yap](https://github.com/Blockstream/Jade/tree/master/diy) · [Bağlantı örneği](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [Parça listesi ve kurulum](https://github.com/SeedSigner/seedsigner#shopping-list) · [ESP32-P4 uyarlaması](https://github.com/kdmukai/seedsigner-micropython-builder) *Yalnızca test fonları.*
- **ShieldSigner** · Raspberry Pi veya Luckfox Pico · [Montaj seçenekleri](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [Alışveriş listesi](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · Discovery kartı, artık satılmıyor · [ESP32-P4 uyarlaması](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *Resmi değil. Yalnızca test fonları.*
- **Satochip-DIY** · Javacard · [Görsel kılavuz](../javacards/) · [JavaCard uygulamasını yükle](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · ESP32-P4 dokunmatik kartları · [Waveshare 3,5 inç kartı flaşla](#workshop)
- **KISS Signer** · ESP32-P4 dokunmatik kartları · [Waveshare 3,5 inç kartı flaşla](#workshop)

### Waveshare 3,5 inç kartı flaşla

Atölye kartına Kern, KISS Signer veya SeedSigner yükle.

- [Başlamadan önce](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [Pili tak](#battery) · [Sorun giderme](#troubleshooting)

## 📟 Her signer ve kartları

| Signer | Kartlar | Çip | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | [ESP32-P4 uyarlaması](https://github.com/kkdao/krux/tree/p4/port), Waveshare 3.5″ ve Guition 4.3″, v1.x çipler. Krux ekibinden değil. Yalnızca test fonları. |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, Waveshare kartları ve daha fazlası | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [Deneysel uyarlama](#seedsigner), Waveshare 4.3″, Guition 4.3″ ve Waveshare 3.5″. Yalnızca test fonları. |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | STM32F469 discovery kartı, artık satılmıyor | STM32 | [ESP32-P4 uyarlaması](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port), Waveshare 4.3″, v1.x ve v3.x çipler. Specter ekibinden değil. Yalnızca test fonları. |
| Satochip-DIY | J3H145 ya da J3R180 javacard | Akıllı kart | |
| Kern | Waveshare ESP32-P4 dokunmatik kartları ve ESP32-P4-Pico, Elecrow CrowPanel, Guition 4,3 inç | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition 4,3 inç, Waveshare 3,5 inç, Guition 7 inç | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 Kod ve yardım sohbetleri

🦾 DIYbitcoin sohbeti, [t.me/DIYbitcoin](https://t.me/DIYbitcoin), bu
signer'ların hepsiyle ilgili soruları kabul eder. Her signer'ın kendi
sohbeti aşağıdaki tabloda.

| Signer | Kod | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · Resmi olmayan uyarlama](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Birkaç Blockstream çalışanı [DIYbitcoin sohbetinde](https://t.me/DIYbitcoin) |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · Deneysel uyarlama](https://github.com/kdmukai/seedsigner-micropython-builder) | [SeedSigner sohbeti](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner sohbeti](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · Resmi olmayan uyarlama](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Specter-DIY sohbeti](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY sohbeti](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 Satın almadan önce dene

Bir kart almadan önce her signer'ın ekranlarıyla bilgisayarında oyna.
Yalnızca KISS Signer tarayıcıda çalışır; diğerleri bilgisayarına
kurulur ve bazıları derleme araçları ister.

| Signer | Simülatör | Nerede çalışır |
|---|---|---|
| Krux | [Krux cihaz simülatörü](https://github.com/selfcustody/krux#run-the-device-simulator) | Bilgisayarında |
| Jade | [Jade emülatörü](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | Bilgisayarında, Docker içinde |
| SeedSigner | [SeedSigner emülatörü](https://github.com/enteropositivo/seedsigner-emulator), bir topluluk projesi | Bilgisayarında |
| ShieldSigner | [Masaüstü simülasyon rehberi](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | Bilgisayarında |
| Specter-DIY | [Specter-DIY simülatörü](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | Bilgisayarında (Linux ya da macOS) |
| Satochip-DIY | Yok: ekranı olmayan bir kart | |
| Kern | [Kern masaüstü simülatörü](https://github.com/odudex/Kern#desktop-simulator) | Bilgisayarında |
| KISS Signer | [KISS Signer simülatörü](https://diybitcoin.github.io/kiss-signer/sim/) | Tarayıcında |

## 🛒 Nereden alınır

Her projenin kartlarını almak için gösterdiği yer. KISS Signer'ın
README'si kartlarının adını verir ama bir mağaza vermez, bu yüzden
onun satırında kartların satıldığı yerler listeleniyor.

| Signer | Nereden alınır |
|---|---|
| Krux | [Krux parça listesi](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade DIY donanım rehberi](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [SeedSigner alışveriş listesi](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [mağaza bağlantılarıyla kart listesi](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner alışveriş listesi](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | STM32F469 discovery kartı artık satılmıyor. ESP32-P4 uyarlaması: [Waveshare 4,3 inç kart](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Satochip-DIY nereden alınır](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern donanım listesi](https://github.com/odudex/Kern#hardware), her kart için bir mağaza bağlantısıyla |
| KISS Signer | Waveshare 3,5 inç: [Waveshare'in mağazası](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) ya da ülkendeki bir [Waveshare distribütörü](https://www.waveshare.com/distributors). Guition 4,3 inç ve 7 inç: AliExpress'te [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) ya da [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html) ara, ya da aynı model numaralarını ülkendeki Amazon'da ara |

<a id="workshop"></a>

## 🛠️ Atölye: Waveshare 3,5 inç kart

Signer (imzalayıcı), bitcoin anahtarlarını tutan ve işlemleri imzalayan
küçük, çevrimdışı bir cihazdır; böylece anahtarların hiçbir zaman bir
bilgisayara ya da telefona dokunmaz. Bu rehber, açık kaynak bir signer'ı
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)
kartına kurar ("flaşlar"): kamerası ve microSD yuvası olan, 3,5 inç
dokunmatik ekranlı bir kart. Lehim gerekmez.

📷 **Nasıl kullanılır:** signer asla internete bağlanmaz. Onu kamerasıyla
QR kodları tarayarak Sparrow gibi bir cüzdan uygulamasıyla eşleştirirsin
ve işlemleri de aynı şekilde imzalarsın.

**Atölyeden aldığın bir kartın mı var?** Yeni yazılım yüklemeden önce kartı aç ve hangi uygulamanın yüklü olduğunu kontrol et. İstediğin uygulama zaten yüklüyse kurulum adımlarını atla. Emin değilsen değişiklik yapmadan önce atölyeyi düzenleyen kişiye sor.

- **KISS Signer**, uygulamayı gizleyen **FRUIT ISLAND** oyunuyla açılır. İmzalayıcıyı açmak için oyunun menüsüne `KISS` çiz.
- **Kern** önce logosunu gösterir. Ardından PIN isteği veya **Kern is R&D** yazısı çıkabilir. Sonra **KERN** menüsü açılır.
- **SeedSigner** logosundan sonra **Scan / Seeds / Tools / Settings** menüsü görünür.

Bu ekranlar uygulamayı tanımana yardımcı olur. Yazılımın gerçekliğini veya çip sürümünü bunlara bakarak doğrulayamazsın.

⚠️ **Yeni yazılım yüklemek karttaki yazılımı değiştirir ve verileri silebilir. Yalnızca test verileri kullan. Gerçek anahtar veya kurtarma kelimeleri girme, gerçek para kullanma.**

### 🧰 Neye ihtiyacın var

- 📟 Waveshare 3,5 inç kart
- 🔌 Bir USB-C veri kablosu. KISS Signer için her iki uç da USB-C olmalı.
- 💻 Bir bilgisayar: SeedSigner için Mac, Linux ya da Windows; Kern ve KISS
  Signer için **Chrome** ya da **Brave** olan herhangi bir bilgisayar

### 👉 Signer'ını seç

Yalnızca bir yol seç. [Çip sürümünü](#ss-chip) bilmiyorsan önce kontrol et.

- 🌐 **[Kern](#kern)** kilitlenmemiş **v1.x** veya **v3.x** kartlar için otomatik oluşturulan bir araştırma derlemesi (CI) kullanır. İmzalayıcıyı değiştirmek istiyorsan **Secure Boot** özelliğini kapalı tut. Kilit geri alınamaz.
- 🌐 **[KISS Signer](#kiss)** için burada kullanılan sürüm yalnızca **v1.x** çiplerle çalışır. Çip **v3.x** ise veya sürümden emin değilsen dur. Ayrı sunulan v3.x test sürümleri imzasızdır.
- 💻 **[Deneysel SeedSigner](#seedsigner)**, kdmukai’nin bu 3,5 inçlik kart için geliştirdiği MicroPython uyarlamasıdır. Resmî Raspberry Pi yazılımından ayrıdır.

<a id="kern"></a>

## 🌐 Kern

**Chrome** ya da **Brave** gerekir. Safari ve Firefox flaşlayamaz.

⚠️ **Latest CI Build** araştırma derlemesini yalnızca kilitlenmemiş bir deneme kartında kullan. Daha sonra imzalayıcıyı değiştirmek istiyorsan **Secure Boot** özelliğini etkinleştirme. Kilit kalıcıdır.

1. USB-C kabloyu kartın üzerinde **UART** yazan porta, diğer ucunu da
   bilgisayarına tak.

   🐧 **Linux'ta**, önce aşağıdaki [Linux adımını](#linux-kern) yap.

2. [Kern web flaşlayıcısını](https://odudex.github.io/Kern/flash/) aç.
3. **📦 Latest CI Build** seçili kalsın.
4. **Board** altında **Waveshare ESP32-P4 3.5" (320×480 SPI)** seç. Liste
   başka bir kartla başlıyor, bu yüzden bunu kontrol et.
5. **🔌 Connect**'e tıkla. Küçük bir pencere açılır: içinde kartını seç
   (🍎 adında `usbmodem`, 🐧 `ttyACM`, 🪟 `COM` geçer), sonra **Bağlan**'a tıkla.

   ✅ Butonların altındaki siyah kutuda `Connected to: ESP32-P4` yazar.
   Flaşlayıcı çipini okur ve v1.x ya da v3.x derlemesini kendisi seçer.

6. **⚡ Flash**'a tıkla ve kabloyu çıkarmadan bekle.

   ✅ `Device reset. Flash successful! ✓` yazar.

7. Kartı çıkar, 3 saniye bekle, yeniden tak.

   ✅ Kern kartta açılır. 🎉

<details id="linux-kern">
<summary><b>🐧 Linux adımı: tarayıcının kartla konuşmasına izin ver</b></summary>

1. **Terminal**'i aç: **Ctrl + Alt + T**'ye bas.
2. Çalıştır:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Bilgisayarının parolasını sorar. Yazarken hiçbir şey görünmez; bu
   normal, yaz ve **Enter**'a bas.

3. **Bilgisayarından çıkış yap ve yeniden giriş yap**, sonra yukarıdaki 2. adıma
    dön.

</details>

📦 [Kern 0.0.23 ön sürümünde](https://github.com/odudex/Kern/releases/tag/0.0.23) hem **v1.x** hem de **v3.x** çipli 3,5 inç kartlar için derlemeler var. Yukarıdaki adımlarda CI derlemesi kullanılıyor.

Sonraki: [🔋 pili tak](#battery), ya da bir şey ters gittiyse
[🩺 sorun giderme](#troubleshooting).

<a id="kiss"></a>

## 🌐 KISS Signer

**Chrome** ya da **Brave** gerekir. Safari ve Firefox flaşlayamaz.

⚠️ Bu kurulum aracı yalnızca **v1.x** çiplerini destekler. Kurulum
cihazdaki tüm verileri siler. Yalnızca boş bir deneme kartı kullan.
Bakiyesi olan bir cüzdanın anahtarlarını riske atma.

1. **İki ucu da USB-C olan bir veri kablosu** kullan. Bir ucunu kartta
   **UART** yazan porta, diğerini bilgisayarına tak.

   🐧 **Linux'ta**, önce aşağıdaki [Linux adımını](#linux-kiss) yap.

   [Çip sürümünü kontrol et](#ss-chip) ve buraya dön. **v3.x** yazıyorsa
   veya çipin **v1.x** olduğunu doğrulayamıyorsan dur.

2. [KISS Signer kurulum sayfasını](https://diybitcoin.github.io/kiss-signer/) aç.
3. **Which board is it?** altında **Waveshare 3.5in** seç.
4. **This erases the device. I'm starting with keys that hold nothing.**
   kutusunu işaretle.
5. **Connect and install**'a tıkla. Küçük bir pencere açılır: içinde
   kartını seç (🍎 adında `usbmodem`, 🐧 `ttyACM`, 🪟 `COM` geçer), sonra
   **Bağlan**'a tıkla.
6. Sonraki pencerede **Install KISS Signer (Waveshare 3.5in)**'e tıkla.
   **Erase device**'ı işaretle, **Next**'e, sonra **Install**'a tıkla.
   Kabloyu çıkarmadan bekle.

   ✅ **Installation complete!** yazar.

7. Kartı çıkar, 3 saniye bekle, yeniden tak.

   ✅ Kart, KISS Signer'ın ilk gösterdiği oyun olan **FRUIT ISLAND** ile
   açılır. 🎉

8. Ekran siyah kalırsa **dur**. Ekranın siyah kalması çipin sürümünü
   göstermez. Tekrar denemeden önce [çip sürümünü kontrol et](#ss-chip)
   ve [sorun giderme](#troubleshooting) bölümüne bak.

⚠️ **v3.x** için ayrı test sürümleri var. Bu sürümler imzasızdır ve
bu kılavuzun kapsamı dışındadır.

<details id="linux-kiss">
<summary><b>🐧 Linux adımı: tarayıcının kartla konuşmasına izin ver</b></summary>

1. **Terminal**'i aç: **Ctrl + Alt + T**'ye bas.
2. Çalıştır:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Bilgisayarının parolasını sorar. Yazarken hiçbir şey görünmez; bu
   normal, yaz ve **Enter**'a bas.

3. **Oturumu kapatıp yeniden aç** ve [çip sürümünü kontrol et](#ss-chip).
   Yalnızca **v1.x** olduğunu doğruladıysan 2. adıma dön.

</details>

Sonraki: [🔋 pili tak](#battery), ya da bir şey ters gittiyse
[🩺 sorun giderme](#troubleshooting).

<a id="seedsigner"></a>

## 💻 SeedSigner 1: bilgisayarı deneysel sürüme hazırla

Bu, 3,5 inç Waveshare kartı için [kdmukai’nin deneysel MicroPython uyarlamasıdır](https://github.com/kdmukai/seedsigner-micropython-builder). Yalnızca test verileri kullan. Resmî Raspberry Pi sürümü farklı bir yazılım kullanır.

Komutları **Terminal** içinde çip üreticisinin `esptool` aracıyla çalıştır. Her komut için **kopyala** düğmesine tıkla, komutu yapıştır ve **Enter** tuşuna bas.

<details>
<summary><b>🍎 Mac kullanıyorum</b></summary>

1. **Terminal**'i aç: **Cmd + Space**'e bas, `Terminal` yaz, **Enter**'a
   bas.

2. Terminal için Mac uygulama yükleyicisi olan **Homebrew**'u kur. Zaten
   varsa bu adımı atla (`brew --version` bir sürüm yazar).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Mac'inin parolasını sorar. Yazarken hiçbir şey görünmez; bu normal,
   yaz ve **Enter**'a bas.

   ⚠️ Bitince iki üç komutla **Next steps** yazar. Onları da kopyalayıp
   çalıştır, yoksa Mac `brew`'u bulamaz.

3. esptool'u kur:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 Linux kullanıyorum</b></summary>

1. **Terminal**'i aç: **Ctrl + Alt + T**'ye bas.

2. Kullanıcının kartla konuşmasına izin ver:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Bilgisayarının parolasını sorar. Yazarken hiçbir şey görünmez; bu
   normal, yaz ve **Enter**'a bas.

3. `esptool` ve `unzip`'i kur, her seferinde bir satır:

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

4. **Bilgisayarından çıkış yap ve yeniden giriş yap**, sonra Terminal'i
   yeniden aç.

</details>

<details>
<summary><b>🪟 Windows kullanıyorum</b></summary>

1. **PowerShell**'i aç: **Windows tuşuna** bas, `powershell` yaz, **Enter**'a
   bas.

2. Python'ın olduğunu kontrol et:

   ```powershell
   py --version
   ```

   Çalışmazsa [python.org](https://www.python.org/downloads/)
   adresinden Python'ı kur, sonra PowerShell'i kapatıp yeniden aç.

3. esptool'u kur:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ esptool'un çalıştığını kontrol et:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

**5.3 ya da daha yeni** yazmalı. Daha eskisi yeni çipleri flaşlayamaz:
🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

Sonraki: [SeedSigner 2: kartı tak ve çipini kontrol et](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: kartı tak ve çipini kontrol et

Kart iki çip sürümünden biriyle gelir: eski kartlarda **v1.x**, yenilerde
**v3.x**. Her biri kendi SeedSigner derlemesini ister. Bu sayfa hangisine
sahip olduğunu söyler.

1. USB-C kabloyu kartın üzerinde **UART** yazan porta, diğer ucunu da
   bilgisayarına tak.

2. Bilgisayarına uyan satırı çalıştır:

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

3. `ESP32-P4 (revision ...)` yazan satırı bul:

   - `revision v1.3` ya da herhangi bir **v1**: çipin **v1.x**.
   - `revision v3.0`, `v3.2` ya da herhangi bir **v3**: çipin **v3.x**.

   Not al: sonraki sayfa bunu soruyor.

Sonraki: [SeedSigner 3: çipin için derlemeyi indir](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3: çipine uygun deneysel derlemeyi seç

SeedSigner 2’de belirlediğin çip sürümünü kullan. **v1.x** için DIYbitcoin’in dokunmatik ekran düzeltmesini içeren arşivini, **v3.x** için kdmukai’nin MicroPython projesindeki 3,5 inçlik derlemeyi kullan. Emin değilsen dur.

<details open>
<summary><b>1️⃣ Çipim v1.x</b></summary>

[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
dosyasını **İndirilenler** klasörüne indirmek için tıkla.

İçinde bir **dokunma düzeltmesi** var: kaydırmak bir butona basmak yerine
menülerde gezinir. Düzeltme hâlâ
[açık bir pull request](https://github.com/kdmukai/esp-board-common/pull/21),
henüz SeedSigner'ın parçası değil. v1.3 bir kartta denendi.

Zip'in SHA256 değeri:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ Çipim v3.x</b></summary>

Keith'in derlemeleri GitHub'dan gelir ve indirmek için ücretsiz bir
GitHub hesabı gerekir.

1. [github.com/login](https://github.com/login) adresinde giriş yap ya da
   önce orada bir hesap aç.
2. [kdmukai’nin son deneysel derlemelerini](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess)
   aç.
3. Listenin **en üstündeki** derlemeye tıkla, en yenisi o.
4. **Artifacts** bölümüne in ve **İndirilenler** klasörüne indirmek için
   **flashable-dist-waveshare-esp32-p4-35**'e tıkla.

   ⚠️ Adının **35** ile bittiğinden emin ol. `43` olanlar 4,3 inç kart
   için, Keith'in Releases sayfasındaki dosya da 4,3 inç için. İkisi de
   bu kartta açılmaz.

</details>

Sonraki: [SeedSigner 4: zip'i aç ve flaşla](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: zip'i aç ve flaşla

1. Kart **UART** portuna takılı kalsın. Bilgisayarına ve çipine uyan
   **tek** satırı çalıştır. İndirilenler klasörüne gider, derlemeyi zip'ten
   çıkarır (tarayıcın zaten çıkardıysa o klasörü kullanır) ve flaşlar.

   🍎 Mac, v1.x çip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x çip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x çip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x çip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x çip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x çip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   Yaklaşık 4 dakika sürer, bu yüzden kartı çıkarma. Başta çıkan birkaç
   `Deprecated` uyarısı zararsızdır.

   ✅ Bitince kart yeniden başlar ve SeedSigner açılır. 🎉

2. Test verisiyle dene: bilgisayarında [testqrs.com](https://testqrs.com)
   adresini aç ve kartın kamerasını oradaki QR kodlara tut. Seed
   kelimeleri herkese açık, bu yüzden yalnızca alıştırma için kullan.

Sonraki: [🔋 pili tak](#battery), ya da bir şey ters gittiyse
[🩺 sorun giderme](#troubleshooting).

<a id="battery"></a>

## 🔋 Pili tak

Kasalı 3,5 inç Waveshare için uyumlu 3,7 V pil ve küçük bir tornavida kullan. Fotoğrafta pil soketi sağ alt köşede.

1. Kartı kapat ve USB kablosunu çıkar. Arkadaki dört vidanın kapaklarını sök.
2. Dört vidayı sök. Arka kapağı yavaşça kaldır. Hoparlör kablosu hâlâ bağlı.
3. Kartın köşesine yakın pil soketini bul. Hoparlör fişini yerinden çıkarma.
4. Kutudan çıkan pilin fişini soketle hizala. Hafifçe bastırarak tak. Asla zorlama.
5. Fişin tam oturduğundan emin ol. İki kabloyu da kasanın kenarlarından uzak tut.
6. Kapağı ve vidaları geri tak. PWR düğmesine bas ve ekranın açıldığını kontrol et.

![Kasası açık ve pili takılı Waveshare 3,5 inç kart](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Sorun giderme

| Gördüğün | Ne yapmalı |
|---|---|
| Tarayıcı penceresinde seçilecek kart yok | **Chrome** ya da **Brave**, **UART** portu ve bir veri kablosu kullan. 🐧 [Kern](#linux-kern) ya da [KISS Signer](#linux-kiss) sayfasındaki Linux adımını yap. |
| `port is busy` ya da `could not open port` | Web flaşlayıcı sekmesini ve kartı kullanan başka Terminal'leri kapat, sonra yeniden dene. |
| 🍎 `no matches found: /dev/cu.usbmodem*` ya da 🐧 `No such file or directory` | Bilgisayar kartı görmüyor: **UART** portunu ve veri taşıdığını bildiğin bir kablo kullan. |
| 🪟 Tarayıcı penceresinde kart yok ya da esptool hiçbir kart bulamıyor | **Aygıt Yöneticisi**'ni aç ve **Bağlantı Noktaları (COM ve LPT)** altına bak. Kartı taktığında yeni bir port çıkmıyorsa WCH'nin CH343 sürücüsünü, wch-ic.com'daki `CH343SER` paketini kur. |
| 🐧 `Permission denied`, ya da tarayıcı kartı açamıyor | Çıkış yapıp yeniden giriş yapmak dahil Linux adımını yap. |
| `Failed to connect` | Kartı kullanan her şeyi kapat, kartı çıkar, yeniden tak ve tekrar dene. |
| 🍎 `brew: command not found` | Homebrew kurulumu bitince yazdığı **Next steps** komutlarını çalıştır. |
| 🐧 `esptool: command not found` | Çıkış yapıp yeniden giriş yap, sonra yeni bir Terminal aç. |
| `requires chip revision in range` | Derleme çipine uymuyor: [SeedSigner 2](#ss-chip)'yi yeniden yap ve diğer derlemeyi indir. |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | Derleme İndirilenler klasöründe değil ya da diğer çipin derlemesi: [SeedSigner 3](#ss-download)'ü yeniden yap. |
| Flaşladıktan sonra ekranda bir şey yok | Çıkar, 3 saniye bekle, yeniden tak. Derlemenin çipine uyduğunu kontrol et. |
| `esptool` çipi flaşlayamıyor | 5.3 ya da daha yeni olmalı: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 Teşekkürler

- [Kern](https://github.com/odudex/Kern), odudex.
- [SeedSigner · Deneysel uyarlama (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder), kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer), DIYbitcoin.
