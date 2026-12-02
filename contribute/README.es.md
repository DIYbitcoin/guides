# 🤝 Contribuir

Proyectos FOSS a los que contribuir: código, tests, traducciones, documentación, reportes de bugs.

## 🧭 Cómo contribuir

Cada proyecto tiene sus propias reglas para issues y PRs. Antes de empezar:

1. **Lee primero las reglas del proyecto.** Su CONTRIBUTING.md, enlazado en las tablas, explica cómo quiere los issues, los PRs, los mensajes de commit y los tests. Si no tiene, lee su README y algunos PRs fusionados hace poco para ver qué aceptan los maintainers.

2. **¿Issue o PR?** Depende del proyecto, así que revisa sus reglas del punto 1. La mayoría acepta un PR para un bug que ya has arreglado y probado, y quiere primero un issue para una función nueva o un cambio grande.

3. **Los bugs de seguridad son privados.** Si un bug puede hacer que alguien pierda sus fondos o filtrar sus palabras semilla, nunca lo publiques en un issue, un PR ni un chat. Repórtalo como diga el SECURITY.md del proyecto. Si no tiene, contacta primero con un maintainer en privado.

4. **Haz un buen PR.** Busca primero en los issues y PRs abiertos para no repetir el trabajo de otra persona, haz el cambio pequeño, explica qué arregla y cómo lo probaste, y responde a los comentarios de revisión en el PR.

5. **No compartas tu issue o PR en chats de Telegram.** Los maintainers ya ven cada issue y PR nuevo en GitHub.

## 🛠️ Signers DIY

| Proyecto | Qué es | Contribuir | Seguridad |
|---|---|---|---|
| [Krux](https://github.com/selfcustody/krux) | Signer para placas K210 como la M5StickV y la Maix Amigo | [CONTRIBUTING.md](https://github.com/selfcustody/krux/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/selfcustody/krux/blob/HEAD/SECURITY.md) |
| [Jade](https://github.com/Blockstream/Jade) | Signer para placas ESP32, montado DIY o comprado | Ninguno | [SECURITY.md](https://github.com/Blockstream/Jade/blob/HEAD/SECURITY.md) |
| [SeedSigner](https://github.com/SeedSigner/seedsigner) | Signer para la Raspberry Pi Zero | Ninguno | [SECURITY.md](https://github.com/SeedSigner/seedsigner/blob/HEAD/SECURITY.md) |
| [ShieldSigner](https://github.com/3rdIteration/seedsigner) | Fork de SeedSigner para la Raspberry Pi Zero y la Luckfox Pico | Ninguno | [SECURITY.md](https://github.com/3rdIteration/seedsigner/blob/HEAD/SECURITY.md) |
| [Specter-DIY](https://github.com/cryptoadvance/specter-diy) | Signer para la placa discovery STM32F469 | Ninguno | [SECURITY.md](https://github.com/cryptoadvance/specter-diy/blob/HEAD/SECURITY.md) |
| [Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | Applets de Satochip para una javacard vacía | Ninguno | Ninguno |
| [Kern](https://github.com/odudex/Kern) | Signer para placas táctiles ESP32-P4 | [CONTRIBUTING.md](https://github.com/odudex/Kern/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/odudex/Kern/blob/HEAD/SECURITY.md) |
| [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) | Signer para placas táctiles ESP32-P4 | [CONTRIBUTING.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/DIYbitcoin/kiss-signer/blob/HEAD/SECURITY.md) |

## 📚 Bibliotecas

| Proyecto | Qué es | Contribuir | Seguridad |
|---|---|---|---|
| [embit](https://github.com/diybitcoinhardware/embit) | Biblioteca de bitcoin en Python que usan Krux, SeedSigner y Specter-DIY | Ninguno | [SECURITY.md](https://github.com/diybitcoinhardware/embit/blob/HEAD/SECURITY.md) |
| [libwally-core](https://github.com/ElementsProject/libwally-core) | Biblioteca de bitcoin en C que usan Jade y KISS Signer | Ninguno | [SECURITY.md](https://github.com/ElementsProject/libwally-core/blob/HEAD/SECURITY.md) |
| [BDK](https://github.com/bitcoindevkit/bdk) | Biblioteca de Rust para crear carteras de bitcoin | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoindevkit/bdk/blob/HEAD/SECURITY.md) |
| [bdk-sp](https://github.com/bitcoindevkit/bdk-sp) | Silent payments para BDK, todavía experimental | [CONTRIBUTING.md](https://github.com/bitcoindevkit/bdk-sp/blob/HEAD/CONTRIBUTING.md) | Ninguno |

## 🟠 Bitcoin

### 👛 Carteras

| Proyecto | Qué es | Contribuir | Seguridad |
|---|---|---|---|
| [BlueWallet](https://github.com/BlueWallet/BlueWallet) | Cartera para el móvil | [CONTRIBUTING.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/BlueWallet/BlueWallet/blob/HEAD/SECURITY.md) |
| [Sparrow](https://github.com/sparrowwallet/sparrow) | Cartera de escritorio | Ninguno | [SECURITY.md](https://github.com/sparrowwallet/sparrow/blob/HEAD/SECURITY.md) |

### ⛓️ Capa 1

| Proyecto | Qué es | Contribuir | Seguridad |
|---|---|---|---|
| [Bitcoin Core](https://github.com/bitcoin/bitcoin) | El software de nodo de bitcoin | [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/bitcoin/bitcoin/blob/HEAD/SECURITY.md) |
| [bitcoin-rs](https://github.com/gosuda/bitcoin-rs) | Nodo completo escrito en Rust | [CONTRIBUTING.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/gosuda/bitcoin-rs/blob/HEAD/SECURITY.md) |
| [Floresta](https://github.com/getfloresta/Floresta) | Nodo completo ligero basado en Utreexo | [CONTRIBUTING.md](https://github.com/getfloresta/Floresta/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/getfloresta/Floresta/blob/HEAD/SECURITY.md) |
| [electrs](https://github.com/romanz/electrs) | Servidor Electrum para tu propio nodo, usado en la guía del nodo | [CONTRIBUTING.md](https://github.com/romanz/electrs/blob/HEAD/CONTRIBUTING.md) | [SECURITY.md](https://github.com/romanz/electrs/blob/HEAD/SECURITY.md) |
| [Frigate](https://github.com/sparrowwallet/frigate) | Servidor Electrum del desarrollador de Sparrow | Ninguno | [SECURITY.md](https://github.com/sparrowwallet/frigate/blob/HEAD/SECURITY.md) |
