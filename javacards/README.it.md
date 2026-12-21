# 💳 Flashare le javacard: Satochip, Satodime, SeedKeeper e Keycard

Una javacard ha un **secure element**: un chip fatto per tenere al sicuro
segreti come le tue chiavi bitcoin, anche se qualcuno si impossessa della
carta. Puoi installarci sopra piccole app, chiamate **applet**. Questa
guida installa uno di quattro applet bitcoin open source su una javacard
J3H145 o J3R180 vergine:

- **Satochip:** un wallet bitcoin DIY da usare con Sparrow Wallet
- **Satodime:** una carta al portatore: chi ha in mano la carta possiede i
  bitcoin che contiene, come i contanti
- **SeedKeeper:** un backup cifrato, protetto da un PIN, per le parole del
  seed e la passphrase, le password, i descriptor dei wallet e altri
  segreti
- **Keycard:** un altro wallet bitcoin DIY da usare con Sparrow Wallet

Gli applet vengono da [Satochip](https://satochip.io) e
[Keycard](https://keycard.tech), e questa guida segue la guida
[Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY).

![Computer, lettore, carta e i quattro applet](images/00-overview.svg)

## 🧰 Materiale necessario

- 💳 Una javacard **J3H145** o **J3R180** vuota. Questa guida è stata fatta
  con una J3H145. Su una J3R180 finora è stato provato solo SeedKeeper.
  Comprala da [Crypto Guide](https://cryptoguide.tips/shop/),
  [XmrStreet](https://xmrstreet.store/product/smartcard-j3r180/) (solo
  J3R180), oppure da un fornitore Alibaba che trovi tu. Compra il tipo
  SECID, non il tipo EMV. Le vende anche
  [Satochip](https://satochip.io/product/card-for-diy-project/), ma lì
  costano di più. Se ti serve aiuto per trovare un fornitore, chiedi nella
  [chat di DIYbitcoin](https://t.me/DIYbitcoin).
- 🔌 Un **lettore di smart card USB**: una scatoletta che colleghi al
  computer e in cui infili la carta, con il chip davanti. Non usare
  l'**ACS ACR122U**, un lettore NFC su cui appoggi la carta: la
  [guida Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY#smartcard-readers)
  avverte che non è affidabile per installare applet e può rovinare la
  carta. Va bene per usare la carta una volta installato l'applet.
- 🛡️ Hai uno [ShieldSigner](https://github.com/3rdIteration/seedsigner)?
  Può installare questi applet sulla carta anche lui, al posto di un
  computer e un lettore.
- 💻 Un computer **Mac**, **Linux** (Debian, Ubuntu o Raspberry Pi OS) o
  **Windows**
- 🌐 Una connessione internet per i download

## 🛠️ Passo 1: prepara il computer (una volta sola)

Qui installi **Java** e **GlobalPlatformPro**, il comando `gp` che
mette gli applet sulla carta.

<details>
<summary><b>🍎 Uso un Mac</b></summary>

1. Apri il **Terminale**: premi **Cmd + Spazio**, scrivi `Terminal`,
   premi **Invio**.

2. Installa **Homebrew**, l'installatore di app del Mac per il Terminale.
   Salta questo passo se ce l'hai già (`brew --version` stampa una
   versione).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Ti chiede la password del Mac. Mentre scrivi non compare nulla; è
   normale, scrivila e premi **Invio**.

   ⚠️ Quando finisce, stampa **Next steps** con due o tre comandi.
   Copia ed esegui anche quelli, altrimenti il Mac non trova `brew`.

3. Installa Java:

   ```bash
   brew install --cask temurin
   ```

4. Installa GlobalPlatformPro:

   ```bash
   brew install martinpaljak/brew/gppro
   ```

</details>

<details>
<summary><b>🐧 Uso Linux</b></summary>

1. Apri il **Terminale**: premi **Ctrl + Alt + T**, oppure cerca
   **Terminale** tra le app.

2. Installa Java, git e il servizio per le smart card (`pcscd`):

   ```bash
   sudo apt update
   ```

   🔒 Ti chiede la password del computer. Mentre scrivi non compare nulla;
   è normale, scrivila e premi **Invio**.

   ```bash
   sudo apt install default-jre pcscd git
   ```

3. Scarica i file di [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY),
   che includono GlobalPlatformPro come `gp.jar`:

   ```bash
   git clone https://github.com/3rdIteration/Satochip-DIY.git ~/Satochip-DIY
   ```

4. Dagli il nome breve `gp`, così ogni comando di questa guida funziona
   così come è scritto:

   ```bash
   echo "alias gp='java -jar ~/Satochip-DIY/gp.jar'" >> ~/.bashrc
   ```

5. **Chiudi il Terminale e aprine uno nuovo**, così riconosce il nuovo
   nome.

</details>

<details>
<summary><b>🪟 Uso Windows</b></summary>

⚠️ Su Windows non è stato provato.

1. Installa Java: scarica **Temurin** da <https://adoptium.net> e
   installalo con le opzioni predefinite.

2. Scarica
   [gp.exe](https://github.com/3rdIteration/Satochip-DIY/raw/main/gp.exe)
   da [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) nella
   cartella **Download**.

3. Apri il **Prompt dei comandi**: premi il tasto **Windows**, scrivi
   `cmd`, premi **Invio**. Non serve avviarlo come amministratore.

4. Entra nella cartella Download:

   ```bat
   cd %USERPROFILE%\Downloads
   ```

5. Dove questa guida dice `gp`, scrivi invece `gp.exe`, per esempio
   `gp.exe --info`. Dove dice `cd ~/Downloads`, usa la riga del passo 4.

</details>

✅ Controlla che funzioni:

```bash
gp --version
```

Funziona se stampa qualche riga che inizia con `#` e nessun
`command not found`.

💡 Java stampa qualche riga che inizia con `WARNING:` ogni volta che `gp`
parte. Sono normali e puoi ignorarle.

## 🔌 Passo 2: controlla che il lettore veda la carta

Collega il lettore, inserisci la carta (con il chip davanti) ed esegui:

```bash
gp --info
```

✅ Se vedi delle righe `CPLC` e `Global Platform card`, il lettore e la
carta comunicano:

![Output di gp --info](images/01-gp-info.svg)

Ora guarda cosa c'è già sulla carta:

```bash
gp --list
```

Una carta vergine mostra solo quello che c'era di fabbrica: il card
manager (`ISD`) e un pacchetto (`A0000001515350`). Lasciali stare.

![gp --list su una carta vergine](images/02-gp-list-blank.svg)

### 🛑 Fermati se vedi "Card cryptogram invalid"

![Avviso Card cryptogram invalid](images/07-gp-cryptogram-stop.svg)

⚠️ Vuol dire che la carta è stata bloccata con chiavi che non hai. **Non
rieseguire il comando**: dopo qualche tentativo sbagliato la carta si
blocca per sempre. Chiedi le chiavi a chi ti ha venduto la carta.

## 📥 Passo 3: scarica il file dell'applet

Scarica il file dell'applet che vuoi nella cartella **Download**.
In ogni pagina, clicca sul nome del file sotto **Assets** per scaricarlo.

| Applet | File da scaricare | Si configura con |
|---|---|---|
| Satochip | [SatoChip-v0.15-0.1.cap](https://github.com/Toporin/SatochipApplet/releases/tag/v0.15-0.1) | Sparrow Wallet |
| Satodime | [Satodime-0.1-0.2.cap](https://github.com/Toporin/Satodime-Applet/releases/tag/v0.1-0.2) | Sato-Tools |
| SeedKeeper | [SeedKeeper-v0.2-0.1.cap](https://github.com/Toporin/Seedkeeper-Applet/releases/tag/v0.2-0.1) | Sato-Tools |
| Keycard | [keycard_v3.2.cap](https://github.com/keycard-tech/status-keycard/releases/tag/3.2) | Sparrow Wallet |

<details>
<summary><b>💡 Perché queste versioni e non le più recenti?</b></summary>

- **Satochip v0.15, non v0.16:** la v0.16 (ottobre 2026) ha cambiato il
  modo in cui la carta applica il tweak alle chiavi taproot, e Sparrow
  2.5.5 manda ancora il vecchio formato, quindi un wallet taproot in
  Sparrow non riesce a firmare con una carta v0.16. Native SegWit
  funziona con entrambe.
- **Satodime v0.1-0.2** è l'ultima release stabile; le build v0.2 sono
  ancora segnate come beta.
- **Keycard 3.2, non 4.0:** Keycard 4.0 (settembre 2026) ha cambiato il
  modo in cui la carta e il computer impostano la loro connessione
  cifrata, e Sparrow 2.5.5 usa ancora il vecchio metodo.

Usa le versioni più recenti quando Sparrow si sarà aggiornato.

</details>

<details>
<summary><b>🔍 Facoltativo: controlla che il file non sia stato manomesso</b></summary>

Entra nella cartella Download:

```bash
cd ~/Downloads
```

🍎 Mac:

```bash
shasum -a 256 SatoChip-v0.15-0.1.cap
```

🐧 Linux:

```bash
sha256sum SatoChip-v0.15-0.1.cap
```

🪟 Windows:

```bat
certutil -hashfile SatoChip-v0.15-0.1.cap SHA256
```

Il lungo codice che stampa deve corrispondere a quello nella pagina della
release:

- `SatoChip-v0.15-0.1.cap`:
  `83b117ebe047acdb1a171196c709016329ae0d221f9c4d0c606076a634ecdc2a`
- `keycard_v3.2.cap`:
  `9ed83c56e64cfb00d732cab4705e6f339fa1f039507ad86de7028bb3056675e8`

</details>

<a id="step-4"></a>

## ⚡ Passo 4: metti l'applet sulla carta

🔄 Vuoi sostituire l'applet sulla carta con un altro? Prima rimuovi il
vecchio, poi installa il nuovo: vedi
[Passare a un altro applet](#switching) più sotto.

Entra nella cartella Download, dove si trova il file:

```bash
cd ~/Downloads
```

Poi esegui **solo la riga del tuo applet**:

Satochip:

```bash
gp --install SatoChip-v0.15-0.1.cap
```

Satodime:

```bash
gp --install Satodime-0.1-0.2.cap
```

SeedKeeper:

```bash
gp --install SeedKeeper-v0.2-0.1.cap
```

Keycard (le impostazioni in più lo rendono il wallet che Sparrow cerca):

```bash
gp --install keycard_v3.2.cap --applet A000000804000101 --create A00000080400010101
```

✅ Finisce con una riga `loaded:`:

![Output di gp --install](images/03-gp-install-satochip.svg)

![gp --install per Keycard](images/09-gp-install-keycard.svg)

✅ Esegui di nuovo `gp --list`. Una nuova riga che inizia con `APP` e
finisce con `SELECTABLE` vuol dire che l'applet è installato e pronto:

![gp --list con Satochip installato](images/04-gp-list-satochip.svg)

Ora vai al passo di configurazione del tuo applet:

- Satochip: [Passo 5a](#step-5a)
- SeedKeeper o Satodime: [Passo 5b](#step-5b)
- Keycard: [Passo 5c](#step-5c)

<a id="step-5a"></a>

## Passo 5a: configura Satochip in Sparrow

👛 Scarica Sparrow Wallet per il tuo computer da
<https://sparrowwallet.com/download/>.

Imposti il PIN e carichi le 12 parole del seed direttamente da Sparrow;
l'app Satochip non serve. Lascia la carta nel lettore per tutto il tempo.

1. Crea un nuovo wallet in Sparrow e dagli un nome. Sotto **Keystores**,
   scegli **Connected Hardware Wallet** e premi **Scan...**

   ![Connected Hardware Wallet, Scan](images/sparrow-1-scan.webp)

2. Sparrow trova la **Satochip**. Premi **Import Keystore**.

   ![Sparrow trova la Satochip](images/sparrow-2-found.webp)

3. Sparrow ti chiede di scegliere un PIN (**Choose a PIN code**). Scrivi
   un PIN.

   ![Choose a PIN code](images/sparrow-3-choose-pin.webp)

4. Sparrow dice **Card not initialized**. Scrivi di nuovo lo stesso PIN
   nella casella e premi **Initialize**.

   ![Card not initialized, Initialize](images/sparrow-4-initialize.webp)

5. Si apre la finestra **Satochip Seed Words**. Premi **Generate New** per
   avere 12 parole del seed nuove, oppure scrivi 12 parole del seed che
   hai già. ✍️ **Scrivi le 12 parole del seed su carta**, poi premi
   **OK**. Sparrow le carica sulla carta, senza passphrase.

   💡 Sparrow crea queste 12 parole del seed sul tuo computer, quindi per
   dei risparmi veri usa un computer di cui ti fidi.

   ![Satochip Seed Words](images/sparrow-5-seed-words.webp)

6. ✅ **Card Initialized**. Premi **OK**.

   ![Card Initialized](images/sparrow-6-initialized.webp)

7. Di nuovo sulla riga della Satochip, premi ancora **Import Keystore**.

   ![Di nuovo Import Keystore](images/sparrow-7-import-keystore.webp)

8. 🎉 Il wallet ora mostra la tua Satochip, con la sua fingerprint: un
   codice breve che identifica le tue chiavi. Premi **Apply** per salvare
   il wallet.

   ![Il wallet finito in Sparrow](images/sparrow-8-wallet.webp)

🔢 Sparrow dà alla carta **5 tentativi di PIN**. Dal keystore puoi anche
cambiare il PIN più avanti con **Change Pin**.

<a id="step-5b"></a>

## Passo 5b: configura SeedKeeper o Satodime in Sato-Tools

🧰 Scarica Sato-Tools per il tuo computer da
<https://github.com/Toporin/Satochip-Utils/releases> (questa guida ha
usato la 0.4.0-beta).

Apri Sato-Tools con la carta nel lettore e premi **Let's go!**

![Schermata di benvenuto di Sato-Tools](images/satotools-0-welcome.webp)

💡 **Se Sato-Tools non vede una carta che hai appena flashato, chiudi e
riapri l'app.**

### SeedKeeper

1. Sato-Tools dice **Your SeedKeeper is connected**. Premi
   **Setup my card**.

   ![Your SeedKeeper is connected](images/satotools-seedkeeper-1-connected.png)

2. Scrivi un PIN in **New PIN code** e di nuovo in **Confirm PIN code**
   (da 4 a 16 caratteri), poi premi **Save PIN**.

   ![Setup my card](images/satotools-seedkeeper-2-setup-pin.png)

3. ✅ **Your card is now setup!** Premi **Ok**.

   ![Your card is now setup](images/satotools-seedkeeper-3-success.webp)

4. 🎉 Il menu ora ha **My secrets**, **Generate secret**, **Import secret**,
   **Backup card** e **Card logs**. La tua SeedKeeper è pronta a
   conservare parole del seed, passphrase, password e descriptor dei
   wallet.

   ![SeedKeeper pronta](images/satotools-seedkeeper-4-ready.png)

### Satodime

1. Sato-Tools dice **Your Satodime is connected**, con tre vault:
   **Vault #0**, **Vault #1** e **Vault #2**.

   ![Your Satodime is connected](images/satotools-satodime-1-connected.webp)

2. **Overview** mostra tutti e tre i vault come **uninitialized**: non c'è
   ancora niente sigillato dentro.

   ![I miei vault](images/satotools-satodime-2-vaults.png)

3. **About** mostra la versione dell'applet e **Card has no owner**.
   **Take ownership** rende questo computer il proprietario della carta,
   cosa che ti serve prima di sigillare un vault.

   ![About, Take ownership](images/satotools-satodime-3-about.png)

4. 🎉 Premi **Take ownership**. About ora dice **You are the owner**, e il
   pulsante diventa **Transfer ownership**, che usi quando passi la carta
   a qualcun altro.

💡 **Sigillare** un vault crea un indirizzo bitcoin per quel vault, con la
chiave privata nascosta dentro la carta. **Togliere il sigillo** mostra la
chiave privata, così i bitcoin si possono spostare. Prima di accettare una
Satodime come pagamento, controlla che i suoi vault siano ancora
sigillati.

### 📱 Sul telefono

SeedKeeper e Satodime hanno anche delle app per telefono. Appoggia la
carta sul retro di un telefono con NFC per usarla lì.

### ❓ Perché dice "Genuine: NO"?

Le carte comprate da Satochip arrivano con un certificato di Satochip
caricato in fabbrica, e **Genuine** controlla che ci sia. Una carta DIY che
hai flashato da te non ha quel certificato, quindi mostra sempre
**Genuine: [NO]**. L'applet funziona esattamente allo stesso modo.

<a id="step-5c"></a>

## Passo 5c: configura Keycard in Sparrow

👛 Scarica Sparrow Wallet per il tuo computer da
<https://sparrowwallet.com/download/> se non l'hai già fatto.

Keycard si configura esattamente come Satochip, con due differenze: il
PIN è di **esattamente 6 cifre**, e la carta permette solo **3 PIN
sbagliati**.

1. Crea un nuovo wallet, scegli **Connected Hardware Wallet**, premi
   **Scan...** Sparrow trova la **Keycard**. Premi **Import Keystore**.

   ![Sparrow trova la Keycard](images/keycard-1-found.webp)

2. Scegli un PIN di **esattamente 6 cifre**. Con uno più corto o più lungo
   compare **PIN length must be between 6 and 6 characters**.

   ![Il PIN deve essere di 6 cifre](images/keycard-2-pin-error.webp)

3. Scrivi di nuovo lo stesso PIN e premi **Initialize**. Si apre la stessa
   finestra delle parole del seed di Satochip ([Passo 5a](#step-5a), punto 5): premi **Generate New** o
   scrivi le tue, ✍️ **scrivi su carta le 12 parole del seed**, poi premi **OK**.
   ✅ **Card Initialized**: premi **OK**.

   ![Card Initialized](images/keycard-3-initialized.webp)

4. 🎉 Premi di nuovo **Import Keystore**. Il wallet ora mostra la tua
   Keycard, con la sua fingerprint. Premi **Apply** per salvare il wallet.

   ![Il wallet Keycard finito in Sparrow](images/keycard-4-wallet.webp)

⚠️ **Le tue 12 parole del seed sono l'unico modo per tornare indietro.**
Dopo 3 PIN sbagliati la Keycard si blocca, e Sparrow non ti dà nessun modo
per sbloccarla. Se succede, rimuovi Keycard, installala di nuovo e
reinserisci le tue 12 parole del seed in Sparrow.

<a id="switching"></a>

## 🔄 Passare a un altro applet

⚠️ **Rimuovere un applet cancella tutto quello che contiene**, compreso il
seed su una Satochip o una Keycard e i segreti su una SeedKeeper. Fallo
solo quando hai le 12 parole del seed scritte su carta o il wallet è solo
di prova. La carta in sé non si rovina e puoi flasharla di nuovo tutte le
volte che vuoi.

![Disinstallare cancella, installare riparte da zero](images/08-swap.svg)

1. Entra nella cartella Download, dove si trovano i file degli applet:

   ```bash
   cd ~/Downloads
   ```

2. Non sai cosa c'è sulla carta? Esegui `gp --list`: la riga `APP` lo
   mostra.

3. Rimuovi l'applet che c'è ora sulla carta. Esegui **solo la sua riga**:

   Satochip:

   ```bash
   gp --uninstall SatoChip-v0.15-0.1.cap
   ```

   Satodime:

   ```bash
   gp --uninstall Satodime-0.1-0.2.cap
   ```

   SeedKeeper:

   ```bash
   gp --uninstall SeedKeeper-v0.2-0.1.cap
   ```

   Keycard:

   ```bash
   gp --delete A0000008040001 -f
   ```

4. ✅ Esegui di nuovo `gp --list`. Devono restare solo il card manager
   (`ISD`) e il pacchetto di fabbrica (`A0000001515350`).

5. Installa il nuovo applet ([Passo 4](#step-4)) e configuralo
   ([Passo 5a](#step-5a), [5b](#step-5b) o [5c](#step-5c)).

Per esempio:

![Sostituire Satochip con Satodime](images/05-gp-swap-to-satodime.svg)

![Sostituire Satodime con SeedKeeper](images/06-gp-swap-to-seedkeeper.svg)

## 🩺 Risoluzione dei problemi

| Vedi | Cosa fare |
|---|---|
| 🍎 `brew: command not found` | Esegui i comandi **Next steps** che Homebrew ha stampato alla fine dell'installazione. |
| 🐧 `gp: command not found` | Chiudi il Terminale e aprine uno nuovo. |
| `No such file` o `does not exist` | Esegui prima `cd ~/Downloads`, e controlla che il file sia in Download. |
| `Card cryptogram invalid` | La carta è bloccata con altre chiavi. Fermati, non riprovare. |
| `LOAD failed: 0x6438` | L'applet è stato compilato per una Java Card più recente di quella della carta. |
| `INSTALL ... failed: 0x6444` o `0x6F00` | Alla carta manca una funzione che serve all'applet. |
| `gp --install` fallisce su una carta che ha già un applet | Esegui `gp --list`. Se c'è una riga `APP`, prima rimuovi quell'applet (vedi [Passare a un altro applet](#switching)). |
| **Scan...** di Sparrow non trova niente | Chiudi Sato-Tools e ogni altra app per carte, togli la carta e rimettila, poi premi di nuovo **Scan...** |
| PIN dimenticato, o carta bloccata dopo troppi PIN sbagliati | Rimuovi l'applet e installalo di nuovo (questo cancella la carta), poi ripristina le tue 12 parole del seed. |
| Sato-Tools non vede la carta | Chiudi e riapri Sato-Tools. |
| `gp` non trova nessun lettore, o dice che non c'è nessuna carta | Inserisci la carta con il chip davanti. Se dice ancora che non c'è nessuna carta, il lettore si è bloccato: scollegalo dal computer, ricollegalo con la carta dentro e riprova. 🐧 Poi esegui `sudo systemctl restart pcscd`. |

## 🚀 Per andare oltre

- 🎥 [Video: flashare 7 applet diversi su queste carte](https://www.youtube.com/watch?v=j13XrvPFZk0)
- 🔒 Blocca la carta con una tua chiave, così nessun altro può cambiare
  quello che c'è installato:
  [Satochip-DIY: Locking Javacards](https://github.com/3rdIteration/Satochip-DIY#locking-javacards-optional)
- 🏗️ Compila gli applet da te. I file qui sopra li ha compilati qualcun
  altro, quindi ti fidi che corrispondano al codice sorgente pubblico.
  Compilarli da te dal codice sorgente vuol dire che quello che finisce
  sulla tua carta è esattamente il codice che chiunque può leggere:
  [Satochip-DIY: Building](https://github.com/3rdIteration/Satochip-DIY#harder-but-better-method---building-on-your-own-pc)

## 🙏 Crediti

- 🙌 [Toporin](https://github.com/Toporin), creatore di
  [Satochip](https://satochip.io), per gli applet Satochip, Satodime e
  SeedKeeper e per Sato-Tools.
- 🛠️ [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) di
  3rdIteration, la guida DIY che questa segue, con i suoi elenchi di carte
  e lettori provati e `gp.jar`.
- [Keycard](https://github.com/keycard-tech/status-keycard) per l'applet
  Keycard.
- 💳 [GlobalPlatformPro](https://github.com/martinpaljak/GlobalPlatformPro)
  di Martin Paljak per caricare gli applet sulla carta.
