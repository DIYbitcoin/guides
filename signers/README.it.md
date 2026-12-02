# 📟 Signer DIY: SeedSigner, Kern e KISS Signer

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

⚠️ **Tutti e tre sono versioni preliminari su questa scheda. Usa solo
parole seed di prova e testnet (bitcoin di prova senza valore) o importi
minimi, mai i tuoi veri risparmi.**

### 🧰 Cosa ti serve

- 📟 La scheda Waveshare da 3,5 pollici
- 🔌 Un cavo USB-C che trasmetta dati. Un cavo di sola ricarica alimenta
  la scheda, ma il computer non vede niente.
- 💻 Un computer: un Mac o Linux per SeedSigner; qualsiasi computer con
  **Chrome** o **Brave** per Kern e KISS Signer

### 👉 Scegli il tuo signer

Ognuno è un percorso completo, dal collegamento della scheda alla prima
schermata del signer. Segui solo quello che scegli.

- 🌐 **[Kern](#kern):** il più facile. Si flasha in Chrome o Brave con
  pochi clic.
- 🌐 **[KISS Signer](#kiss):** anche questo si flasha in Chrome o Brave.
- 💻 **[SeedSigner](#seedsigner):** si flasha digitando alcuni comandi
  nel Terminale. Quattro pagine brevi.

<a id="kern"></a>

## 🌐 Kern

Ti serve **Chrome** o **Brave**. Safari e Firefox non possono flashare.

1. Collega il cavo USB-C alla porta della scheda con la scritta **UART**,
   e l'altra estremità al tuo computer.

   🐧 **Su Linux**, fai prima il [passaggio per Linux](#linux-kern) qui
   sotto.

2. Apri il [flasher web di Kern](https://odudex.github.io/Kern/flash/).
3. Lascia selezionato **📦 Latest CI Build**.
4. In **Board**, scegli **Waveshare ESP32-P4 3.5" (320×480 SPI)**. La
   lista parte da un'altra scheda, quindi controlla di aver scelto questa.
5. Clicca **🔌 Connect**. Si apre una piccola finestra: scegli la tua
   scheda (🍎 il suo nome contiene `usbmodem`, 🐧 `ttyACM`), poi clicca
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

📦 Le [release ufficiali di Kern](https://github.com/odudex/Kern/releases)
coprono solo i chip **v1.x**, quindi usa il flasher web.

Prossimo passo: [🔋 installa la batteria](#battery), oppure
[🩺 risoluzione dei problemi](#troubleshooting) se qualcosa è andato storto.

<a id="kiss"></a>

## 🌐 KISS Signer

Ti serve **Chrome** o **Brave**. Safari e Firefox non possono flashare.

1. Collega il cavo USB-C alla porta della scheda con la scritta **UART**,
   e l'altra estremità al tuo computer.

   🐧 **Su Linux**, fai prima il [passaggio per Linux](#linux-kiss) qui
   sotto.

2. Apri la [pagina di installazione di KISS Signer](https://diybitcoin.github.io/kiss-signer/).
3. In **Which board is it?**, scegli **Waveshare 3.5in**.
4. Spunta la casella **This erases the device. I'm starting with keys that
   hold nothing.**
5. Clicca **Connect and install**. Si apre una piccola finestra: scegli la
   tua scheda (🍎 il suo nome contiene `usbmodem`, 🐧 `ttyACM`), poi
   clicca **Connetti**.
6. Nella finestra successiva, clicca **Install KISS Signer (Waveshare
   3.5in)**. Spunta **Erase device**, clicca **Next**, poi clicca
   **Install**. Aspetta, senza scollegare.

   ✅ Compare **Installation complete!**

7. Scollega la scheda, aspetta 3 secondi e ricollegala.

   ✅ La scheda si avvia su **FRUIT ISLAND**, il gioco che KISS Signer
   mostra per primo. 🎉

8. Lo schermo resta nero? La tua scheda ha il chip più recente **v3.x**, e
   questa release è per v1.x. Flashala di nuovo dal
   [test installer](https://diybitcoin.github.io/kiss-signer/test/): scegli
   la tua scheda in **1. Your board**, poi clicca **Connect and install**.
   Legge il tuo chip e sceglie la versione adatta.

   ⚠️ Il test installer contiene versioni di prova non firmate, non
   ancora provate su una vera scheda v3.x.

<details id="linux-kiss">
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

Prossimo passo: [🔋 installa la batteria](#battery), oppure
[🩺 risoluzione dei problemi](#troubleshooting) se qualcosa è andato storto.

<a id="seedsigner"></a>

## 💻 SeedSigner 1: prepara il tuo computer

SeedSigner per questa scheda è una versione preliminare di Keith
(kdmukai). Lo flashi digitando comandi nel **Terminale** con `esptool`,
uno strumento del produttore del chip. Ogni comando qui sotto ha un
pulsante **copia**: copialo, incollalo nel Terminale e premi **Invio**.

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

✅ Controlla che esptool funzioni:

```bash
esptool version
```

Deve mostrare **5.3 o più recente**. Una versione più vecchia non può
flashare i chip più recenti: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`.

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

3. Trova la riga che dice `ESP32-P4 (revision ...)`:

   - `revision v1.3` o qualsiasi **v1**: hai un chip **v1.x**.
   - `revision v3.0`, `v3.2` o qualsiasi **v3**: hai un chip **v3.x**.

   Annotalo: la pagina successiva te lo chiede.

Prossimo passo: [SeedSigner 3: scarica la build per il tuo chip](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3: scarica la build per il tuo chip

Usa **solo la build per il tuo chip** trovato in SeedSigner 2. L'altra
non si avvia.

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
   [le ultime build di SeedSigner](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess).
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

La scheda arriva con una piccola batteria e un piccolo cacciavite, così
può funzionare senza cavo.

1. Sul retro della custodia, togli con le unghie i quattro piccoli
   coperchietti. Sotto ci sono le viti.
2. Svita le quattro viti con il cacciavite e solleva il retro della
   custodia.
3. Inserisci lo spinotto della batteria nel connettore della batteria, in
   basso a destra sulla scheda. Entra solo in un verso, quindi se non
   entra giralo. Non forzarlo.
4. ✅ Accanto al pulsante di accensione dovrebbe accendersi una luce
   verde.
5. Rimetti il retro della custodia e riavvitalo. La custodia si chiude
   normalmente con la batteria dentro.

![Scheda Waveshare da 3,5 pollici con la custodia aperta e la batteria collegata](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Risoluzione dei problemi

| Vedi | Cosa fare |
|---|---|
| La finestra del browser non elenca nessuna scheda da scegliere | Usa **Chrome** o **Brave**, la porta **UART** e un cavo dati. 🐧 Fai il passaggio per Linux nella pagina di [Kern](#linux-kern) o di [KISS Signer](#linux-kiss). |
| `port is busy` o `could not open port` | Chiudi la pagina del flasher nel browser e qualsiasi altro Terminale che usa la scheda, poi riprova. |
| 🍎 `no matches found: /dev/cu.usbmodem*` o 🐧 `No such file or directory` | Il computer non vede la scheda: usa la porta **UART** e un cavo che sai che trasmette dati. |
| 🐧 `Permission denied`, oppure il browser non riesce ad aprire la scheda | Fai il passaggio per Linux, compresa l'uscita dalla sessione e il rientro. |
| `Failed to connect` | Chiudi qualsiasi altra cosa che usa la scheda, scollegala, ricollegala e riprova. |
| 🍎 `brew: command not found` | Esegui i comandi **Next steps** che Homebrew ha mostrato alla fine dell'installazione. |
| 🐧 `esptool: command not found` | Esci dalla sessione e rientra, poi apri un nuovo Terminale. |
| `requires chip revision in range` | La build non corrisponde al tuo chip: rifai [SeedSigner 2](#ss-chip) e scarica l'altra build. |
| `cd: no such file or directory: …` o `cd: …: No such file or directory` | La build non è nella tua cartella Download, oppure è la build dell'altro chip: rifai [SeedSigner 3](#ss-download). |
| Niente sullo schermo dopo il flash | Scollega, aspetta 3 secondi, ricollega. Controlla che la build corrisponda al tuo chip. |
| `esptool` non riesce a flashare il chip | Deve essere 5.3 o più recente: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`. |

## 🙏 Crediti

- [Kern](https://github.com/odudex/Kern) di odudex.
- [SeedSigner](https://github.com/kdmukai/seedsigner-micropython-builder) di kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) di DIYbitcoin.
