# 🧰 Strumenti utili

Strumenti gratuiti creati da altre persone del mondo bitcoin che aiutano
con ciò che queste guide configurano. Ogni voce spiega cosa fa, come si
usa e perché è utile.

## 🖥️ Strumenti per il nodo

Per un nodo configurato con la [guida al nodo](../nodes/), o qualsiasi
nodo Bitcoin Core.

### 📊 Addrman health dashboard

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
codice su [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**Cos'è:** il tuo nodo tiene una rubrica di altri nodi bitcoin a cui può
collegarsi, salvata in un file chiamato `peers.dat`. Questa pagina legge
quel file e controlla che sia in buona salute: che la maggior parte
degli indirizzi funzioni ancora, e che provengano da molte reti e
provider diversi. Se la tua rubrica è piena di indirizzi morti o tutti
simili, è più facile per qualcuno circondare il tuo nodo con i propri
nodi e mostrargli una visione falsa di bitcoin (un "eclipse attack").

**Perché è utile:** vedi a colpo d'occhio se il tuo nodo è ben
collegato, con una spunta o una croce per ogni controllo e i grafici
sotto.

**Come si usa:**

1. Sul tuo computer, non sul nodo, copia la rubrica dal nodo nella tua
   cartella Download:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. Apri la dashboard e clicca **Choose peers.dat**, poi scegli il file
   in Download.
3. Quando hai finito, cancella la copia in Download.

🔒 **Privacy:** `peers.dat` non contiene chiavi, monete o wallet, solo
indirizzi di altri nodi. Il codice della pagina apre il file dentro il
tuo browser e non invia niente da nessuna parte. Comunque, non
pubblicare il file né screenshot del file, perché la lista può aiutare
qualcuno a individuare il tuo nodo.

🧅 Se il tuo nodo usa solo Tor (passo 10 della guida al nodo), la maggior
parte degli indirizzi sarà `.onion`. È normale.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**Cos'è:** il Bitcoin Network Operations Collective, un forum pubblico
dove chi gestisce nodi e i ricercatori condividono ciò che vedono sulla
rete bitcoin: peer strani, messaggi falliti, interruzioni e nuovi
strumenti di monitoraggio. La addrman dashboard qui sopra è stata
condivisa lì per la prima volta.

**Perché è utile:** non è uno strumento da eseguire, è il posto dove
guardare quando il tuo nodo fa qualcosa di strano. Cerca prima lì, e se
nessuno l'ha ancora visto, pubblica cosa mostra il `debug.log` del tuo
nodo. Per leggere non serve un account.

## 📟 Strumenti per il signer

### 🧪 Invii di prova su signet

Signet è una rete bitcoin di prova: le monete sono gratuite e non valgono
niente, quindi puoi inviare e ricevere con il tuo signer senza rischi.

🌐 Monete signet gratuite: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Prepara Sparrow**

- Installa Sparrow da [sparrowwallet.com/download](https://sparrowwallet.com/download/)
- Avvialo su signet:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- Nella prima schermata: Configure Server > Public Server > mempool.space

**2. Imposta il tuo signer su testnet** (prima di caricare le tue parole seed)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: pulsante delle impostazioni nella schermata iniziale > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Aggiungi il tuo signer a Sparrow**

- File > New Wallet > scrivi un nome > Create Wallet
- Clicca Airgapped Hardware Wallet, poi Scan… accanto al tuo signer
  (non c'è? usa SeedSigner > Scan…)
- Mostra il QR della chiave pubblica del signer alla fotocamera del
  portatile:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Clicca Apply

**4. Ottieni monete gratuite**

- In Sparrow clicca Receive e copia l'indirizzo
- Incollalo su [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)
- Aspetta in Transactions, possono volerci alcuni minuti

**5. Invia**

- Send: inserisci un indirizzo e un importo > Create Transaction >
  Finalize Transaction for Signing > Show QR
- Scansiona il QR con il tuo signer, controlla indirizzo e importo,
  firma:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- In Sparrow clicca Scan QR e mostra il QR firmato
- Facoltativo: controllala prima con lo strumento di anteprima qui sotto
- Clicca Broadcast Transaction

### 🔍 Controlla una transazione prima di inviarla

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(per bitcoin veri: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**Cos'è:** incolli una transazione firmata e vedi esattamente quali
indirizzi ricevono quanto, prima che parta qualsiasi cosa.

**Come si usa:**

1. In Sparrow, dopo aver scansionato di nuovo il QR firmato, copia la
   transazione firmata
2. Apri la pagina di anteprima e attiva la **modalità offline**, così la
   pagina non cerca le tue monete sul server di mempool.space
3. Incolla e clicca Preview
4. Controlla che indirizzi e importi corrispondano a ciò che volevi
   inviare. Poi torna su Sparrow per trasmetterla, non su questa pagina

### 🔩 Scegli un backup in metallo per le tue parole seed

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**Cos'è:** Jameson Lopp ha testato 75 backup in metallo per parole seed
contro fuoco, ruggine e schiacciamento, e ha dato un voto a ciascuno.

**Perché è utile:** la carta brucia e si bagna. Qui vedi quali backup in
metallo sopravvivono, e i kit DIY economici prendono buoni voti: SAFU
Ninja DIY (A-, circa 15 $) e Steel Wallet DIY (A, circa 20 $).

## 🕵️ Strumenti per la privacy

### 🔎 Scopri cosa rivela una transazione

🌐 [am-i.exposed](https://am-i.exposed/),
codice su [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**Cos'è:** uno scanner per la privacy. Incolli una transazione, un
indirizzo o una transazione non firmata da Sparrow, e ti dà un punteggio
da 0 a 100 con ciò che può capire chi osserva la blockchain: quale output
è probabilmente il tuo resto, quali monete sembrano della stessa persona,
importi tondi che tradiscono il pagamento, e altro.

**Perché è utile:** puoi scoprire un errore di privacy prima di firmare,
quando si può ancora correggere, per esempio scegliendo altre monete in
Sparrow.

**Come si usa:**

1. In Sparrow, dopo **Finalize Transaction for Signing**, clicca
   **File > Save PSBT > To Clipboard > As Base64**
2. Apri [am-i.exposed](https://am-i.exposed/), incollala nel riquadro e
   leggi i risultati
3. Correggi quello che puoi in Sparrow, poi firma con il tuo signer come
   al solito

🔒 **Privacy:** incollare così una transazione non firmata non la invia da
nessuna parte, il controllo lo fa il tuo browser. Non premere **Look up on
mempool.space** nella pagina dei risultati. Direbbe a mempool.space quali
monete stai per spendere e dove vanno.

Cercare un indirizzo o l'ID di una transazione interroga sempre
mempool.space, che così vede il tuo indirizzo IP accanto a ciò che hai
cercato. Per queste ricerche usa Tor Browser.
