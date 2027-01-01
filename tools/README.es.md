# 🧰 Herramientas útiles

Herramientas gratuitas hechas por otras personas de bitcoin que ayudan con
lo que estas guías montan. Cada una dice qué hace, cómo se usa y por qué
ayuda.

## 🖥️ Herramientas para el nodo

Para un nodo que montaste con la [guía del nodo](../nodes/), o cualquier
nodo de Bitcoin Core.

### 📊 Panel de salud del addrman

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
código en [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**Qué es:** tu nodo guarda una libreta de direcciones de otros nodos de
bitcoin a los que puede conectarse, en un archivo llamado `peers.dat`.
Esta página lee ese archivo y comprueba que esté sano: que la mayoría de
las direcciones sigan funcionando, y que vengan de muchas redes y
proveedores distintos. Si tu libreta de direcciones está llena de
direcciones muertas o muy parecidas, es más fácil que alguien rodee tu
nodo con sus propios nodos y le muestre una visión falsa de bitcoin (un
"ataque eclipse").

**Por qué ayuda:** ves de un vistazo si tu nodo está bien conectado, con
un tic o una cruz para cada comprobación y gráficos debajo.

**Cómo se usa:**

1. En tu ordenador, no en el nodo, copia la libreta de direcciones del
   nodo a tu carpeta Descargas:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. Abre el panel y haz clic en **Choose peers.dat**, luego elige el
   archivo en Descargas.
3. Cuando termines, borra la copia de Descargas.

🔒 **Privacidad:** `peers.dat` no guarda claves, monedas ni carteras,
solo direcciones de otros nodos. El código de la página abre el archivo
dentro de tu navegador y no envía nada a ningún sitio.
Aun así, no publiques el archivo ni capturas de pantalla de él, porque la
lista puede ayudar a alguien a identificar tu nodo.

🧅 Si tu nodo funciona solo por Tor (paso 10 de la guía del nodo), la
mayoría de las direcciones serán `.onion`. Es lo esperado.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**Qué es:** el Bitcoin Network Operations Collective, un foro público
donde quienes mantienen nodos e investigadores comparten lo que ven en la
red de bitcoin: peers extraños, mensajes fallidos, caídas y nuevas
herramientas de monitorización. El panel del addrman de arriba se
compartió allí primero.

**Por qué ayuda:** no es una herramienta que ejecutas, es dónde mirar
cuando tu nodo hace algo raro. Busca allí primero, y si nadie lo ha visto
todavía, publica lo que muestra el `debug.log` de tu nodo. Para leer no
hace falta cuenta.

## 📟 Herramientas para el signer

### 🧪 Practica envíos en signet

Signet es una red de bitcoin de práctica: las monedas son gratis y no
valen nada, así que puedes enviar y recibir con tu signer sin riesgo.

🌐 Monedas de signet gratis: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Prepara Sparrow**

- Instala Sparrow desde [sparrowwallet.com/download](https://sparrowwallet.com/download/)
- Ábrelo en signet:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- En la primera pantalla: Configure Server > Public Server > mempool.space

**2. Pon tu signer en testnet** (antes de cargar tus palabras semilla)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: botón de ajustes en la pantalla de inicio > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Añade tu signer a Sparrow**

- File > New Wallet > escribe un nombre > Create Wallet
- Haz clic en Airgapped Hardware Wallet, luego en Scan… junto a tu signer
  (¿no aparece? usa SeedSigner > Scan…)
- Muestra el QR de la clave pública del signer a la cámara del portátil:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Haz clic en Apply

**4. Consigue monedas gratis**

- En Sparrow haz clic en Receive y copia la dirección
- Pégala en [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)
- Espera en Transactions, puede tardar unos minutos

**5. Envía**

- Send: escribe una dirección y una cantidad > Create Transaction >
  Finalize Transaction for Signing > Show QR
- Escanea el QR con tu signer, comprueba la dirección y la cantidad, y
  firma:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- En Sparrow haz clic en Scan QR y muestra el QR firmado
- Opcional: compruébala antes con la herramienta de vista previa de abajo
- Haz clic en Broadcast Transaction

### 🔍 Comprueba una transacción antes de enviarla

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(para bitcoin de verdad: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**Qué es:** pega una transacción firmada y ve exactamente qué
direcciones reciben cuánto, antes de que salga nada.

**Cómo se usa:**

1. En Sparrow, después de escanear de vuelta el QR firmado, copia la
   transacción firmada
2. Abre la página de vista previa y activa el **offline mode**, para que
   la página no busque tus monedas en el servidor de mempool.space
3. Pega y haz clic en Preview
4. Comprueba que las direcciones y las cantidades coinciden con lo que
   querías enviar. Luego vuelve a Sparrow para emitirla, no a esta página

### 🔩 Elige una copia de seguridad de metal para tus palabras semilla

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**Qué es:** Jameson Lopp probó 75 copias de seguridad de metal para
palabras semilla contra el fuego, el óxido y el aplastamiento, y puso nota
a cada una.

**Por qué ayuda:** el papel se quema y se moja. Esto muestra qué copias
de seguridad de metal sobreviven, y los kits DIY baratos sacan buena nota:
SAFU Ninja DIY (A-, unos 15 $) y Steel Wallet DIY (A, unos 20 $).

## 🕵️ Herramientas de privacidad

### 🔎 Mira qué revela una transacción

🌐 [am-i.exposed](https://am-i.exposed/),
código en [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**Qué es:** un escáner de privacidad. Pega una transacción, una dirección
o una transacción sin firmar de Sparrow, y te da una puntuación de 0 a 100
con lo que puede averiguar alguien que observa la cadena de bloques: qué
salida es probablemente tu cambio, qué monedas parecen ser de la misma
persona, cantidades redondas que delatan el pago, y más.

**Por qué ayuda:** puedes descubrir un fallo de privacidad antes de firmar,
cuando todavía se puede arreglar, por ejemplo eligiendo otras monedas en
Sparrow.

**Cómo se usa:**

1. En Sparrow, después de **Finalize Transaction for Signing**, haz clic
   en **File > Save PSBT > To Clipboard > As Base64**
2. Abre [am-i.exposed](https://am-i.exposed/), pégala en el recuadro y
   lee los resultados
3. Arregla lo que puedas en Sparrow y luego firma con tu signer como
   siempre

🔒 **Privacidad:** pegar así una transacción sin firmar no la envía a
ningún sitio, la comprobación la hace tu navegador. No pulses
**Consultar en mempool.space** (**Look up on mempool.space** si la página
está en inglés) en los resultados. Eso le dice a mempool.space qué monedas
estás a punto de gastar y adónde van.

Buscar una dirección o un ID de transacción siempre consulta a
mempool.space, que entonces ve tu dirección IP junto a lo que buscaste.
Para eso usa Tor Browser.
