# 🖥️ Run your own bitcoin node

Use your own node to check payments and send transactions. Start with the basics or go straight to a build.

<div class="node-paths">
  <a href="#understand-node"><strong>How a node works</strong> <span>Validation, storage and first sync</span></a>
  <a href="#node-software"><strong>Choose node software</strong> <span>Compare four official setup guides</span></a>
  <a href="#odroid"><strong>Build a node on ODROID-M1</strong> <span>Debian, Bitcoin Core, Tor and electrs</span></a>
  <a href="#after-install"><strong>After installation</strong> <span>Check sync and connect Sparrow</span></a>
</div>

<a id="understand-node"></a>

## How a node works

A node checks the blocks and transactions it receives against Bitcoin’s rules. Point your wallet at your node to check balances without sending your addresses to someone else’s server.

- **Archival** nodes keep every block. Use this for the ODROID-M1 guide because [electrs](https://github.com/romanz/electrs/blob/master/doc/config.md) needs the full history.
- **Pruned** nodes still validate the chain. They delete older blocks to save disk space. Recovering an old wallet may require downloading those blocks again.

### First sync

Your node downloads blocks from other nodes and verifies them. This can take days. Leave it powered and connected. An Electrum server may need more time to index the chain.

[Choose hardware](#node-hardware) · [More about full nodes](https://bitcoin.org/en/full-node)

<a id="node-software"></a>

## Choose node software

Open a project for its official instructions. The difficulty is our estimate. Back up the target drive before writing an image. Installation can erase it.

<div class="node-list">
  <details>
    <summary><strong>myNode</strong> <span>Mini PC · Raspberry Pi 5</span> <small>Beginner</small></summary>
    <p>For Bitcoin and Lightning in one dashboard, flash the myNode OS image to a USB drive and connect a separate SSD for data. Choose Build Your Own Device in the guide.</p>
    <div class="node-guides">
      <a href="https://docs.mynodebtc.com/intro/getting-started">Build with myNode</a>
    </div>
  </details>
  <details>
    <summary><strong>RaspiBlitz</strong> <span>Raspberry Pi 4 / 5</span> <small>Intermediate</small></summary>
    <p>For a dedicated Bitcoin and Lightning node, assemble the Pi with an SSD. Write the FATPACK image to a microSD card to start with the web interface.</p>
    <div class="node-guides">
      <a href="https://docs.raspiblitz.org/docs/setup/get-hardware">Parts</a>
      <a href="https://docs.raspiblitz.org/docs/setup/software-setup/download">Write the image</a>
    </div>
  </details>
  <details>
    <summary><strong>Umbrel</strong> <span>Mini PC · Raspberry Pi 4 / 5</span> <small>Beginner</small></summary>
    <p>For a home server with an app store, install umbrelOS for your hardware. Then install and open the Bitcoin Node app to start syncing.</p>
    <div class="node-guides">
      <a href="https://umbrel.com/downloads">Install umbrelOS</a>
      <a href="https://umbrel.com/support/bitcoin/running-a-bitcoin-node">Set up Bitcoin Node</a>
    </div>
  </details>
  <details>
    <summary><strong>Start9</strong> <span>x86_64 · Raspberry Pi 4</span> <small>Intermediate</small></summary>
    <p>For a server with managed services and backups, install StartOS from USB on a PC or use the Pi image. Complete setup and install Bitcoin from the Marketplace.</p>
    <div class="node-guides">
      <a href="https://docs.start9.com/start-os/installing-startos.html">Install StartOS</a>
      <a href="https://docs.start9.com/start-os/initial-setup.html">Initial setup</a>
      <a href="https://docs.start9.com/bitcoin-guides/">Bitcoin services</a>
    </div>
  </details>
</div>

<small class="node-check">Official guides checked · <time datetime="2026-12-23">2026-12-23</time></small>

<a id="node-hardware"></a>

## Choose hardware

A mini PC with an internal SSD is a good starting point. Already have a Raspberry Pi? Check the exact model, power supply and storage options in the project’s parts list.

For a full archive and indexes, a 2 TB SSD gives room to grow. Allow space for apps too. Check the project’s RAM requirements and use Ethernet when possible.

[Choose node software](#node-software) · [Build a node on ODROID-M1](#odroid)

<a id="odroid"></a>

# 🛠️ Build a node on an ODROID-M1

## 🧰 What you need

> The workshop commands use example versions. Check the current releases of [Bitcoin Core](https://bitcoincore.org/en/download/) and [electrs](https://github.com/romanz/electrs/releases) and adapt filenames before installing.

- ODROID-M1
- NVMe SSD (2 TB is best)
- Router
- Ethernet cable
- Monitor with an HDMI cable
- USB mouse and keyboard

<a id="odroid-assembly"></a>

## 🔩 Step 1: put it together

1. Disconnect power. Use an M.2 2280 NVMe SSD. M.2 SATA drives won’t work.
2. Find the M.2 socket and the screw at the opposite end. Remove the screw if fitted.
3. Hold the drive by its edges. Align the notch with the ridge in the socket. Slide the drive into the socket at a slight angle. Don’t force it.
4. Lower the free end onto the mounting post and gently tighten the screw. Check that the SSD is level and secure before connecting any cables.
5. Connect the keyboard and mouse to the USB ports. Connect the monitor to HDMI and select that input on the monitor.
6. Plug an Ethernet cable into the network port and connect the other end to your router.
7. Connect the ODROID-M1 power supply to the DC jack last. Look for Petitboot on the monitor. If the screen stays blank, check power and the HDMI input.

## 🐧 Step 2: download Debian 12

1. Once the ODROID-M1 has started, go to **Exit to shell** in Petitboot
   and press **Enter**.
2. Type `udhcpc` and press **Enter** (this can help fix connection
   problems).
3. Type `netboot_default` and press **Enter**.

   ⌨️ Petitboot uses the American keyboard layout whatever keyboard you
   have: to get `_` hold **Shift** and press the key next to **0**.

4. Type `exit` and press **Enter**.
5. Petitboot's start screen now shows the list of available images. Go
   to **Debian 12 (Bookworm) Netboot installer** and press **Enter**.

## 💿 Step 3: install Debian 12

1. **Language:** choose **English**, it's easier to follow (the
   translations may not be good).
2. **Location:** pick the country you live in, which sets your time
   zone. If it isn't in the first list, choose **other**, then your
   continent, then your country.
3. **Locale:** if Debian asks, you can keep English by choosing
   **United States** or **United Kingdom**.
4. **Keyboard:** pick the layout of the keyboard you plugged in.
5. **Hostname:** choose a hostname. The domain can stay empty.
6. **Mirror country:** the country Debian downloads from: your own
   country, or the nearest one in the list.
7. **Mirror:** pick `deb.debian.org` if it's in the list, it sends you
   to a fast server near you. Otherwise any mirror in the list works.
8. **Proxy:** if you have no proxy, leave it empty and press **Enter**.
9. **Root password:** set the password for the superuser and press
   **Enter**.
10. **User:** make up a name for the normal (non admin) user (no need to
    fill in a full name), then set its password.
11. **Disk:** choose **Guided: use entire disk**, then the NVMe disk you
    fitted.
12. **Partitions:** keep everything in one partition: **All files in one
    partition (recommended for new users)**.
13. Debian makes a table with a boot partition, a root partition and a
    swap partition, which isn't needed. Go to the swap line, press
    **Enter**, choose **Delete the partition** and press **Enter**.
14. Choose **Finish partitioning and write changes to disk**.
15. Debian reminds you there is no swap partition. Choose **No** so you
    don't go back to the partition menu.
16. Confirm the two partitions (boot and root) with **Yes** to start the
    install.
17. **Popularity contest** (anonymous statistics on the Debian packages
    you use): choose **No**.
18. **Software:** no graphical desktop is needed, so leave only
    **SSH server** and **standard system utilities** ticked, and press
    **Enter**.
19. **Installation complete:** choose **Continue** to restart.

## 🔁 Step 4: start Debian automatically

1. In Petitboot, go to **System configuration** and press **Enter**.
2. **Autoboot** must be **Enabled**.
3. **Boot order** must have the disk fitted in the ODROID-M1, or **Any
   device**. To add the disk, go to **Add Device**, select the disk and
   **OK**. Or choose **Clear & Boot Any** for **Any device**.
4. **Timeout** is how many seconds after power on Debian starts (10 by
   default, no need to change it).
5. Go to **OK** and press **Enter**, then restart the ODROID-M1. After
   the restart a countdown in the bottom left starts Debian 12.

<details>
<summary><b>📵 No internet connection?</b></summary>

1. Log in as the superuser `root` and run `ping 8.8.8.8`. If it says
   **Network is unreachable**, the device isn't connected.
2. Run `dhclient -v` to ask the router for an IP address over DHCP. This
   also shows the network interface's name, for example `eth0`.
3. Run `ping 8.8.8.8` again: it works now, but the problem comes back
   at the next restart.
4. To make `eth0` use DHCP every time it starts, run
   `nano /etc/network/interfaces` and add or change these lines:

   ```
   auto eth0
   iface eth0 inet dhcp
   ```

   Press **Ctrl + X** to exit, **y** to save and **Enter** to overwrite.

5. Restart and check the connection again. The ODROID-M1 now connects
   by itself at every restart.

</details>

## 💻 Step 5: connect with SSH

1. On your computer, open the terminal and connect with SSH, using the
   user you made during the install and the IP address your router gave
   the ODROID-M1:

   ```bash
   ssh USERNAME@IP_ADDRESS
   ```

   Debian doesn't allow logging in over SSH as the superuser (`root`).

2. Once logged in, type `su` and enter the superuser password to get
   its rights.

## 📥 Step 6: update the repositories and the system

1. Open the repository list:

   ```bash
   nano /etc/apt/sources.list
   ```

2. Delete every line and add these:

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

   Press **Ctrl + X**, then **y** to save and **Enter** to overwrite the
   file.

3. Update the package list and the installed packages:

   ```bash
   apt update
   ```

   ```bash
   apt upgrade
   ```

   ✅ `apt update` should now connect to `deb.debian.org`, the
   repositories above.

## 🧅 Step 7: install Tor and reach SSH over Tor

1. Install Tor:

   ```bash
   apt install tor
   ```

2. Open its settings with `nano /etc/tor/torrc` and add at the bottom:

   ```
   HiddenServiceDir /var/lib/tor/hidden_service/
   HiddenServicePort 22 127.0.0.1:22
   ```

   Press **Ctrl + X**, **y** and **Enter**.

3. Restart Tor and check its status (it starts every time the ODROID-M1
   starts):

   ```bash
   systemctl restart tor
   ```

   ```bash
   systemctl status tor
   ```

4. Show your onion address:

   ```bash
   cat /var/lib/tor/hidden_service/hostname
   ```

5. Now you can connect to the ODROID-M1 from anywhere in the world:

   ```bash
   torify ssh USERNAME@YOUR_ADDRESS.onion
   ```

## 🟠 Step 8: download Bitcoin Core

The newest Bitcoin Core version, its hashes and signatures are on
<https://bitcoincore.org/en/download/>.

1. Download the install package, the checksums and the signatures:

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/bitcoin-28.0-aarch64-linux-gnu.tar.gz
   ```

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/SHA256SUMS
   ```

   ```bash
   wget https://bitcoincore.org/bin/bitcoin-core-28.0/SHA256SUMS.asc
   ```

2. Check the checksum of the downloaded file matches the one in
   `SHA256SUMS`:

   ```bash
   sha256sum --ignore-missing --check SHA256SUMS
   ```

   ✅ It must say **OK** after the file name:
   `bitcoin-28.0-aarch64-linux-gnu.tar.gz: OK`

3. Get the Bitcoin Core developers' public keys from the
   `bitcoin-core/guix.sigs` repository. You probably don't have git yet,
   so install it first:

   ```bash
   apt-get install git
   ```

   ```bash
   git clone https://github.com/bitcoin-core/guix.sigs
   ```

4. Import the developers' public keys:

   ```bash
   gpg --import guix.sigs/builder-keys/*
   ```

5. Check the signatures on `SHA256SUMS.asc`:

   ```bash
   gpg --verify SHA256SUMS.asc
   ```

   ✅ For each developer you should see `gpg: Good signature from "...."`,
   meaning the signature is valid. You can ignore any warnings.

🔒 Why this matters:

- **Integrity:** the checksum makes sure the file wasn't damaged or
  changed during the download.
- **Authenticity:** the signatures confirm the file really comes from
  the Bitcoin Core developers and not from a malicious source.

## ⚙️ Step 9: install Bitcoin Core and start syncing

1. Unpack the package:

   ```bash
   tar xzvf bitcoin-28.0-aarch64-linux-gnu.tar.gz
   ```

2. Install Bitcoin Core:

   ```bash
   install -m 0755 -o root -g root -t /usr/local/bin bitcoin-28.0/bin/*
   ```

3. Start syncing:

   ```bash
   bitcoind
   ```

4. Home setup: open `bitcoin.conf` with `nano ~/.bitcoin/bitcoin.conf`
   and add:

   ```ini
   daemon=1
   blocksonly=1
   maxconnections=20
   maxuploadtarget=500
   txindex=1
   blockfilterindex=1
   ```

   Press **Ctrl + X**, **y** and **Enter**.

| Setting | What it does |
|---|---|
| `daemon=1` | Runs `bitcoind` as a daemon in the background, so it keeps running after you close the terminal |
| `blocksonly=1` | Downloads only blocks, not the mempool (unconfirmed transactions) |
| `maxconnections=20` | At most 20 connections in and out |
| `maxuploadtarget=500` | Uploads at most 500 MB a day |
| `txindex=1` | Keeps a full index of transactions (explore the whole blockchain) |
| `blockfilterindex=1` | Builds and keeps an index of block filters (lets transactions be checked more efficiently) |

💡 Since Bitcoin Core 26, `v2transport` encrypts the connections
between nodes. For every setting, see the
[Bitcoin Core config generator](https://jlopp.github.io/bitcoin-core-config-generator/).

<details>
<summary><b>🔁 Run it as a systemd service</b></summary>

With a `bitcoind` service, a dedicated `bitcoin` user, automatic
restarts and the log in `~/.bitcoin/debug.log`:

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

## 🧅 Step 10: Bitcoin Core on Tor only

Set Bitcoin Core to connect, and be reachable, only over Tor.

1. Open Tor's settings with `nano /etc/tor/torrc` and add at the end:

   ```
   HiddenServiceDir /var/lib/tor/bitcoin-service/
   HiddenServicePort 8333 127.0.0.1:8333
   ```

   Press **Ctrl + X**, **y** and **Enter**.

2. Restart Tor:

   ```bash
   systemctl restart tor
   ```

3. Show Bitcoin Core's onion address:

   ```bash
   cat /var/lib/tor/bitcoin-service/hostname
   ```

4. Open `bitcoin.conf` with `nano ~/.bitcoin/bitcoin.conf` and add:

   ```ini
   proxy=127.0.0.1:9050
   listen=1
   bind=127.0.0.1:8333=onion
   externalip=ADDRESS.onion
   onlynet=onion
   ```

   Press **Ctrl + X**, **y** and **Enter**.

| Setting | What it does |
|---|---|
| `proxy=127.0.0.1:9050` | Makes Bitcoin Core use the Tor proxy |
| `listen=1` | Lets the node accept incoming connections |
| `bind=127.0.0.1:8333=onion` | Allows incoming connections only through Tor |
| `externalip=ADDRESS.onion` | Replace `ADDRESS.onion` with the onion address you got above |
| `onlynet=onion` | Allows outgoing connections only on the Tor network |

5. Restart Bitcoin Core: stop it, then start it again as a daemon
   (a process in the background):

   ```bash
   bitcoin-cli stop
   ```

   ```bash
   bitcoind -daemon
   ```

6. Check the networks:

   ```bash
   bitcoin-cli getnetworkinfo
   ```

   ✅ Under `networks` you see `ipv4`, `ipv6`, `onion`, `i2p` and
   `cjdns`. Only `onion` has `reachable` set to `true`; all the others
   are `false`. Under `localaddresses` you see only your onion address.

7. Check the peers you connect to, or that connect to you:

   ```bash
   bitcoin-cli getpeerinfo
   ```

   ✅ The `addr` field holds the peer's onion address and `network` says
   `onion`.

⏳ Tor is slow: the first sync takes much longer.

<details>
<summary><b>🔄 Change Bitcoin Core's onion address</b></summary>

1. Delete the `bitcoin-service` folder, which holds the private key
   behind the onion address:

   ```bash
   rm -r /var/lib/tor/bitcoin-service/
   ```

2. Restart Tor, which makes the folder again with a new public and
   private key:

   ```bash
   systemctl restart tor
   ```

3. Check the new onion address:

   ```bash
   cat /var/lib/tor/bitcoin-service/hostname
   ```

4. Restart Bitcoin Core:

   ```bash
   bitcoin-cli stop
   ```

   ```bash
   bitcoind -daemon
   ```

</details>

## 🦀 Step 11: install Rust

electrs is an Electrum server written in the Rust programming language,
so you need Rust on the device.

1. Install `curl` first:

   ```bash
   apt install curl
   ```

2. Install Rust:

   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

   When it asks for an install option, type **1** and press **Enter** for
   the default install.

3. When it finishes it suggests restarting the shell. Log out and back
   in (or become superuser again with `su`) to use the Rust commands.

4. Install `clang`, `cmake` and `build-essential`:

   ```bash
   apt install clang cmake build-essential -y
   ```

## 🔎 Step 12: download electrs

1. Check the newest electrs version on
   <https://github.com/romanz/electrs>. Here it is 0.10.7:

   ```bash
   VERSION="0.10.7"
   ```

   (If the newest version is, say, 0.10.9, change the value in quotes.)

2. Download that version:

   ```bash
   git clone --branch v$VERSION https://github.com/romanz/electrs.git
   ```

3. Go into the new `electrs` folder and import the developer's key:

   ```bash
   cd electrs
   ```

   ```bash
   curl https://romanzey.de/pgp.txt | gpg --import
   ```

4. Check the developer's signature:

   ```bash
   git verify-tag v$VERSION
   ```

   ✅ The signature is valid if you see `gpg: Good signature from "...."`.

## 🏗️ Step 13: build and install electrs

1. Still inside the `electrs` folder, start the build. It takes quite a
   while, so be patient 😄

   ```bash
   cargo build --locked --release
   ```

2. Install electrs:

   ```bash
   install -m 0755 -o root -g root -t /usr/local/bin ./target/release/electrs
   ```

3. Check it installed by printing its version:

   ```bash
   electrs --version
   ```

## 📝 Step 14: bitcoin.conf settings for electrs

1. Stop Bitcoin Core:

   ```bash
   bitcoin-cli stop
   ```

2. Open `bitcoin.conf` with `nano ~/.bitcoin/bitcoin.conf` and add:

   ```ini
   server=1
   rpcuser=USER
   rpcpassword=PASSWORD
   rpcallowip=127.0.0.1
   whitelist=download@127.0.0.1
   ```

   Press **Ctrl + X**, **y** and **Enter**.

| Setting | What it does |
|---|---|
| `server=1` | Lets Bitcoin Core work as an RPC server |
| `rpcuser=USER` | The username (you choose it) that apps must give to connect to the node over RPC |
| `rpcpassword=PASSWORD` | The password (you choose it) for that username |
| `rpcallowip=127.0.0.1` | Which IP addresses may use the node's RPC: here only programs on the same machine |
| `whitelist=download@127.0.0.1` | Programs on the same machine can download blocks and transactions with no limits, even when other rules would stop them (for example `maxuploadtarget=500`). In short, electrs gets free access to the node's data |

3. Start Bitcoin Core again:

   ```bash
   bitcoind -daemon
   ```

## 📝 Step 15: electrs config.toml

1. Inside the folder where you installed electrs, create the settings
   file:

   ```bash
   nano config.toml
   ```

2. Add these lines:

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

   Press **Ctrl + X**, **y** and **Enter**.

| Setting | What it does |
|---|---|
| `auth = "USER:PASSWORD"` | Replace `USER` and `PASSWORD` with the same ones you set in `bitcoin.conf`, to log in over RPC |
| `daemon_rpc_addr = "127.0.0.1:8332"` | The node's RPC address and port: `127.0.0.1` means the same machine, `8332` is Bitcoin Core's default RPC port |
| `daemon_p2p_addr = "127.0.0.1:8333"` | The node's P2P address and port: `8333` is Bitcoin Core's default P2P port |
| `db_dir = ".electrum"` | The folder where electrs keeps its database |
| `network = "bitcoin"` | The network electrs runs on: here the main bitcoin network |
| `electrum_rpc_addr = "127.0.0.1:50001"` | Where electrs offers its service to Electrum clients: `127.0.0.1` means only from the same machine, `50001` is the default port for unencrypted Electrum connections |
| `log_filters = "INFO"` | How much detail electrs writes to its log |

## ⏳ Step 16: build the electrs index

1. Inside the electrs folder, start indexing the blocks:

   ```bash
   electrs --conf config.toml
   ```

2. Leave the terminal open until the whole network is indexed. It can
   take many hours: in the talk it started on 5 December at 6:21 and
   finished on 6 December at 1:24, after 19 hours and 3 minutes.

## 🧅 Step 17: electrs on Tor

1. Open Tor's settings with `nano /etc/tor/torrc` and add at the end:

   ```
   HiddenServiceDir /var/lib/tor/electrs_hidden_service/
   HiddenServiceVersion 3
   HiddenServicePort 50001 127.0.0.1:50001
   ```

   Press **Ctrl + X**, **y** and **Enter**.

2. Restart Tor:

   ```bash
   systemctl restart tor
   ```

3. Show electrs's onion address:

   ```bash
   cat /var/lib/tor/electrs_hidden_service/hostname
   ```

<details>
<summary><b>🔄 Change electrs's onion address</b></summary>

1. Delete the `electrs_hidden_service` folder, which holds the private
   key behind the onion address:

   ```bash
   rm -r /var/lib/tor/electrs_hidden_service/
   ```

2. Restart Tor, which makes the folder again with a new public and
   private key:

   ```bash
   systemctl restart tor
   ```

3. Check the new onion address:

   ```bash
   cat /var/lib/tor/electrs_hidden_service/hostname
   ```

</details>

# 📚 More

<a id="after-install"></a>

## After installation

### Check sync

On Bitcoin Core, run `bitcoin-cli getblockchaininfo`. Look for `initialblockdownload` set to `false` and `blocks` caught up to `headers`. On a packaged node, check its dashboard. Wait for the Electrum index to catch up too.

### Connect Sparrow via Tor

For this ODROID-M1 setup, keep electrs running. In Sparrow, open **Settings → Server → Private Electrum**. Enter the electrs `.onion` address from step 17, port `50001`, with SSL off for this Tor service. Select **Test Connection**. On other systems use the port and SSL settings provided by your node.

### If it stops working

If sync stalls, check free disk space, peers and the system clock. If Sparrow fails, check Tor, the onion address and electrs logs. Never forward the RPC port to the internet. Before updating, check backups and read the project’s release notes. After restarting, check sync and test the connection again.

### Other services

- **Core Lightning (CLN):** the Lightning Network for payments, set up
  in separate lessons.
- **Mempool.space:** a self hosted block explorer, using MariaDB,
  Node.js, a backend and a frontend, with `pm2` to manage the processes.

## 🧪 Testnet

For learning: coins with no value and tiny fees. Mining goes up and
down and the difficulty changes.

- Wallets: Green, Electrum, Specter, Sparrow
- BTCBouncer: testnet payments
- BTCSigner: testnet multisig

## ⌨️ bitcoin-cli

Format: `bitcoin-cli [options] <command> [params]`, and `bitcoin-cli
help` lists everything.

- Blockchain: `getblockcount`, `getblockchaininfo`, `getblock`
- Network: `getnetworkinfo`, `getpeerinfo`
- Wallet: `getbalance`, `sendtoaddress`, `listunspent`
- Raw: `createpsbt`, `decodepsbt`, `signrawtransactionwithwallet`

## 🔗 Resources

- [Officine Bitcoin lessons](https://officinebitcoin.it/lezioni/fulhar/):
  hardware, Bitcoin Core, electrs, testnet, bitcoin-cli
- [Officine Bitcoin Debian lesson](https://officinebitcoin.it/lezioni/debian/)
- [Learning Bitcoin from the Command Line](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line),
  including [Using Tor](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line/blob/master/14_0_Using_Tor.md)
  and [Changing your Bitcoin hidden services](https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line/blob/master/14_2_Changing_Your_Bitcoin_Hidden_Services.md)
- [Bitcoin Core](https://bitcoincore.org/) and its
  [Tor notes](https://github.com/bitcoin/bitcoin/blob/master/doc/tor.md)
- [Setting up a Tor hidden service](https://en.bitcoin.it/wiki/Setting_up_a_Tor_hidden_service)
- [electrs](https://github.com/romanz/electrs) and its
  [config docs](https://github.com/romanz/electrs/blob/master/doc/config.md)
- [Bitcoin Core config generator](https://jlopp.github.io/bitcoin-core-config-generator/)
- [Mempool](https://mempool.space/)
- [ODROID-M1 Petitboot autoboot](https://wiki.odroid.com/getting_started/petitboot/os_installation_using_otg?s[]=autoboot#set_autoboot)
  and the [ODROID forum thread](https://forum.odroid.com/viewtopic.php?t=37109)

<a id="credits"></a>

## 🙏 Credits

Translated from these [Satoshi Spritz](https://satoshispritz.it/) talks
(in Italian):

- [bitcoin node: software, hardware and DIY](https://satoshispritz.it/presentazioni/260311-bitcoin-node.pdf),
  Valerio Vaccaro, Satoshi Spritz Milano, licensed
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [bitcoin node on ODROID-M1, part 1: installing the operating system](https://satoshispritz.it/presentazioni/241031-odroid.pdf),
  Satoshi Spritz Treviso, 29 October 2024
- [bitcoin node on ODROID-M1, part 2: installing Bitcoin Core and starting the sync](https://satoshispritz.it/presentazioni/241031-odroid2.pdf),
  Satoshi Spritz Treviso, 19 November 2024
- [bitcoin node on the Tor network](https://satoshispritz.it/presentazioni/241031-tor.pdf),
  Satoshi Spritz Treviso, 14 January 2025
- [Electrum server: electrs](https://satoshispritz.it/presentazioni/241031-electrs.pdf),
  Satoshi Spritz Treviso, 11 February 2025
