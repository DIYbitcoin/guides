# 📟 Signer DIY

Signer bitcoin open source che costruisci da te.

<a id="builds"></a>

### Tutti i signer DIY

Ogni signer DIY open source e come costruirlo.

- **Krux** · Schede K210 · [Installa con Krux-Installer](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [Porting per ESP32-P4](https://github.com/kkdao/krux/tree/p4/port) *Non ufficiale. Solo fondi di prova.*
- **Jade DIY** · Schede ESP32 ed ESP32-S3 · [Scegli una scheda e montala](https://github.com/Blockstream/Jade/tree/master/diy) · [Esempio di cablaggio](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [Componenti e installazione](https://github.com/SeedSigner/seedsigner#shopping-list) · [Porting per ESP32-P4](https://github.com/kdmukai/seedsigner-micropython-builder) *Solo fondi di prova.*
- **ShieldSigner** · Raspberry Pi o Luckfox Pico · [Opzioni di montaggio](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [Lista della spesa](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · Discovery, non più in vendita · [Porting per ESP32-P4](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *Non ufficiale. Solo fondi di prova.*
- **Satochip-DIY** · Javacard · [Guida illustrata](../javacards/) · [Installa l’applet](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · Schede touch ESP32-P4 · [Flasha la Waveshare da 3,5″](#workshop)
- **KISS Signer** · Schede touch ESP32-P4 · [Flasha la Waveshare da 3,5″](#workshop)

### Flashare la scheda Waveshare da 3,5 pollici

Metti Kern, KISS Signer o SeedSigner sulla scheda del workshop.

- [Prima di iniziare](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [Installa la batteria](#battery) · [Risoluzione dei problemi](#troubleshooting)

## 📟 Ogni signer e le sue schede

| Signer | Schede | Chip | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | [Porting per ESP32-P4](https://github.com/kkdao/krux/tree/p4/port), Waveshare 3.5″ e Guition 4.3″, chip v1.x. Non è del team di Krux. Solo fondi di prova. |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, schede Waveshare e altre | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [Porting sperimentale](#seedsigner), Waveshare 4.3″, Guition 4.3″ e Waveshare 3.5″. Solo fondi di prova. |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | Scheda discovery STM32F469, non più in vendita | STM32 | [Porting per ESP32-P4](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port), Waveshare 4.3″, chip v1.x e v3.x. Non è del team di Specter. Solo fondi di prova. |
| Satochip-DIY | Javacard J3H145 o J3R180 | Smartcard | |
| Kern | Schede touch Waveshare ESP32-P4 ed ESP32-P4-Pico, Elecrow CrowPanel, Guition da 4,3 pollici | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition da 4,3 pollici, Waveshare da 3,5 pollici, Guition da 7 pollici | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 Codice e chat di aiuto

La chat 🦾 DIYbitcoin, [t.me/DIYbitcoin](https://t.me/DIYbitcoin),
accoglie domande su tutti questi signer. La chat di ciascun signer è
nella tabella qui sotto.

| Signer | Codice | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · Porting non ufficiale](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Diversi dipendenti di Blockstream sono nella [chat DIYbitcoin](https://t.me/DIYbitcoin) |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · Porting sperimentale](https://github.com/kdmukai/seedsigner-micropython-builder) | [Chat di SeedSigner](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [Chat di ShieldSigner](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · Porting non ufficiale](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Chat di Specter-DIY](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Chat Satochip_DIY](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 Provalo prima di comprare

Prova le schermate di ogni signer sul tuo computer prima di comprare una
scheda. Solo KISS Signer funziona nel browser; gli altri si installano
sul tuo computer, e alcuni richiedono strumenti di compilazione.

| Signer | Simulatore | Funziona su |
|---|---|---|
| Krux | [Simulatore del dispositivo Krux](https://github.com/selfcustody/krux#run-the-device-simulator) | Il tuo computer |
| Jade | [Emulatore di Jade](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | Il tuo computer, in Docker |
| SeedSigner | [Emulatore di SeedSigner](https://github.com/enteropositivo/seedsigner-emulator), un progetto della community | Il tuo computer |
| ShieldSigner | [Guida alla simulazione desktop](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | Il tuo computer |
| Specter-DIY | [Simulatore di Specter-DIY](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | Il tuo computer (Linux o macOS) |
| Satochip-DIY | Nessuno: è una carta senza schermo | |
| Kern | [Simulatore desktop di Kern](https://github.com/odudex/Kern#desktop-simulator) | Il tuo computer |
| KISS Signer | [Simulatore di KISS Signer](https://diybitcoin.github.io/kiss-signer/sim/) | Il tuo browser |

## 🛒 Dove comprare

Dove ogni progetto dice di comprare le sue schede. Il README di KISS
Signer nomina le sue schede senza un negozio, quindi la sua riga elenca
dove sono in vendita.

| Signer | Dove comprare |
|---|---|
| Krux | [Lista dei componenti di Krux](https://selfcustody.github.io/krux/parts/) |
| Jade | [Guida all'hardware DIY di Jade](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [lista della spesa di SeedSigner](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [lista delle schede con i link ai negozi](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [Lista della spesa di ShieldSigner](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | La scheda discovery STM32F469 non è più in vendita. Porting per ESP32-P4: la [scheda Waveshare da 4,3 pollici](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Dove comprare per Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Lista dell'hardware di Kern](https://github.com/odudex/Kern#hardware), con un link al negozio per ogni scheda |
| KISS Signer | Waveshare da 3,5 pollici: [negozio di Waveshare](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) o un [distributore Waveshare](https://www.waveshare.com/distributors) nel tuo paese. Guition da 4,3 e 7 pollici: cerca su AliExpress [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) o [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html), oppure su Amazon nel tuo paese gli stessi codici modello |

<a id="workshop"></a>

## 🛠️ Workshop: scheda Waveshare da 3,5 pollici

Un signer è un piccolo dispositivo offline che custodisce le tue chiavi
bitcoin e firma le transazioni, così le tue chiavi non toccano mai un
computer o un telefono. Questa guida installa ("flasha") un signer open
source sulla
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm),
una scheda touchscreen da 3,5 pollici con fotocamera e slot microSD.
Senza saldature.

📷 **Come si usa:** il signer non si collega mai a internet. Lo abbini a
un'app wallet come Sparrow scansionando codici QR con la sua fotocamera,
e firmi le transazioni allo stesso modo.

**Hai già una scheda del workshop?** Accendila prima di installare il firmware e controlla cosa c’è già. Se trovi il signer che vuoi, salta l’installazione. In caso di dubbi, chiedi a chi ha organizzato il workshop prima di fare modifiche.

- **KISS Signer** si avvia con **FRUIT ISLAND**, un gioco che nasconde il signer. Disegna `KISS` sul menu del gioco per aprirlo.
- **Kern** mostra il logo, a volte una richiesta di PIN o **Kern is R&D**, poi il menu **KERN**.
- **SeedSigner** mostra il logo e poi **Scan / Seeds / Tools / Settings**.

Queste schermate aiutano a riconoscere l’app. Non dimostrano l’autenticità del firmware e non indicano la versione del chip.

⚠️ **L’installazione sostituisce il firmware presente e può cancellare i dati. Usa solo dati di prova. Non inserire mai chiavi o parole seed reali e non usare fondi reali.**

### 🧰 Cosa ti serve

- 📟 La scheda Waveshare da 3,5 pollici
- 🔌 Un cavo dati USB-C. Per KISS Signer servono connettori USB-C a entrambe le estremità.
- 💻 Un computer: un Mac, Linux o Windows per SeedSigner; qualsiasi computer con
  **Chrome** o **Brave** per Kern e KISS Signer

### 👉 Scegli il tuo signer

Segui un solo percorso. Se non conosci la [versione del chip](#ss-chip), controllala prima.

- 🌐 **[Kern](#kern)** usa una build di ricerca generata automaticamente (CI) per schede **v1.x** o **v3.x** non bloccate. Se vuoi cambiare signer, lascia disattivato **Secure Boot**. Il blocco è irreversibile.
- 🌐 **[KISS Signer](#kiss)** usa una versione solo per **v1.x**. Se hai un chip **v3.x** o non sai quale versione hai, fermati. Le versioni di prova per v3.x non sono firmate.
- 💻 **[SeedSigner sperimentale](#seedsigner)** è l’adattamento di kdmukai in MicroPython per questa scheda da 3,5 pollici. È distinto dal software ufficiale per Raspberry Pi.

<a id="kern"></a>

## 🌐 Kern

Ti serve **Chrome** o **Brave**. Safari e Firefox non possono flashare.

⚠️ Usa la build di ricerca **Latest CI Build** solo su una scheda di prova non bloccata. Se vuoi cambiare signer in seguito, non attivare **Secure Boot**. Il blocco è permanente.

1. Collega il cavo USB-C alla porta della scheda con la scritta **UART**,
   e l'altra estremità al tuo computer.

   🐧 **Su Linux**, fai prima il [passaggio per Linux](#linux-kern) qui
   sotto.

2. Apri il [flasher web di Kern](https://odudex.github.io/Kern/flash/).
3. Lascia selezionato **📦 Latest CI Build**.
4. In **Board**, scegli **Waveshare ESP32-P4 3.5" (320×480 SPI)**. La
   lista parte da un'altra scheda, quindi controlla di aver scelto questa.
5. Clicca **🔌 Connect**. Si apre una piccola finestra: scegli la tua
   scheda (🍎 il suo nome contiene `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`), poi clicca
   **Connetti**.

   ✅ Il riquadro nero sotto i pulsanti mostra `Connected to: ESP32-P4`.
   Il flasher legge il tuo chip e sceglie da solo la versione v1.x o v3.x.

6. Clicca **⚡ Flash** e aspetta, senza scollegare.

   ✅ Mostra `Device reset. Flash successful! ✓`.

7. Scollega la scheda, aspetta 3 secondi e ricollegala.

   ✅ Kern si avvia sulla scheda. 🎉

<details id="linux-kern">
<summary><b>🐧 Passaggio per Linux: fai parlare il browser con la scheda</b></summary>

1. Apri il **Terminale**: premi **Ctrl + Alt + T**.
2. Esegui:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ti chiede la password del computer. Mentre scrivi non si vede
   niente; è normale, scrivila e premi **Invio**.

3. **Esci dalla sessione del computer e rientra**, poi torna al passo 2
   qui sopra.

</details>

📦 La [versione preliminare 0.0.23 di Kern](https://github.com/odudex/Kern/releases/tag/0.0.23) include build per la scheda da 3,5 pollici con chip **v1.x** e **v3.x**. I passaggi sopra usano la build CI.

Prossimo passo: [🔋 installa la batteria](#battery), oppure
[🩺 risoluzione dei problemi](#troubleshooting) se qualcosa è andato storto.

<a id="kiss"></a>

## 🌐 KISS Signer

Ti serve **Chrome** o **Brave**. Safari e Firefox non possono flashare.

⚠️ Questo programma di installazione supporta solo i chip **v1.x**.
L’installazione cancella tutti i dati. Usa una scheda di prova vuota,
senza fondi a rischio.

1. Usa un **cavo dati da USB-C a USB-C**. Collega un’estremità alla
   porta con la scritta **UART** e l’altra al computer.

   🐧 **Su Linux**, fai prima il [passaggio per Linux](#linux-kiss) qui
   sotto.

   [Controlla la versione del chip](#ss-chip), poi torna qui. Fermati
   se leggi **v3.x** o se non puoi confermare che sia **v1.x**.

2. Apri la [pagina di installazione di KISS Signer](https://diybitcoin.github.io/kiss-signer/).
3. In **Which board is it?**, scegli **Waveshare 3.5in**.
4. Spunta la casella **This erases the device. I'm starting with keys that
   hold nothing.**
5. Clicca **Connect and install**. Si apre una piccola finestra: scegli la
   tua scheda (🍎 il suo nome contiene `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`), poi
   clicca **Connetti**.
6. Nella finestra successiva, clicca **Install KISS Signer (Waveshare
   3.5in)**. Spunta **Erase device**, clicca **Next**, poi clicca
   **Install**. Aspetta, senza scollegare.

   ✅ Compare **Installation complete!**

7. Scollega la scheda, aspetta 3 secondi e ricollegala.

   ✅ La scheda si avvia su **FRUIT ISLAND**, il gioco che KISS Signer
   mostra per primo. 🎉

8. Se lo schermo resta nero, **fermati**. Lo schermo nero non indica
   quale chip hai. [Controlla la versione](#ss-chip) e consulta la
   [risoluzione dei problemi](#troubleshooting) prima di riprovare.

⚠️ Esistono versioni di prova per **v3.x**. Non sono firmate e non
rientrano in questa guida.

<details id="linux-kiss">
<summary><b>🐧 Passaggio per Linux: fai parlare il browser con la scheda</b></summary>

1. Apri il **Terminale**: premi **Ctrl + Alt + T**.
2. Esegui:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ti chiede la password del computer. Mentre scrivi non si vede
   niente; è normale, scrivila e premi **Invio**.

3. **Esci dalla sessione e rientra**, poi [controlla la versione del chip](#ss-chip).
   Torna al passo 2 solo se confermi che è **v1.x**.

</details>

Prossimo passo: [🔋 installa la batteria](#battery), oppure
[🩺 risoluzione dei problemi](#troubleshooting) se qualcosa è andato storto.

<a id="seedsigner"></a>

## 💻 SeedSigner 1: prepara il computer per la versione sperimentale

Questo è l’[adattamento sperimentale di kdmukai in MicroPython](https://github.com/kdmukai/seedsigner-micropython-builder) per la Waveshare da 3,5 pollici. Usa solo dati di prova. La versione ufficiale per Raspberry Pi usa un altro software.

Esegui i comandi nel **Terminale** con `esptool`, uno strumento del produttore del chip. Clicca su **copia**, incolla ogni comando e premi **Invio**.

<details>
<summary><b>🍎 Uso un Mac</b></summary>

1. Apri il **Terminale**: premi **Cmd + Spazio**, scrivi `Terminal` e
   premi **Invio**.

2. Installa **Homebrew**, l'installatore di app del Mac per il Terminale.
   Salta questo passo se ce l'hai già (`brew --version` mostra una
   versione).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Ti chiede la password del Mac. Mentre scrivi non si vede niente; è
   normale, scrivila e premi **Invio**.

   ⚠️ Quando finisce, mostra **Next steps** con due o tre comandi.
   Copia ed esegui anche quelli, altrimenti il Mac non trova `brew`.

3. Installa esptool:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 Uso Linux</b></summary>

1. Apri il **Terminale**: premi **Ctrl + Alt + T**.

2. Fai parlare il tuo utente con la scheda:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Ti chiede la password del computer. Mentre scrivi non si vede
   niente; è normale, scrivila e premi **Invio**.

3. Installa `esptool` e `unzip`, una riga alla volta:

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

4. **Esci dalla sessione del computer e rientra**, poi apri di nuovo il
   Terminale.

</details>

<details>
<summary><b>🪟 Uso Windows</b></summary>

1. Apri **PowerShell**: premi il **tasto Windows**, scrivi `powershell` e
   premi **Invio**.

2. Controlla di avere Python:

   ```powershell
   py --version
   ```

   Se non funziona, installa Python da
   [python.org](https://www.python.org/downloads/), poi chiudi
   PowerShell e riaprilo.

3. Installa esptool:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ Controlla che esptool funzioni:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

Deve mostrare **5.3 o più recente**. Una versione più vecchia non può
flashare i chip più recenti: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

Prossimo passo: [SeedSigner 2: collega la scheda e controlla il tuo chip](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: collega la scheda e controlla il tuo chip

La scheda arriva con una di due versioni del suo chip, **v1.x** sulle
schede più vecchie o **v3.x** su quelle più nuove, e ognuna ha bisogno
della sua build di SeedSigner. Questa pagina ti dice quale hai.

1. Collega il cavo USB-C alla porta della scheda con la scritta **UART**,
   e l'altra estremità al tuo computer.

2. Esegui la riga per il tuo computer:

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

3. Trova la riga che dice `ESP32-P4 (revision ...)`:

   - `revision v1.3` o qualsiasi **v1**: hai un chip **v1.x**.
   - `revision v3.0`, `v3.2` o qualsiasi **v3**: hai un chip **v3.x**.

   Annotalo: la pagina successiva te lo chiede.

Prossimo passo: [SeedSigner 3: scarica la build per il tuo chip](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3: scegli la build sperimentale per il tuo chip

Usa la versione del chip identificata in SeedSigner 2. Per **v1.x**, usa l’archivio di DIYbitcoin con la correzione del touch. Per **v3.x**, usa la build per lo schermo da 3,5 pollici del progetto MicroPython di kdmukai. Se hai dubbi, fermati.

<details open>
<summary><b>1️⃣ Il mio chip è v1.x</b></summary>

Clicca per scaricare
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
nella tua cartella **Download**.

Include una **correzione del touch** così scorrendo con il dito ti muovi
nei menu invece di premere un pulsante. La correzione è ancora una
[pull request aperta](https://github.com/kdmukai/esp-board-common/pull/21),
non ancora parte di SeedSigner. Provata su una scheda v1.3.

SHA256 dello zip:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ Il mio chip è v3.x</b></summary>

Le build di Keith arrivano da GitHub, e per scaricarle ti serve un
account GitHub gratuito.

1. Accedi su [github.com/login](https://github.com/login), oppure crea
   prima un account lì.
2. Apri
   [le ultime build sperimentali di kdmukai](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess).
3. Clicca la build **in cima** alla lista, che è la più recente.
4. Scorri fino ad **Artifacts** e clicca
   **flashable-dist-waveshare-esp32-p4-35** per scaricarla nella tua
   cartella **Download**.

   ⚠️ Controlla che il nome finisca con **35**. Quelli con `43` sono per
   la scheda da 4,3 pollici, e anche il file nella pagina Releases di
   Keith è quello da 4,3 pollici. Nessuno dei due si avvia su questa
   scheda.

</details>

Prossimo passo: [SeedSigner 4: decomprimi e flasha](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: decomprimi e flasha

1. Lascia la scheda collegata alla porta **UART**. Esegui **una sola**
   riga, quella per il tuo computer e il tuo chip. Va nella tua cartella
   Download, decomprime la build (o usa la cartella se il browser l'ha
   già decompressa) e la flasha.

   🍎 Mac, chip v1.x:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, chip v3.x:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, chip v1.x:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, chip v3.x:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, chip v1.x:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, chip v3.x:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   Ci vogliono circa 4 minuti, quindi non scollegare la scheda. Qualche
   avviso `Deprecated` all'inizio è innocuo.

   ✅ Quando finisce, la scheda si riavvia in SeedSigner. 🎉

2. Provalo con dati di prova: apri [testqrs.com](https://testqrs.com) sul
   tuo computer e punta la fotocamera della scheda sui suoi codici QR. Le
   sue parole seed sono pubbliche, quindi usale solo per fare pratica.

Prossimo passo: [🔋 installa la batteria](#battery), oppure
[🩺 risoluzione dei problemi](#troubleshooting) se qualcosa è andato storto.

<a id="battery"></a>

## 🔋 Installa la batteria

Per la Waveshare da 3,5 pollici con custodia, usa la batteria compatibile da 3,7 V e un piccolo cacciavite. Nella foto il connettore della batteria è in basso a destra.

1. Spegni la scheda e scollega il cavo USB. Togli i quattro coprivite sul retro.
2. Svita le quattro viti. Solleva il coperchio con cura. Il cavo dell’altoparlante è ancora collegato.
3. Trova la presa della batteria vicino all’angolo della scheda. Lascia collegato l’altoparlante.
4. Allinea il connettore della batteria in dotazione alla presa. Premi delicatamente, senza forzare.
5. Controlla che il connettore sia inserito a fondo. Tieni i due cavi lontani dai bordi del guscio.
6. Rimonta il coperchio e le viti. Premi PWR e verifica che lo schermo si accenda.

![Scheda Waveshare da 3,5 pollici con la custodia aperta e la batteria collegata](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Risoluzione dei problemi

| Vedi | Cosa fare |
|---|---|
| La finestra del browser non elenca nessuna scheda da scegliere | Usa **Chrome** o **Brave**, la porta **UART** e un cavo dati. 🐧 Fai il passaggio per Linux nella pagina di [Kern](#linux-kern) o di [KISS Signer](#linux-kiss). |
| `port is busy` o `could not open port` | Chiudi la pagina del flasher nel browser e qualsiasi altro Terminale che usa la scheda, poi riprova. |
| 🍎 `no matches found: /dev/cu.usbmodem*` o 🐧 `No such file or directory` | Il computer non vede la scheda: usa la porta **UART** e un cavo che sai che trasmette dati. |
| 🪟 Nessuna scheda nella finestra del browser, o esptool non trova nessuna scheda | Apri **Gestione dispositivi** e guarda sotto **Porte (COM e LPT)**. Se non compare nessuna nuova porta quando colleghi la scheda, installa il driver CH343 di WCH, il pacchetto `CH343SER` da wch-ic.com. |
| 🐧 `Permission denied`, oppure il browser non riesce ad aprire la scheda | Fai il passaggio per Linux, compresa l'uscita dalla sessione e il rientro. |
| `Failed to connect` | Chiudi qualsiasi altra cosa che usa la scheda, scollegala, ricollegala e riprova. |
| 🍎 `brew: command not found` | Esegui i comandi **Next steps** che Homebrew ha mostrato alla fine dell'installazione. |
| 🐧 `esptool: command not found` | Esci dalla sessione e rientra, poi apri un nuovo Terminale. |
| `requires chip revision in range` | La build non corrisponde al tuo chip: rifai [SeedSigner 2](#ss-chip) e scarica l'altra build. |
| `cd: no such file or directory: …` o `cd: …: No such file or directory` | La build non è nella tua cartella Download, oppure è la build dell'altro chip: rifai [SeedSigner 3](#ss-download). |
| Niente sullo schermo dopo il flash | Scollega, aspetta 3 secondi, ricollega. Controlla che la build corrisponda al tuo chip. |
| `esptool` non riesce a flashare il chip | Deve essere 5.3 o più recente: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 Crediti

- [Kern](https://github.com/odudex/Kern) di odudex.
- [SeedSigner · Porting sperimentale (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder) di kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) di DIYbitcoin.
