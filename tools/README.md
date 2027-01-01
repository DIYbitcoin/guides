# 🧰 Useful tools

Free tools made by other bitcoin people that help with what these guides
set up. Each entry says what it does, how to use it and why it helps.

## 🖥️ Node tools

For a node you set up with the [node guide](../nodes/), or any
Bitcoin Core node.

### 📊 Addrman health dashboard

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
code at [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**What it is:** your node keeps an address book of other bitcoin nodes
it can connect to, saved in a file called `peers.dat`. This page reads
that file and checks it is healthy: that most addresses still work, and
that they come from many different networks and providers. If your
address book is full of dead or look alike addresses, it is easier for
someone to surround your node with their own nodes and show it a fake
view of bitcoin (an "eclipse attack").

**Why it helps:** you see at a glance whether your node is well
connected, with a tick or a cross for each check and charts below.

**How to use it:**

1. On your computer, not the node, copy the address book off the node
   into your Downloads folder:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. Open the dashboard and click **Choose peers.dat**, then pick the
   file in Downloads.
3. When you are done, delete the copy in Downloads.

🔒 **Privacy:** `peers.dat` holds no keys, coins or wallet, only
addresses of other nodes. The page's code opens the file inside
your browser and sends nothing anywhere. Still, don't post the
file or screenshots of it, since the list can help someone pick out
your node.

🧅 If your node runs on Tor only (step 10 of the node guide), most
addresses will be `.onion` ones. That is expected.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**What it is:** the Bitcoin Network Operations Collective, a public
forum where node runners and researchers share what they see on the
bitcoin network: strange peers, failed messages, outages and new
monitoring tools. The addrman dashboard above was shared there first.

**Why it helps:** it is not a tool you run, it is where to look when
your node does something odd. Search it first, and if nobody has seen
it yet, post what your node's `debug.log` shows. Reading needs no
account.

## 📟 Signer tools

### 🧪 Practice sends on signet

Signet is a practice bitcoin network: the coins are free and worth
nothing, so you can send and receive with your signer without risk.

🌐 Free signet coins: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Get Sparrow ready**

- Install Sparrow from [sparrowwallet.com/download](https://sparrowwallet.com/download/)
- Start it on signet:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- On the first screen: Configure Server > Public Server > mempool.space

**2. Set your signer to testnet** (before loading your seed words)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: settings button on the home screen > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Add your signer to Sparrow**

- File > New Wallet > type a name > Create Wallet
- Click Airgapped Hardware Wallet, then Scan… next to your signer
  (not listed? use SeedSigner > Scan…)
- Show the signer's public key QR to the laptop camera:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Click Apply

**4. Get free coins**

- In Sparrow click Receive and copy the address
- Paste it into [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)
- Wait in Transactions, it can take a few minutes

**5. Send**

- Send: enter an address and amount > Create Transaction >
  Finalize Transaction for Signing > Show QR
- Scan the QR with your signer, check the address and amount, sign:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- In Sparrow click Scan QR and show the signed QR
- Optional: check it first with the preview tool below
- Click Broadcast Transaction

### 🔍 Check a transaction before you send it

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(for real bitcoin: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**What it is:** paste a signed transaction and see exactly which
addresses get how much, before anything goes out.

**How to use it:**

1. In Sparrow, after you scan the signed QR back in, copy the signed
   transaction
2. Open the preview page and turn on **offline mode**, so the page
   does not look up your coins on mempool.space's server
3. Paste and click Preview
4. Check the addresses and amounts match what you meant to send. Then
   go back to Sparrow to broadcast, not this page

### 🔩 Pick a metal backup for your seed words

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**What it is:** Jameson Lopp tested 75 metal backups for seed words
against fire, rust and crushing, and graded each one.

**Why it helps:** paper burns and gets wet. This shows which metal
backups survive, and cheap DIY kits score well: SAFU Ninja DIY (A-,
about $15) and Steel Wallet DIY (A, about $20).

## 🕵️ Privacy tools

### 🔎 See what a transaction gives away

🌐 [am-i.exposed](https://am-i.exposed/),
code at [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**What it is:** a privacy scanner. Paste a transaction, an address or an
unsigned transaction from Sparrow, and it gives a score from 0 to 100
with what someone watching the blockchain can learn from it: which
output is probably your change, which coins look like they belong to
the same person, round amounts that give the payment away, and more.

**Why it helps:** you can catch a privacy mistake before you sign, while
it can still be fixed, for example by picking other coins in Sparrow.

**How to use it:**

1. In Sparrow, after **Finalize Transaction for Signing**, click
   **File > Save PSBT > To Clipboard > As Base64**
2. Open [am-i.exposed](https://am-i.exposed/), paste it into the box
   and read the findings
3. Fix what you can in Sparrow, then sign with your signer as usual

🔒 **Privacy:** pasting an unsigned transaction this way does not send
it anywhere, your browser does the check. Don't press **Look up on
mempool.space** on the results page. That tells mempool.space which
coins you are about to spend and where they go.

Looking up an address or a transaction ID always asks mempool.space,
which then sees your IP address next to what you looked up. Use Tor
Browser for those.
