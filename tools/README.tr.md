# 🧰 Faydalı araçlar

Diğer bitcoin insanlarının yaptığı, bu rehberlerin kurduğu şeylerde
işine yarayan ücretsiz araçlar. Her madde ne yaptığını, nasıl
kullanılacağını ve neden işe yaradığını söyler.

## 🖥️ Düğüm araçları

[Düğüm rehberiyle](../nodes/) kurduğun bir düğüm ya da herhangi bir
Bitcoin Core düğümü için.

### 📊 Addrman sağlık panosu

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
kodu [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard) adresinde

**Ne olduğu:** düğümün, bağlanabileceği diğer bitcoin düğümlerinin bir
adres defterini tutar ve onu `peers.dat` adlı bir dosyaya kaydeder. Bu
sayfa o dosyayı okur ve sağlıklı olup olmadığını kontrol eder:
adreslerin çoğunun hâlâ çalıştığını ve birçok farklı ağdan ve
sağlayıcıdan geldiğini. Adres defterin ölü ya da birbirine benzeyen
adreslerle doluysa, birinin düğümünü kendi düğümleriyle çevirip ona
bitcoinin sahte bir görüntüsünü göstermesi daha kolaydır (bir
"eclipse saldırısı").

**Neden işe yarar:** düğümünün iyi bağlı olup olmadığını bir bakışta
görürsün; her kontrol için bir onay ya da çarpı işareti, altında da
grafikler vardır.

**Nasıl kullanılır:**

1. Düğümde değil, kendi bilgisayarında, adres defterini düğümden
   İndirilenler (Downloads) klasörüne kopyala:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. Panoyu aç ve **Choose peers.dat**'a tıkla, sonra İndirilenler'deki
   dosyayı seç.
3. İşin bitince İndirilenler'deki kopyayı sil.

🔒 **Gizlilik:** `peers.dat` hiçbir anahtar, coin ya da cüzdan tutmaz,
yalnızca diğer düğümlerin adreslerini tutar. Sayfanın kodu
dosyayı tarayıcının içinde açar ve hiçbir yere bir şey göndermez. Yine
de dosyayı ya da ekran görüntülerini paylaşma, çünkü liste birinin
senin düğümünü ayırt etmesine yardım edebilir.

🧅 Düğümün yalnızca Tor üzerinde çalışıyorsa (düğüm rehberinin 10.
adımı), adreslerin çoğu `.onion` adresleri olur. Bu beklenen bir durum.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**Ne olduğu:** Bitcoin Network Operations Collective, düğüm
çalıştıranların ve araştırmacıların bitcoin ağında gördüklerini
paylaştığı herkese açık bir forum: tuhaf eşler, başarısız mesajlar,
kesintiler ve yeni izleme araçları. Yukarıdaki addrman panosu ilk
olarak orada paylaşıldı.

**Neden işe yarar:** çalıştırdığın bir araç değil, düğümün tuhaf bir
şey yaptığında bakacağın yer. Önce orada ara, kimse henüz görmediyse
düğümünün `debug.log` dosyasının gösterdiğini paylaş. Okumak için
hesap gerekmez.

## 📟 Signer araçları

### 🧪 Signet'te deneme gönderimleri

Signet bir deneme bitcoin ağıdır: coin'ler ücretsizdir ve hiçbir değeri
yoktur, böylece signer'ınla risk almadan gönderip alabilirsin.

🌐 Ücretsiz signet coin'leri: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Sparrow'u hazırla**

- Sparrow'u [sparrowwallet.com/download](https://sparrowwallet.com/download/) adresinden kur
- Signet'te başlat:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- İlk ekranda: Configure Server > Public Server > mempool.space

**2. Signer'ını testnet'e ayarla** (seed kelimelerini yüklemeden önce)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: ana ekrandaki ayarlar butonu > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Signer'ını Sparrow'a ekle**

- File > New Wallet > bir ad yaz > Create Wallet
- Airgapped Hardware Wallet'a tıkla, sonra signer'ının yanındaki
  Scan…'e tıkla (listede yok mu? SeedSigner > Scan… kullan)
- Signer'ın açık anahtar QR'ını dizüstü bilgisayarın kamerasına göster:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Apply'a tıkla

**4. Ücretsiz coin al**

- Sparrow'da Receive'e tıkla ve adresi kopyala
- Adresi [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/) sayfasına yapıştır
- Transactions'ta bekle, birkaç dakika sürebilir

**5. Gönder**

- Send: bir adres ve miktar gir > Create Transaction >
  Finalize Transaction for Signing > Show QR
- QR'ı signer'ınla tara, adresi ve miktarı kontrol et, imzala:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- Sparrow'da Scan QR'a tıkla ve imzalı QR'ı göster
- İsteğe bağlı: önce aşağıdaki önizleme aracıyla kontrol et
- Broadcast Transaction'a tıkla

### 🔍 Bir işlemi göndermeden önce kontrol et

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(gerçek bitcoin için: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**Ne olduğu:** imzalı bir işlemi yapıştır ve daha hiçbir şey gönderilmeden,
hangi adrese tam olarak ne kadar gittiğini gör.

**Nasıl kullanılır:**

1. Sparrow'da, imzalı QR'ı geri taradıktan sonra imzalı işlemi kopyala
2. Önizleme sayfasını aç ve **offline mode**'u aç, böylece sayfa
   coin'lerini mempool.space'in sunucusunda aramaz
3. Yapıştır ve Preview'a tıkla
4. Adreslerin ve miktarların göndermek istediğinle aynı olduğunu
   kontrol et. Sonra yayınlamak için bu sayfaya değil, Sparrow'a dön

### 🔩 Seed kelimelerin için metal bir yedek seç

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**Ne olduğu:** Jameson Lopp seed kelimeleri için 75 metal yedeği ateşe,
paslanmaya ve ezilmeye karşı test etti ve her birine bir not verdi.

**Neden işe yarar:** kağıt yanar ve ıslanır. Bu sayfa hangi metal
yedeklerin dayandığını gösterir ve ucuz DIY kitleri iyi not alır: SAFU
Ninja DIY (A-, yaklaşık 15 $) ve Steel Wallet DIY (A, yaklaşık 20 $).
