# 🤝 Contribuire

Progetti FOSS a cui contribuire: codice, test, traduzioni, documentazione, segnalazioni di bug.

## 🧭 Come contribuire

Ogni progetto ha le sue regole per issue e PR. Prima di iniziare:

1. **Leggi prima le regole del progetto.** Il suo CONTRIBUTING.md, linkato nelle tabelle, spiega come vuole issue, PR, messaggi di commit e test. Se non ce l'ha, leggi il suo README e alcune PR unite di recente per capire cosa accettano i maintainer.

2. **Issue o PR?** Dipende dal progetto, quindi controlla le sue regole del punto 1. La maggior parte accetta una PR per un bug che hai già corretto e provato, e vuole prima una issue per una nuova funzione o una modifica grande.

3. **I bug di sicurezza restano privati.** Se un bug può far perdere i fondi a qualcuno o far trapelare le sue parole seed, non pubblicarlo mai in una issue, una PR o una chat. Segnalalo come dice il SECURITY.md del progetto. Se non ce l'ha, contatta prima un maintainer in privato.

4. **Fai una buona PR.** Cerca prima tra le issue e le PR aperte per non rifare il lavoro di qualcun altro, tieni la modifica piccola, spiega cosa corregge e come l'hai provata, e rispondi ai commenti di revisione nella PR.

5. **Non condividere la tua issue o PR nelle chat Telegram.** I maintainer vedono già ogni nuova issue e PR su GitHub.

## 🛠️ Signer DIY

| Progetto | Cos'è | Contribuire | Sicurezza |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | Signer per schede K210 come M5StickV e Maix Amigo | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | Signer per schede ESP32, da costruire DIY o da comprare | Nessuno | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | Signer per Raspberry Pi Zero | Nessuno | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | Fork di SeedSigner per Raspberry Pi Zero e Luckfox Pico | Nessuno | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | Signer per la scheda discovery STM32F469 | Nessuno | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | Applet Satochip per una javacard vergine | Nessuno | Nessuno |
| [Kern](https://github.com/odudex/Kern) | Signer per schede touch ESP32-P4 | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | Signer per schede touch ESP32-P4 | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 Librerie

| Progetto | Cos'è | Contribuire | Sicurezza |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Libreria bitcoin in Python usata da Krux, SeedSigner e Specter-DIY | Nessuno | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Libreria bitcoin in C usata da Jade e KISS Signer | Nessuno | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | Libreria Rust per costruire wallet bitcoin | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | Silent payments per BDK, ancora sperimentale | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | Nessuno |

## 🟠 Bitcoin

### 👛 Wallet

| Progetto | Cos'è | Contribuire | Sicurezza |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | Wallet per smartphone | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | Wallet desktop | Nessuno | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ Layer 1

| Progetto | Cos'è | Contribuire | Sicurezza |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | Il software del nodo bitcoin | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | Nodo completo scritto in Rust | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | Full node leggero basato su Utreexo | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | Electrum server per il tuo nodo, usato nella guida al nodo | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Electrum server dello sviluppatore di Sparrow | Nessuno | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
