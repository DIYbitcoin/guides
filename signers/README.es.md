# 📟 Signers DIY

Signers de bitcoin de código abierto que montas tú mismo.

<a id="builds"></a>

### Todos los signers DIY

Cada signer DIY de código abierto y cómo montarlo.

- **Krux** · Placas K210 · [Instalar con Krux-Installer](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [Adaptación para ESP32-P4](https://github.com/kkdao/krux/tree/p4/port) *No oficial. Solo fondos de prueba.*
- **Jade DIY** · Placas ESP32 y ESP32-S3 · [Elige una placa y móntala](https://github.com/Blockstream/Jade/tree/master/diy) · [Ejemplo de cableado](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [Lista de piezas e instalación](https://github.com/SeedSigner/seedsigner#shopping-list) · [Adaptación para ESP32-P4](https://github.com/kdmukai/seedsigner-micropython-builder) *Solo fondos de prueba.*
- **ShieldSigner** · Raspberry Pi o Luckfox Pico · [Opciones de montaje](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [Lista de compra](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · Placa discovery, ya no se vende · [Adaptación para ESP32-P4](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *No oficial. Solo fondos de prueba.*
- **Satochip-DIY** · Javacard · [Guía ilustrada](../javacards/) · [Instalar el applet](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · Placas táctiles ESP32-P4 · [Flashear la Waveshare de 3,5″](#workshop)
- **KISS Signer** · Placas táctiles ESP32-P4 · [Flashear la Waveshare de 3,5″](#workshop)

### Flashear la placa Waveshare de 3,5 pulgadas

Pon Kern, KISS Signer o SeedSigner en la placa del taller.

- [Antes de empezar](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [Pon la batería](#battery) · [Problemas y soluciones](#troubleshooting)

## 📟 Cada signer y sus placas

| Signer | Placas | Chip | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | [Adaptación para ESP32-P4](https://github.com/kkdao/krux/tree/p4/port), Waveshare 3.5″ y Guition 4.3″, chips v1.x. No es del equipo de Krux. Solo fondos de prueba. |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, placas Waveshare y más | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [Adaptación experimental](#seedsigner), Waveshare 4.3″, Guition 4.3″ y Waveshare 3.5″. Solo fondos de prueba. |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | Placa discovery STM32F469, ya no se vende | STM32 | [Adaptación para ESP32-P4](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port), Waveshare 4.3″, chips v1.x y v3.x. No es del equipo de Specter. Solo fondos de prueba. |
| Satochip-DIY | Javacard J3H145 o J3R180 | Tarjeta inteligente | |
| Kern | Placas táctiles Waveshare ESP32-P4 y ESP32-P4-Pico, Elecrow CrowPanel, Guition de 4,3 pulgadas | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition de 4,3 pulgadas, Waveshare de 3,5 pulgadas, Guition de 7 pulgadas | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 Código y chats de ayuda

El chat 🦾 DIYbitcoin, [t.me/DIYbitcoin](https://t.me/DIYbitcoin),
acepta preguntas sobre cualquiera de estos signers. El chat propio de
cada signer está en la tabla de abajo.

| Signer | Código | Telegram |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · Adaptación no oficial](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Varios empleados de Blockstream están en el [chat DIYbitcoin](https://t.me/DIYbitcoin) |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · Adaptación experimental](https://github.com/kdmukai/seedsigner-micropython-builder) | [Chat de SeedSigner](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [Chat de ShieldSigner](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · Adaptación no oficial](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Chat de Specter-DIY](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Chat de Satochip_DIY](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 Pruébalo antes de comprar

Juega con las pantallas de cada signer en tu ordenador antes de comprar
una placa. Solo KISS Signer funciona en el navegador; los demás se
instalan en tu ordenador, y algunos necesitan herramientas de
compilación.

| Signer | Simulador | Funciona en |
|---|---|---|
| Krux | [Simulador de dispositivo de Krux](https://github.com/selfcustody/krux#run-the-device-simulator) | Tu ordenador |
| Jade | [Emulador de Jade](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | Tu ordenador, en Docker |
| SeedSigner | [Emulador de SeedSigner](https://github.com/enteropositivo/seedsigner-emulator), un proyecto de la comunidad | Tu ordenador |
| ShieldSigner | [Guía de simulación de escritorio](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | Tu ordenador |
| Specter-DIY | [Simulador de Specter-DIY](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | Tu ordenador (Linux o macOS) |
| Satochip-DIY | Ninguno: es una tarjeta sin pantalla | |
| Kern | [Simulador de escritorio de Kern](https://github.com/odudex/Kern#desktop-simulator) | Tu ordenador |
| KISS Signer | [Simulador de KISS Signer](https://diybitcoin.github.io/kiss-signer/sim/) | Tu navegador |

## 🛒 Dónde comprar

Dónde dice cada proyecto que se compran sus placas. El README de KISS
Signer nombra sus placas sin una tienda, así que su fila indica dónde se
venden.

| Signer | Dónde comprar |
|---|---|
| Krux | [Lista de piezas de Krux](https://selfcustody.github.io/krux/parts/) |
| Jade | [Guía de hardware DIY de Jade](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [lista de compra de SeedSigner](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [lista de placas con enlaces a tiendas](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [Lista de compra de ShieldSigner](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | La placa discovery STM32F469 ya no se vende. Adaptación para ESP32-P4: la [placa Waveshare de 4,3 pulgadas](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Dónde comprar Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Lista de hardware de Kern](https://github.com/odudex/Kern#hardware), con un enlace a una tienda para cada placa |
| KISS Signer | Waveshare de 3,5 pulgadas: [la tienda de Waveshare](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) o un [distribuidor de Waveshare](https://www.waveshare.com/distributors) en tu país. Guition de 4,3 y de 7 pulgadas: busca en AliExpress [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html) o [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html), o en el Amazon de tu país los mismos números de modelo |

<a id="workshop"></a>

## 🛠️ Taller: placa Waveshare de 3,5 pulgadas

Un signer (firmador) es un pequeño dispositivo sin conexión que guarda tus
claves de bitcoin y firma transacciones, así tus claves nunca tocan un
ordenador ni un móvil. Esta guía instala ("flashea") un signer de código
abierto en la
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm),
una placa con pantalla táctil de 3,5 pulgadas, cámara y ranura microSD.
Sin soldar.

📷 **Cómo se usa:** el signer nunca se conecta a internet. Lo emparejas
con una app de cartera como Sparrow escaneando códigos QR con su cámara, y
firmas las transacciones igual.

**¿Ya tienes una placa del taller?** Enciéndela antes de flashearla. Identifica qué software tiene instalado. Si ya lleva el signer que quieres, omite el flasheo. Si tienes dudas, consulta con quien organizó el taller antes de hacer cambios.

- **KISS Signer** arranca con **FRUIT ISLAND**, un juego que oculta el signer. Dibuja `KISS` en el menú del juego para abrirlo.
- **Kern** muestra su logotipo, a veces una solicitud de PIN o **Kern is R&D**, y luego el menú **KERN**.
- **SeedSigner** muestra su logotipo y después **Scan / Seeds / Tools / Settings**.

Estas pantallas ayudan a reconocer la aplicación. No demuestran que el firmware sea auténtico ni indican la versión del chip.

⚠️ **El flasheo sustituye el firmware instalado y puede borrar datos. Usa solo datos de prueba. Nunca introduzcas claves ni palabras semilla reales, ni uses fondos reales.**

### 🧰 Qué necesitas

- 📟 La placa Waveshare de 3,5 pulgadas
- 🔌 Un cable USB-C de datos. Para KISS Signer, ambos extremos deben ser USB-C.
- 💻 Un ordenador: Mac, Linux o Windows para SeedSigner; cualquier ordenador con
  **Chrome** o **Brave** para Kern y KISS Signer

### 👉 Elige tu signer

Sigue solo una de estas opciones. Si no conoces la [versión del chip](#ss-chip), compruébala primero.

- 🌐 **[Kern](#kern)** usa una compilación de investigación generada automáticamente (CI) para placas **v1.x** o **v3.x** sin bloquear. Si quieres cambiar de signer, deja **Secure Boot** desactivado. El bloqueo es irreversible.
- 🌐 **[KISS Signer](#kiss)** usa una versión solo para **v1.x**. Si tienes **v3.x** o desconoces la versión, detente. Las versiones de prueba para v3.x no están firmadas.
- 💻 **[SeedSigner experimental](#seedsigner)** es la adaptación de kdmukai en MicroPython para esta placa de 3,5 pulgadas. Es independiente del software oficial para Raspberry Pi.

<a id="kern"></a>

## 🌐 Kern

Necesitas **Chrome** o **Brave**. Safari y Firefox no pueden flashear.

⚠️ Usa la versión de investigación **Latest CI Build** solo en una placa de prueba sin bloquear. Si quieres cambiar de signer después, no actives **Secure Boot**. El bloqueo es permanente.

1. Conecta el cable USB-C al puerto de la placa marcado **UART**, y el
   otro extremo a tu ordenador.

   🐧 **En Linux**, haz primero el [paso de Linux](#linux-kern) de abajo.

2. Abre el [instalador web de Kern](https://odudex.github.io/Kern/flash/).
3. Deja seleccionado **📦 Latest CI Build**.
4. En **Board**, elige **Waveshare ESP32-P4 3.5" (320×480 SPI)**. La
   lista empieza en otra placa, así que comprueba esta.
5. Haz clic en **🔌 Connect**. Se abre una ventanita: elige tu placa
   (🍎 su nombre lleva `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`) y haz clic en
   **Conectar**.

   ✅ El recuadro negro bajo los botones muestra `Connected to: ESP32-P4`.
   El instalador lee tu chip y elige solo la versión v1.x o v3.x.

6. Haz clic en **⚡ Flash** y espera, sin desconectar.

   ✅ Muestra `Device reset. Flash successful! ✓`.

7. Desconecta la placa, espera 3 segundos y vuelve a conectarla.

   ✅ Kern arranca en la placa. 🎉

<details id="linux-kern">
<summary><b>🐧 Paso de Linux: deja que el navegador hable con la placa</b></summary>

1. Abre el **Terminal**: pulsa **Ctrl + Alt + T**.
2. Ejecuta:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Te pide la contraseña del ordenador. No se ve nada mientras
   escribes; es normal, escríbela y pulsa **Enter**.

3. **Cierra la sesión del ordenador y vuelve a entrar**, y sigue con el
   paso 2 de arriba.

</details>

📦 La [versión preliminar 0.0.23 de Kern](https://github.com/odudex/Kern/releases/tag/0.0.23) incluye compilaciones de 3,5 pulgadas para **v1.x** y **v3.x**. Los pasos anteriores usan la compilación de CI.

Siguiente: [🔋 pon la batería](#battery), o
[🩺 problemas y soluciones](#troubleshooting) si algo salió mal.

<a id="kiss"></a>

## 🌐 KISS Signer

Necesitas **Chrome** o **Brave**. Safari y Firefox no pueden flashear.

⚠️ Este instalador solo admite chips **v1.x**. El flasheo borra el
contenido del dispositivo. Usa una placa de prueba vacía y sin fondos.

1. Usa un **cable de datos USB-C a USB-C**. Conecta un extremo al puerto
   marcado **UART** y el otro al ordenador.

   🐧 **En Linux**, haz primero el [paso de Linux](#linux-kiss) de abajo.

   [Comprueba la versión del chip](#ss-chip) y vuelve aquí. Detente si
   aparece **v3.x** o si no puedes confirmar que sea **v1.x**.

2. Abre la [página de instalación de KISS Signer](https://diybitcoin.github.io/kiss-signer/).
3. En **Which board is it?**, elige **Waveshare 3.5in**.
4. Marca la casilla **This erases the device. I'm starting with keys that
   hold nothing.**
5. Haz clic en **Connect and install**. Se abre una ventanita: elige tu
   placa (🍎 su nombre lleva `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`) y haz clic en
   **Conectar**.
6. En la siguiente ventana, haz clic en **Install KISS Signer (Waveshare
   3.5in)**. Marca **Erase device**, haz clic en **Next** y luego en
   **Install**. Espera, sin desconectar.

   ✅ Dice **Installation complete!**

7. Desconecta la placa, espera 3 segundos y vuelve a conectarla.

   ✅ La placa arranca en **FRUIT ISLAND**, el juego que KISS Signer
   muestra primero. 🎉

8. Si la pantalla sigue en negro, **detente**. Una pantalla en negro
   no indica la versión del chip. [Comprueba la versión](#ss-chip) y
   consulta [problemas y soluciones](#troubleshooting) antes de volver
   a intentarlo.

⚠️ Hay versiones de prueba para **v3.x**. No están firmadas y quedan
fuera de esta guía.

<details id="linux-kiss">
<summary><b>🐧 Paso de Linux: deja que el navegador hable con la placa</b></summary>

1. Abre el **Terminal**: pulsa **Ctrl + Alt + T**.
2. Ejecuta:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Te pide la contraseña del ordenador. No se ve nada mientras
   escribes; es normal, escríbela y pulsa **Enter**.

3. **Cierra la sesión y vuelve a entrar**. [Comprueba la versión del chip](#ss-chip)
   y vuelve al paso 2 solo si confirmas que es **v1.x**.

</details>

Siguiente: [🔋 pon la batería](#battery), o
[🩺 problemas y soluciones](#troubleshooting) si algo salió mal.

<a id="seedsigner"></a>

## 💻 SeedSigner 1: prepara el ordenador para la versión experimental

Esta es la [adaptación experimental de kdmukai en MicroPython](https://github.com/kdmukai/seedsigner-micropython-builder) para la Waveshare de 3,5 pulgadas. Usa solo datos de prueba. La versión oficial para Raspberry Pi usa otro software.

Ejecuta los comandos en el **Terminal** con `esptool`, una herramienta del fabricante del chip. Pulsa **copiar**, pega cada comando y pulsa **Enter**.

<details>
<summary><b>🍎 Uso Mac</b></summary>

1. Abre el **Terminal**: pulsa **Cmd + Espacio**, escribe `Terminal` y
   pulsa **Enter**.

2. Instala **Homebrew**, el instalador de apps de Mac para el Terminal.
   Sáltate esto si ya lo tienes (`brew --version` muestra una versión).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Te pide la contraseña del Mac. No se ve nada mientras escribes; es
   normal, escríbela y pulsa **Enter**.

   ⚠️ Al terminar, muestra **Next steps** con dos o tres comandos.
   Cópialos y ejecútalos también, o el Mac no encontrará `brew`.

3. Instala esptool:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 Uso Linux</b></summary>

1. Abre el **Terminal**: pulsa **Ctrl + Alt + T**.

2. Deja que tu usuario hable con la placa:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 Te pide la contraseña del ordenador. No se ve nada mientras
   escribes; es normal, escríbela y pulsa **Enter**.

3. Instala `esptool` y `unzip`, una línea cada vez:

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

4. **Cierra la sesión del ordenador y vuelve a entrar**, y abre el
   Terminal otra vez.

</details>

<details>
<summary><b>🪟 Uso Windows</b></summary>

1. Abre **PowerShell**: pulsa la **tecla Windows**, escribe `powershell` y
   pulsa **Enter**.

2. Comprueba que tienes Python:

   ```powershell
   py --version
   ```

   Si falla, instala Python desde
   [python.org](https://www.python.org/downloads/), y luego cierra
   PowerShell y ábrelo otra vez.

3. Instala esptool:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ Comprueba que esptool funciona:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

Tiene que mostrar **5.3 o superior**. Una más antigua no puede flashear
los chips nuevos: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

Siguiente: [SeedSigner 2: conecta la placa y mira tu chip](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: conecta la placa y mira tu chip

La placa viene con una de dos versiones de su chip, **v1.x** en placas
antiguas o **v3.x** en las nuevas, y cada una necesita su propia versión
de SeedSigner. Esta página te dice cuál tienes.

1. Conecta el cable USB-C al puerto de la placa marcado **UART**, y el
   otro extremo a tu ordenador.

2. Ejecuta la línea de tu ordenador:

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

3. Busca la línea que dice `ESP32-P4 (revision ...)`:

   - `revision v1.3` o cualquier **v1**: tienes un chip **v1.x**.
   - `revision v3.0`, `v3.2` o cualquier **v3**: tienes un chip **v3.x**.

   Apúntalo: la página siguiente te lo pide.

Siguiente: [SeedSigner 3: descarga la versión para tu chip](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3: elige la versión experimental para tu chip

Usa la versión del chip que identificaste en SeedSigner 2. Para **v1.x**, usa el archivo de DIYbitcoin con la corrección táctil. Para **v3.x**, usa la compilación de 3,5 pulgadas del proyecto de kdmukai en MicroPython. Si tienes dudas, detente.

<details open>
<summary><b>1️⃣ Mi chip es v1.x</b></summary>

Haz clic para descargar
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)
en tu carpeta **Descargas**.

Incluye un **arreglo táctil** para que deslizar el dedo recorra los menús
en vez de pulsar un botón. El arreglo es todavía un
[pull request abierto](https://github.com/kdmukai/esp-board-common/pull/21),
aún no forma parte de SeedSigner. Probado en una placa v1.3.

SHA256 del zip:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ Mi chip es v3.x</b></summary>

Las versiones de Keith salen de GitHub, y necesitas una cuenta gratuita
de GitHub para descargarlas.

1. Inicia sesión en [github.com/login](https://github.com/login), o crea
   una cuenta allí primero.
2. Abre
   [las últimas compilaciones experimentales de kdmukai](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess).
3. Haz clic en la versión de **arriba** de la lista, que es la más nueva.
4. Baja hasta **Artifacts** y haz clic en
   **flashable-dist-waveshare-esp32-p4-35** para descargarla en tu
   carpeta **Descargas**.

   ⚠️ Comprueba que el nombre termina en **35**. Los de `43` son para la
   placa de 4,3 pulgadas, y el archivo de la página Releases de Keith
   también es el de 4,3 pulgadas. Ninguno arranca en esta placa.

</details>

Siguiente: [SeedSigner 4: descomprime y flashea](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: descomprime y flashea

1. Deja la placa conectada al puerto **UART**. Ejecuta **una** sola línea, la
   de tu ordenador y tu chip. Va a tu carpeta Descargas, descomprime la
   versión (o usa la carpeta si tu navegador ya la descomprimió) y la
   flashea.

   🍎 Mac, v1.x chip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x chip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x chip:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x chip:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x chip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x chip:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   Tarda unos 4 minutos, así que no desconectes la placa. Unos avisos
   `Deprecated` al principio son normales.

   ✅ Al terminar, la placa se reinicia en SeedSigner. 🎉

2. Pruébalo con datos de prueba: abre [testqrs.com](https://testqrs.com)
   en tu ordenador y apunta la cámara de la placa a sus códigos QR. Sus
   palabras semilla son públicas, así que úsalas solo para practicar.

Siguiente: [🔋 pon la batería](#battery), o
[🩺 problemas y soluciones](#troubleshooting) si algo salió mal.

<a id="battery"></a>

## 🔋 Pon la batería

Para la Waveshare de 3,5 pulgadas con carcasa, usa la batería compatible de 3,7 V y un destornillador pequeño. En la foto, el conector de la batería está abajo a la derecha.

1. Apaga la placa y desconecta el USB. Quita las cuatro tapas de los tornillos traseros.
2. Quita los cuatro tornillos. Levanta la tapa con cuidado. El cable del altavoz sigue conectado.
3. Busca la toma de la batería cerca de la esquina de la placa. Deja el altavoz conectado.
4. Alinea el conector de la batería incluida con la toma. Presiona con suavidad, sin forzarlo.
5. Comprueba que el conector esté bien encajado. Aleja los dos cables del borde de la carcasa.
6. Vuelve a poner la tapa y los tornillos. Pulsa PWR y comprueba que se encienda la pantalla.

![Placa Waveshare de 3,5 pulgadas con la carcasa abierta y la batería conectada](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 Problemas y soluciones

| Ves | Qué hacer |
|---|---|
| La ventana del navegador no muestra ninguna placa para elegir | Usa **Chrome** o **Brave**, el puerto **UART** y un cable de datos. 🐧 Haz el paso de Linux en la página de [Kern](#linux-kern) o de [KISS Signer](#linux-kiss). |
| `port is busy` o `could not open port` | Cierra la pestaña del instalador web y cualquier otro Terminal que use la placa, e inténtalo de nuevo. |
| 🍎 `no matches found: /dev/cu.usbmodem*` o 🐧 `No such file or directory` | El ordenador no ve la placa: usa el puerto **UART** y un cable que sepas que transmite datos. |
| 🪟 No hay ninguna placa en la ventana del navegador, o esptool no encuentra ninguna placa | Abre el **Administrador de dispositivos** y mira en **Puertos (COM y LPT)**. Si no aparece ningún puerto nuevo al conectar la placa, instala el driver CH343 de WCH, el paquete `CH343SER` de wch-ic.com. |
| 🐧 `Permission denied`, o el navegador no puede abrir la placa | Haz el paso de Linux, incluido cerrar la sesión y volver a entrar. |
| `Failed to connect` | Cierra lo que esté usando la placa, desconéctala, vuelve a conectarla e inténtalo de nuevo. |
| 🍎 `brew: command not found` | Ejecuta los comandos de **Next steps** que mostró Homebrew al terminar de instalarse. |
| 🐧 `esptool: command not found` | Cierra la sesión y vuelve a entrar, y abre un Terminal nuevo. |
| `requires chip revision in range` | La versión no coincide con tu chip: repite [SeedSigner 2](#ss-chip) y descarga la otra versión. |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | La versión no está en tu carpeta Descargas, o es la del otro chip: repite [SeedSigner 3](#ss-download). |
| No sale nada en la pantalla tras flashear | Desconecta, espera 3 segundos y vuelve a conectar. Comprueba que la versión coincide con tu chip. |
| `esptool` no puede flashear el chip | Tiene que ser la 5.3 o superior: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 Créditos

- [Kern](https://github.com/odudex/Kern) de odudex.
- [SeedSigner · Adaptación experimental (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder) de kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer) de DIYbitcoin.
