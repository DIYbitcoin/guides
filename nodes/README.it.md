# 🖥️ Il tuo nodo bitcoin

Usa il tuo nodo per controllare i pagamenti e inviare transazioni. Parti dalle basi o passa subito al montaggio.

<div class="node-paths">
  <a href="#understand-node"><strong>Come funziona un nodo</strong> <span>Convalida, spazio su disco e prima sincronizzazione</span></a>
  <a href="#node-software"><strong>Scegli il software</strong> <span>Confronta quattro guide ufficiali</span></a>
  <a href="#odroid"><strong>Assembla un ODROID-M1</strong> <span>Debian, Bitcoin Core, Tor ed electrs</span></a>
  <a href="#after-install"><strong>Dopo l’installazione</strong> <span>Controlla la sincronizzazione e collega Sparrow</span></a>
</div>

<a id="understand-node"></a>

## Come funziona un nodo

Un nodo verifica che i blocchi e le transazioni ricevuti rispettino le regole di Bitcoin. Collega il wallet al tuo nodo per controllare il saldo senza inviare i tuoi indirizzi al server di qualcun altro.

- Un **nodo di archivio** conserva tutti i blocchi. Usa questa modalità per l’ODROID-M1 perché [electrs](https://github.com/romanz/electrs/blob/master/doc/config.md) richiede la cronologia completa.
- Un **nodo in modalità pruning** convalida la catena e cancella i blocchi più vecchi per liberare spazio. Per ripristinare un vecchio wallet potresti doverli scaricare di nuovo.

### Prima sincronizzazione

Il tuo nodo scarica i blocchi dagli altri nodi e li verifica. Possono volerci giorni. Lascialo acceso e connesso. Il server Electrum potrebbe richiedere altro tempo per indicizzare la catena.

[Scegli l’hardware](#node-hardware) · [Approfondisci i nodi completi](https://bitcoin.org/en/full-node)

<a id="node-software"></a>

## Scegli il software

Apri un progetto per le istruzioni ufficiali. La difficoltà è una nostra stima. Prima di scrivere l’immagine fai un backup del disco di destinazione. L’installazione può cancellarlo.

<div class="node-list">
  <details>
    <summary><strong>myNode</strong> <span>Mini PC · Raspberry Pi 5</span> <small>Base</small></summary>
    <p>Per gestire Bitcoin e Lightning dallo stesso pannello, scrivi l’immagine di myNode OS su una chiavetta USB e collega un SSD separato per i dati. Nella guida scegli Build Your Own Device.</p>
    <div class="node-guides">
      <a href="https://docs.mynodebtc.com/intro/getting-started">Monta il tuo myNode</a>
    </div>
  </details>
  <details>
    <summary><strong>RaspiBlitz</strong> <span>Raspberry Pi 4 / 5</span> <small>Intermedio</small></summary>
    <p>Per dedicare il Pi a Bitcoin e Lightning, collega un SSD. Scrivi l’immagine FATPACK su una microSD per partire con l’interfaccia web.</p>
    <div class="node-guides">
      <a href="https://docs.raspiblitz.org/docs/setup/get-hardware">Componenti</a>
      <a href="https://docs.raspiblitz.org/docs/setup/software-setup/download">Scrivi l’immagine</a>
    </div>
  </details>
  <details>
    <summary><strong>Umbrel</strong> <span>Mini PC · Raspberry Pi 4 / 5</span> <small>Base</small></summary>
    <p>Per un server domestico con un catalogo di app, installa umbrelOS per il tuo hardware. Poi installa e apri Bitcoin Node per avviare la sincronizzazione.</p>
    <div class="node-guides">
      <a href="https://umbrel.com/downloads">Installa umbrelOS</a>
      <a href="https://umbrel.com/support/bitcoin/running-a-bitcoin-node">Configura Bitcoin Node</a>
    </div>
  </details>
  <details>
    <summary><strong>Start9</strong> <span>x86_64 · Raspberry Pi 4</span> <small>Intermedio</small></summary>
    <p>Per gestire servizi e backup, installa StartOS da USB sul PC o usa l’immagine per il Pi. Completa la configurazione e installa Bitcoin dal Marketplace.</p>
    <div class="node-guides">
      <a href="https://docs.start9.com/start-os/installing-startos.html">Installa StartOS</a>
      <a href="https://docs.start9.com/start-os/initial-setup.html">Prima configurazione</a>
      <a href="https://docs.start9.com/bitcoin-guides/">Servizi Bitcoin</a>
    </div>
  </details>
</div>

<small class="node-check">Guide ufficiali verificate · <time datetime="2026-12-23">2026-12-23</time></small>

<a id="node-hardware"></a>

## Scegli l’hardware

Un mini PC con SSD interno è un buon punto di partenza. Se hai già un Raspberry Pi, verifica il modello, l’alimentatore e il tipo di disco nell’elenco dei componenti del progetto.

Per l’archivio completo e gli indici, un SSD da 2 TB lascia spazio per la crescita. Prevedi spazio anche per le app. Controlla la RAM richiesta dal progetto e usa Ethernet se puoi.

[Scegli il software](#node-software) · [Assembla un ODROID-M1](#odroid)

<a id="odroid"></a>

# 🛠️ Nodo bitcoin su ODROID-M1

## 🧰 Materiale necessario

> Le versioni usate nel laboratorio sono esempi. Prima di installare, controlla le versioni correnti di [Bitcoin Core](https://bitcoincore.org/en/download/) ed [electrs](https://github.com/romanz/electrs/releases) e adatta i nomi dei file.

- ODROID-M1
- Memoria SSD NVMe (meglio da 2 TB)
- Router
- Cavo ethernet
- Monitor con cavo HDMI
- Mouse e tastiera USB

<a id="odroid-assembly"></a>

## 🔩 Passo 1: montaggio

1. Scollega l’alimentazione. Usa un SSD NVMe M.2 2280. Le unità M.2 SATA non sono compatibili.
2. Individua lo slot M.2 e la vite all’estremità opposta. Se la vite è già montata, rimuovila.
3. Tieni l’SSD per i bordi. Allinea la tacca con la sporgenza nello slot. Inserisci l’SSD nello slot tenendolo leggermente inclinato. Non forzarlo.
4. Abbassa l’estremità libera sul distanziale e stringi delicatamente la vite. Prima di collegare i cavi, controlla che l’SSD sia in piano e ben fissato.
5. Collega la tastiera e il mouse alle porte USB. Collega il monitor alla porta HDMI e seleziona quell’ingresso sul monitor.
6. Collega un’estremità del cavo Ethernet alla porta di rete e l’altra al router.
7. Per ultimo, collega l’alimentatore dell’ODROID-M1 alla presa DC. Sul monitor dovrebbe apparire Petitboot. Se resta nero, controlla l’alimentazione e l’ingresso HDMI.

## 🐧 Passo 2: scarica Debian 12

1. Dopo aver avviato l'ODROID-M1, in Petitboot vai su **Exit to
   shell** e premi **Invio**.
2. Digita `udhcpc` e premi **Invio** (può aiutare a risolvere
   eventuali problemi di connettività).
3. Digita `netboot_default` e premi **Invio**.

   ⌨️ Petitboot usa la tastiera americana, qualunque tastiera tu abbia:
   per ottenere `_` bisogna tenere premuto **Shift** e premere il tasto a
   fianco dello **0**.

4. Digita `exit` e premi **Invio**.
5. Ora la schermata iniziale di Petitboot mostra la lista delle
   immagini disponibili. Vai su **Debian 12 (Bookworm) Netboot
   installer** e premi **Invio**.

## 💿 Passo 3: installazione di Debian 12

1. **Lingua:** scegli **English** per una migliore comprensione (le
   traduzioni potrebbero non essere fatte bene).
2. **Posizione geografica:** scegli il paese in cui vivi, che
   imposta il fuso orario. Se non è nel primo elenco, scegli
   **other**, poi il continente, poi il paese.
3. **Localizzazione:** se Debian lo chiede, puoi continuare in
   inglese selezionando **United States** o **United Kingdom**.
4. **Tastiera:** scegli la disposizione della tastiera collegata.
5. **Hostname:** scegli un hostname. Il dominio può rimanere vuoto.
6. **Paese del mirror:** il paese da cui Debian scarica i pacchetti: il
   tuo, o il più vicino nell'elenco.
7. **Mirror:** scegli `deb.debian.org` se è nell'elenco, perché ti
   manda a un server veloce vicino a te. Altrimenti va bene qualsiasi
   mirror dell'elenco.
8. **Proxy:** se non hai un proxy lascia vuoto il campo e premi
   **Invio**.
9. **Password di root:** imposta la password per il superuser e
   premi **Invio**.
10. **Utente:** inventa un nome per l'utente non admin (non serve
    inserire nome e cognome in full name) e imposta la password.
11. **Disco:** seleziona **Guided: use entire disk**, poi il disco
    NVMe montato nell'ODROID.
12. **Partizioni:** lascia tutto in una singola partizione: **All files
    in one partition (recommended for new users)**.
13. Debian crea una tabella con la partizione di boot, la partizione di
    root e anche la partizione di swap, che non serve. Vai sulla
    riga di swap, premi **Invio**, poi **Delete the partition** e
    **Invio**.
14. Salva con **Finish partitioning and write changes to disk**.
15. Debian ti ricorda che non c'è una partizione di swap.
    Scegli **No** per non tornare al menu delle partizioni.
16. Conferma le due partizioni (boot e root) con **Yes** per far
    partire l'installazione.
17. **Popularity contest** (statistiche anonime sui pacchetti Debian
    installati): scegli **No**.
18. **Programmi da installare:** non serve un ambiente grafico,
    quindi lascia spuntati solo **SSH server** e **standard system
    utilities** e premi **Invio**.
19. **Installazione completata:** scegli **Continue** per riavviare.

## 🔁 Passo 4: avvio automatico

1. In Petitboot vai su **System configuration** e premi **Invio**.
2. **Autoboot** deve essere **Enabled**.
3. In **Boot order** deve esserci il disco montato nell'ODROID oppure
   **Any device**. Per aggiungere il disco vai su **Add Device**,
   seleziona il disco e **OK**. In alternativa **Clear & Boot Any**
   imposta **Any device**.
4. **Timeout:** Debian parte dopo x secondi dall'accensione (10 secondi
   di default, non serve cambiarlo).
5. Vai su **OK**, premi **Invio** e riavvia l'ODROID. Dopo il
   riavvio, in basso a sinistra parte il conto alla rovescia per
   l'avvio di Debian 12.

<details>
<summary><b>📵 Manca la connettività?</b></summary>

1. Accedi come superuser `root` e fai `ping 8.8.8.8`. Se
   ottieni **Network is unreachable**, il dispositivo non è connesso.
2. Esegui `dhclient -v` per chiedere un indirizzo IP via DHCP. Così
   vedi anche il nome dell'interfaccia di rete, per esempio `eth0`.
3. Rifai `ping 8.8.8.8`: ora funziona, ma al primo riavvio il
   problema si ripresenta.
4. Perché `eth0` usi DHCP a ogni avvio, esegui
   `nano /etc/network/interfaces` e aggiungi o modifica così:

   ```
   auto eth0
   iface eth0 inet dhcp
   ```

   **Ctrl + X** per uscire, **y** per salvare e **Invio** per
   sovrascrivere.

5. Riavvia e verifica di nuovo la connettività. Ora l'ODROID si
   connette da solo a ogni riavvio.

</details>

## 💻 Passo 5: collegamento ssh

1. Apri il terminale del tuo computer e collegati via ssh con
   l'utente creato durante l'installazione e l'IP che il router ha dato
   all'ODROID:

   ```bash
   ssh USERNAME@IP_ADDRESS
   ```

   Debian non permette di collegarsi via ssh con le credenziali del
   superuser (`root`).

2. Dopo l'accesso digita `su` e inserisci la password del superuser
   per ottenerne i privilegi.

## 📥 Passo 6: aggiornare repository e sistema

1. Apri la lista dei repository:

   ```bash
   nano /etc/apt/sources.list
   ```

2. Cancella tutte le righe e aggiungi queste:

   ```
   deb http://deb.debian.org/debian/ bookworm contrib main non-free non-free-firmware
   # deb-src http://deb.debian.org/debian/ bookworm contrib main non-free non-free-firmware

   deb http://deb.debian.org/debian/ bookworm-updates contrib main non-free non-free-firmware
   # deb-src http://deb.debian.org/debian/ bookworm-updates contrib main non-free non-free-firmware

   deb http://deb.debian.org/debian/ bookworm-proposed-updates contrib main non-free non-free-firmware
   # deb-src http://deb.debian.org/debian/ bookworm-proposed-updates contrib main non-free non-free-firmware

   deb http://deb.debian.org/debian/ bookworm-backports contrib main non-free non-free-firmware
   # deb-src http://deb.debian.org/debian/ bookworm-backports contrib main non-free non-free-firmware

   deb http://deb.debian.org/debian-security/ bookworm-security contrib main non-free non-free-firmware
   # deb-src http://deb.debian.org/debian-security/ bookworm-security contrib main non-free non-free-firmware
   ```

   **Ctrl + X** per uscire, poi **y** per salvare e **Invio** per
   sovrascrivere il file.

3. Aggiorna l'elenco dei pacchetti e i pacchetti installati:

   ```bash
   apt update
   ```

   ```bash
   apt upgrade
   ```

   ✅ `apt update` deve connettersi a `deb.debian.org`, i repository qui
   sopra.

## 🧅 Passo 7: installare Tor e ssh via Tor

1. Installa tor:

   ```bash
   apt install tor
   ```

2. Apri la configurazione con `nano /etc/tor/torrc` e in fondo
   aggiungi:

   ```
   HiddenServiceDir /var/lib/tor/hidden_service/
   HiddenServicePort 22 127.0.0.1:22
   ```

   **Ctrl + X**, **y** e **Invio**.

3. Riavvia tor e controllane lo stato (parte a ogni riavvio
   dell'ODROID):

   ```bash
   systemctl restart tor
   ```

   ```bash
   systemctl status tor
   ```

4. Mostra il tuo indirizzo onion:

   ```bash
   cat /var/lib/tor/hidden_service/hostname
   ```

5. Ora puoi collegarti all'ODROID da ogni parte del mondo:

   ```bash
   torify ssh USERNAME@YOUR_ADDRESS.onion
   ```

## 🟠 Passo 8: download di Bitcoin Core

L'ultima versione di Bitcoin Core, l'hash e le firme si trovano su
<https://bitcoincore.org/en/download/>.

1. Scarica il pacchetto di installazione, la checksum e le firme:

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/bitcoin-28.0-aarch64-linux-gnu.tar.gz
   ```

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/SHA256SUMS
   ```

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/SHA256SUMS.asc
   ```

2. Verifica che la checksum del file scaricato corrisponda a quella
   in `SHA256SUMS`:

   ```bash
   sha256sum --ignore-missing --check SHA256SUMS
   ```

   ✅ Dopo il nome del file deve comparire **OK**:
   `bitcoin-28.0-aarch64-linux-gnu.tar.gz: OK`

3. Le chiavi pubbliche degli sviluppatori di Bitcoin Core sono nel
   repository `bitcoin-core/guix.sigs`. Probabilmente git non è
   installato, quindi prima installalo:

   ```bash
   apt-get install git
   ```

   ```bash
   git clone https://github.com/bitcoin-core/guix.sigs
   ```

4. Importa le chiavi pubbliche degli sviluppatori:

   ```bash
   gpg --import guix.sigs/builder-keys/*
   ```

5. Verifica le firme del file `SHA256SUMS.asc`:

   ```bash
   gpg --verify SHA256SUMS.asc
   ```

   ✅ Per ogni sviluppatore dovrebbe comparire `gpg: Good signature from "...."`,
   cioè la firma è valida. Puoi ignorare eventuali warning.

🔒 Perché è importante:

- **Integrità:** la checksum assicura che il file non sia stato corrotto
  o modificato durante il download.
- **Autenticità:** le firme confermano che il file proviene davvero dagli
  sviluppatori di Bitcoin Core e non da una fonte malevola.

## ⚙️ Passo 9: installare Bitcoin Core e avviare la sincronizzazione

1. Scompatta il pacchetto:

   ```bash
   tar xzvf bitcoin-28.0-aarch64-linux-gnu.tar.gz
   ```

2. Installa Bitcoin Core:

   ```bash
   install -m 0755 -o root -g root -t /usr/local/bin bitcoin-28.0/bin/*
   ```

3. Avvia la sincronizzazione:

   ```bash
   bitcoind
   ```

4. Configurazione casalinga: apri `bitcoin.conf` con
   `nano ~/.bitcoin/bitcoin.conf` e aggiungi:

   ```ini
   daemon=1
   blocksonly=1
   maxconnections=20
   maxuploadtarget=500
   txindex=1
   blockfilterindex=1
   ```

   **Ctrl + X**, **y** e **Invio**.

| Impostazione | Cosa fa |
|---|---|
| `daemon=1` | Esegue `bitcoind` come daemon in background: il processo continua anche dopo aver chiuso il terminale |
| `blocksonly=1` | Scarica solo i blocchi e non la mempool (transazioni non confermate) |
| `maxconnections=20` | Massimo 20 connessioni in entrata e in uscita |
| `maxuploadtarget=500` | Limite di upload giornaliero di 500 MB |
| `txindex=1` | Mantiene un indice completo delle transazioni (esplorazione completa della blockchain) |
| `blockfilterindex=1` | Crea e mantiene un indice dei filtri di blocco (verifica più efficiente delle transazioni) |

💡 Da Bitcoin Core 26, `v2transport` cifra le connessioni P2P. Per la
configurazione completa vedi il
[Bitcoin Core config generator](https://jlopp.github.io/bitcoin-core-config-generator/).

<details>
<summary><b>🔁 Come servizio systemd</b></summary>

Servizio `bitcoind`, utente dedicato `bitcoin`, restart automatico e log
in `~/.bitcoin/debug.log`:

```bash
sudo systemctl enable bitcoind
```

```bash
sudo systemctl start bitcoind
```

```bash
systemctl status bitcoind
```

</details>

## 🧅 Passo 10: Bitcoin Core solo su Tor

Configura Bitcoin Core per connettersi ed essere raggiungibile solo
sotto rete Tor.

1. Apri la configurazione di tor con `nano /etc/tor/torrc` e alla fine
   aggiungi:

   ```
   HiddenServiceDir /var/lib/tor/bitcoin-service/
   HiddenServicePort 8333 127.0.0.1:8333
   ```

   **Ctrl + X**, **y** e **Invio**.

2. Riavvia tor:

   ```bash
   systemctl restart tor
   ```

3. Mostra l'indirizzo onion di Bitcoin Core:

   ```bash
   cat /var/lib/tor/bitcoin-service/hostname
   ```

4. Apri `bitcoin.conf` con `nano ~/.bitcoin/bitcoin.conf` e
   aggiungi:

   ```ini
   proxy=127.0.0.1:9050
   listen=1
   bind=127.0.0.1:8333=onion
   externalip=ADDRESS.onion
   onlynet=onion
   ```

   **Ctrl + X**, **y** e **Invio**.

| Impostazione | Cosa fa |
|---|---|
| `proxy=127.0.0.1:9050` | Bitcoin Core usa il proxy Tor |
| `listen=1` | Il nodo accetta connessioni in entrata |
| `bind=127.0.0.1:8333=onion` | Connessioni in entrata solo attraverso Tor |
| `externalip=ADDRESS.onion` | Sostituisci `ADDRESS.onion` con l'indirizzo onion ottenuto prima |
| `onlynet=onion` | Connessioni in uscita solo sulla rete Tor |

5. Riavvia Bitcoin Core: arrestalo e riavvialo in modalità
   demone (processo in background):

   ```bash
   bitcoin-cli stop
   ```

   ```bash
   bitcoind -daemon
   ```

6. Verifica le reti:

   ```bash
   bitcoin-cli getnetworkinfo
   ```

   ✅ Sotto `networks` compaiono `ipv4`, `ipv6`, `onion`, `i2p` e `cjdns`.
   Solo `onion` ha `reachable` a `true`, tutte le altre sono `false`.
   Sotto `localaddresses` c'è solo il tuo indirizzo onion.

7. Verifica i peer a cui il nodo si collega o che si collegano al nodo:

   ```bash
   bitcoin-cli getpeerinfo
   ```

   ✅ Nel campo `addr` c'è l'indirizzo onion del peer e `network` dice
   `onion`.

⏳ Tor è lento: la sync iniziale è molto più lunga.

<details>
<summary><b>🔄 Cambiare l'indirizzo onion di Bitcoin Core</b></summary>

1. Rimuovi la cartella `bitcoin-service`, che contiene la chiave
   privata che genera l'indirizzo onion:

   ```bash
   rm -r /var/lib/tor/bitcoin-service/
   ```

2. Riavvia tor, che rigenera la cartella con una nuova chiave pubblica
   e privata:

   ```bash
   systemctl restart tor
   ```

3. Verifica il nuovo indirizzo onion:

   ```bash
   cat /var/lib/tor/bitcoin-service/hostname
   ```

4. Riavvia Bitcoin Core:

   ```bash
   bitcoin-cli stop
   ```

   ```bash
   bitcoind -daemon
   ```

</details>

## 🦀 Passo 11: installazione di Rust

electrs è un electrum server scritto nel linguaggio di programmazione
Rust, quindi serve Rust sul dispositivo.

1. Prima installa `curl`:

   ```bash
   apt install curl
   ```

2. Installa Rust:

   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

   Quando chiede un'opzione di installazione, digita **1** e premi
   **Invio** per l'installazione predefinita.

3. Alla fine consiglia di riavviare la shell. Basta fare logout e
   rientrare (o tornare superuser con `su`) per usare i comandi di Rust.

4. Installa `clang`, `cmake` e `build-essential`:

   ```bash
   apt install clang cmake build-essential -y
   ```

## 🔎 Passo 12: download di electrs

1. Verifica l'ultima versione di electrs su
   <https://github.com/romanz/electrs>. In questo caso è la 0.10.7:

   ```bash
   VERSION="0.10.7"
   ```

   (Se l'ultima versione è per esempio 0.10.9, il valore tra virgolette
   va cambiato.)

2. Scarica quella versione:

   ```bash
   git clone --branch v$VERSION https://github.com/romanz/electrs.git
   ```

3. Entra nella cartella `electrs` appena creata e importa la chiave
   dello sviluppatore:

   ```bash
   cd electrs
   ```

   ```bash
   curl https://romanzey.de/pgp.txt | gpg --import
   ```

4. Verifica la firma dello sviluppatore:

   ```bash
   git verify-tag v$VERSION
   ```

   ✅ La firma è valida se compare `gpg: Good signature from "...."`.

## 🏗️ Passo 13: compilare e installare electrs

1. Sempre dentro la cartella `electrs` avvia la compilazione. Richiede
   parecchio tempo, quindi armati di pazienza 😄

   ```bash
   cargo build --locked --release
   ```

2. Installa electrs:

   ```bash
   install -m 0755 -o root -g root -t /usr/local/bin ./target/release/electrs
   ```

3. Verifica l'installazione controllando la versione:

   ```bash
   electrs --version
   ```

## 📝 Passo 14: impostazioni bitcoin.conf per electrs

1. Arresta Bitcoin Core:

   ```bash
   bitcoin-cli stop
   ```

2. Apri `bitcoin.conf` con `nano ~/.bitcoin/bitcoin.conf` e
   aggiungi:

   ```ini
   server=1
   rpcuser=USER
   rpcpassword=PASSWORD
   rpcallowip=127.0.0.1
   whitelist=download@127.0.0.1
   ```

   **Ctrl + X**, **y** e **Invio**.

| Impostazione | Cosa fa |
|---|---|
| `server=1` | Abilita Bitcoin Core a funzionare come server RPC |
| `rpcuser=USER` | Il nome utente (lo scegli tu) che un'applicazione deve fornire per connettersi al nodo via RPC |
| `rpcpassword=PASSWORD` | La password (la scegli tu) associata al nome utente RPC |
| `rpcallowip=127.0.0.1` | Quali indirizzi IP possono usare l'RPC del nodo: qui solo i programmi sulla stessa macchina |
| `whitelist=download@127.0.0.1` | I programmi sulla stessa macchina possono scaricare blocchi e transazioni senza restrizioni, anche se altre regole del nodo li limiterebbero (es: `maxuploadtarget=500`). In sostanza electrs accede liberamente ai dati del nodo |

3. Riavvia Bitcoin Core:

   ```bash
   bitcoind -daemon
   ```

## 📝 Passo 15: config.toml di electrs

1. Dentro la cartella dove è stato installato electrs crea il file di
   configurazione:

   ```bash
   nano config.toml
   ```

2. Aggiungi queste righe:

   ```toml
   # bitcoin core configuration
   auth = "USER:PASSWORD"
   daemon_rpc_addr = "127.0.0.1:8332"
   daemon_p2p_addr = "127.0.0.1:8333"

   # electrs configuration
   db_dir = ".electrum"
   network = "bitcoin"
   electrum_rpc_addr = "127.0.0.1:50001"
   log_filters = "INFO"
   ```

   **Ctrl + X**, **y** e **Invio**.

| Impostazione | Cosa fa |
|---|---|
| `auth = "USER:PASSWORD"` | Sostituisci `USER` e `PASSWORD` con le stesse credenziali di `bitcoin.conf`, per autenticarti via RPC |
| `daemon_rpc_addr = "127.0.0.1:8332"` | Indirizzo e porta RPC del nodo: `127.0.0.1` è la stessa macchina, `8332` la porta RPC predefinita di Bitcoin Core |
| `daemon_p2p_addr = "127.0.0.1:8333"` | Indirizzo e porta P2P del nodo: `8333` è la porta P2P predefinita di Bitcoin Core |
| `db_dir = ".electrum"` | La cartella dove electrs salva il suo database |
| `network = "bitcoin"` | La rete su cui opera electrs: qui la rete principale di bitcoin |
| `electrum_rpc_addr = "127.0.0.1:50001"` | Dove electrs offre il servizio ai client Electrum: `127.0.0.1` solo dalla stessa macchina, `50001` è la porta predefinita per connessioni Electrum non cifrate |
| `log_filters = "INFO"` | Il livello di dettaglio dei log di electrs |

## ⏳ Passo 16: indicizzazione di electrs

1. Dentro la cartella di electrs avvia l'indicizzazione dei blocchi:

   ```bash
   electrs --conf config.toml
   ```

2. Lascia il terminale aperto finché tutta la rete è indicizzata. Ci
   può impiegare molte ore: nella presentazione è partita il 5 dicembre
   alle 6:21 ed è finita il 6 dicembre all'1:24, dopo 19 ore e 3 minuti.

## 🧅 Passo 17: electrs su Tor

1. Apri la configurazione di tor con `nano /etc/tor/torrc` e alla fine
   aggiungi:

   ```
   HiddenServiceDir /var/lib/tor/electrs_hidden_service/
   HiddenServiceVersion 3
   HiddenServicePort 50001 127.0.0.1:50001
   ```

   **Ctrl + X**, **y** e **Invio**.

2. Riavvia tor:

   ```bash
   systemctl restart tor
   ```

3. Mostra l'indirizzo onion di electrs:

   ```bash
   cat /var/lib/tor/electrs_hidden_service/hostname
   ```

<details>
<summary><b>🔄 Cambiare l'indirizzo onion di electrs</b></summary>

1. Rimuovi la cartella `electrs_hidden_service`, che contiene la
   chiave privata che genera l'indirizzo onion:

   ```bash
   rm -r /var/lib/tor/electrs_hidden_service/
   ```

2. Riavvia tor, che rigenera la cartella con una nuova chiave pubblica
   e privata:

   ```bash
   systemctl restart tor
   ```

3. Verifica il nuovo indirizzo onion:

   ```bash
   cat /var/lib/tor/electrs_hidden_service/hostname
   ```

</details>

# 📚 Altro

<a id="after-install"></a>

## Dopo l’installazione

### Controlla la sincronizzazione

Su Bitcoin Core esegui `bitcoin-cli getblockchaininfo`. Verifica che `initialblockdownload` sia `false` e che `blocks` raggiunga `headers`. Se il nodo ha un pannello, controlla lo stato da lì. Aspetta anche che l’indice Electrum sia aggiornato.

### Collega Sparrow tramite Tor

Per questo ODROID-M1 lascia electrs in esecuzione. In Sparrow apri **Settings → Server → Private Electrum**. Inserisci l’indirizzo `.onion` di electrs del passo 17 e la porta `50001`. Per questo servizio Tor disattiva SSL. Premi **Test Connection**. Sugli altri sistemi usa la porta e le impostazioni SSL indicate dal tuo nodo.

### Se qualcosa non funziona

Se la sincronizzazione si blocca, controlla spazio libero, peer e orologio. Se Sparrow non si connette, verifica Tor, l’indirizzo onion e i log di electrs. Non esporre mai la porta RPC a internet. Prima di aggiornare controlla i backup e leggi le note di rilascio. Al riavvio controlla la sincronizzazione e riprova la connessione.

### Altri servizi

- **Core Lightning (CLN):** Lightning Network per i pagamenti,
  configurazione in lezioni separate.
- **Mempool.space:** block explorer self hosted con MariaDB, Node.js,
  backend e frontend, e `pm2` per gestire i processi.

## 🧪 Testnet

Per imparare: token senza valore e fee minime. Il mining fluttua e la
difficoltà varia.

- Wallet: Green, Electrum, Specter, Sparrow
- BTCBouncer: pagamenti testnet
- BTCSigner: multisig testnet

## ⌨️ bitcoin-cli

Formato: `bitcoin-cli [options] <command> [params]`, e `bitcoin-cli
help` elenca tutto.

- Blockchain: `getblockcount`, `getblockchaininfo`, `getblock`
- Rete: `getnetworkinfo`, `getpeerinfo`
- Wallet: `getbalance`, `sendtoaddress`, `listunspent`
- Raw: `createpsbt`, `decodepsbt`, `signrawtransactionwithwallet`

## 🔗 Risorse

- [Lezioni di Officine Bitcoin](https://officinebitcoin.it/lezioni/fulhar/):
  hardware, Bitcoin Core, electrs, testnet, bitcoin-cli
- [Lezione Debian di Officine Bitcoin](https://officinebitcoin.it/lezioni/debian/)
- [Learning Bitcoin from the Command Line](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line),
  con [Using Tor](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line/blob/master/14_0_Using_Tor.md)
  e [Changing Your Bitcoin Hidden Services](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line/blob/master/14_2_Changing_Your_Bitcoin_Hidden_Services.md)
- [Bitcoin Core](https://bitcoincore.org/) e le sue
  [note su Tor](https://github.com/bitcoin/bitcoin/blob/master/doc/tor.md)
- [Setting up a Tor hidden service](https://en.bitcoin.it/wiki/Setting_up_a_Tor_hidden_service)
- [electrs](https://github.com/romanz/electrs) e la sua
  [documentazione di configurazione](https://github.com/romanz/electrs/blob/master/doc/config.md)
- [Bitcoin Core config generator](https://jlopp.github.io/bitcoin-core-config-generator/)
- [Mempool](https://mempool.space/)
- [Autoboot di Petitboot su ODROID-M1](https://wiki.odroid.com/getting_started/petitboot/os_installation_using_otg?s[]=autoboot#set_autoboot)
  e la [discussione sul forum ODROID](https://forum.odroid.com/viewtopic.php?t=37109)

<a id="credits"></a>

## 🙏 Crediti

Dalle presentazioni di [Satoshi Spritz](https://satoshispritz.it/):

- [Nodo Bitcoin: Software, Hardware e DIY](https://satoshispritz.it/presentazioni/260311-bitcoin-node.pdf),
  Valerio Vaccaro, Satoshi Spritz Milano, licenza
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Nodo Bitcoin su ODROID-M1, Parte 1: Installazione del sistema operativo](https://satoshispritz.it/presentazioni/241031-odroid.pdf),
  SatoshiSpritz Treviso, 29 ottobre 2024
- [Nodo Bitcoin su ODROID-M1, Parte 2: Installazione e avvio sincronizzazione di Bitcoin Core](https://satoshispritz.it/presentazioni/241031-odroid2.pdf),
  SatoshiSpritz Treviso, 19 novembre 2024
- [Nodo Bitcoin sotto rete Tor](https://satoshispritz.it/presentazioni/241031-tor.pdf),
  SatoshiSpritz Treviso, 14 gennaio 2025
- [Electrum Server: Electrs](https://satoshispritz.it/presentazioni/241031-electrs.pdf),
  SatoshiSpritz Treviso, 11 febbraio 2025
