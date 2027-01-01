# 🧰 实用工具

其他比特币人做的免费工具，能帮你用好这些指南搭建的东西。每一项都会说明它是做什么的、
怎么用，以及为什么有用。

## 🖥️ 节点工具

适用于你按[节点指南](../nodes/)搭建的节点，或任何 Bitcoin Core 节点。

### 📊 Addrman 健康仪表盘

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/)，
代码在 [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**它是什么：** 你的节点会保存一本通讯录，记着它能连接的其他比特币节点，存在一个叫
`peers.dat` 的文件里。这个页面会读取这个文件，检查它是否健康：大多数地址是否还能用，
以及它们是否来自许多不同的网络和服务商。如果你的通讯录里全是失效的或者彼此相似的地址，
别人就更容易用自己的节点包围你的节点，让它看到一个虚假的比特币网络（也就是“日蚀攻击”）。

**为什么有用：** 你一眼就能看出你的节点连接得好不好，每项检查都有一个勾或一个叉，
下面还有图表。

**怎么用：**

1. 在你的电脑上（不是在节点上），把通讯录从节点复制到你的“下载”（Downloads）文件夹：

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. 打开仪表盘，点 **Choose peers.dat**，然后选“下载”里的那个文件。
3. 用完以后，删掉“下载”里的那份副本。

🔒 **隐私：** `peers.dat` 里没有密钥、币或钱包，只有其他节点的地址。这个页面的代码只在你的浏览器里
打开这个文件，不会把任何东西发送出去。即便如此，也不要公开这个文件或它的截图，
因为这份列表可能帮别人认出你的节点。

🧅 如果你的节点只走 Tor（节点指南的第 10 步），大多数地址都会是 `.onion` 地址。这是正常的。

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**它是什么：** Bitcoin Network Operations Collective（比特币网络运维协作组），一个公开论坛，
节点运营者和研究人员在这里分享他们在比特币网络上看到的情况：奇怪的对等节点、失败的消息、
宕机，以及新的监控工具。上面的 addrman 仪表盘最早就是在这里分享的。

**为什么有用：** 它不是一个要你运行的工具，而是你的节点出现异常时该去看的地方。先在上面搜索；
如果还没有人遇到过，就把你节点的 `debug.log` 里显示的内容发上去。阅读不需要账号。

## 📟 签名器工具

### 🧪 在 signet 上练习发送

Signet 是一个练习用的比特币网络：上面的币是免费的，一文不值，所以你可以用你的签名器收发，
没有任何风险。

🌐 免费的 signet 币：[bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. 准备好 Sparrow**

- 从 [sparrowwallet.com/download](https://sparrowwallet.com/download/) 安装 Sparrow
- 以 signet 模式启动它：
  - Mac：`open /Applications/Sparrow.app --args -n signet`
  - Windows：`Sparrow.exe -n signet`
  - Linux：`Sparrow/bin/Sparrow -n signet`
- 在第一个画面上：Configure Server > Public Server > mempool.space

**2. 把你的签名器设为 testnet**（在载入助记词之前）

- Krux：Settings > Default Wallet > Network > Testnet
- Kern：主屏幕上的设置按钮 > Network > Testnet
- KISS Signer：SETTINGS > SIGNER > NETWORK

**3. 把你的签名器添加到 Sparrow**

- File > New Wallet > 输入一个名字 > Create Wallet
- 点 Airgapped Hardware Wallet，然后点你的签名器旁边的 Scan…
  （列表里没有？用 SeedSigner > Scan…）
- 把签名器的公钥二维码对准笔记本电脑的摄像头：
  - Krux：Extended Public Key > zpub QR
  - Kern：Extended Public Key > Show XPUB
  - KISS Signer：KEYS > PAIR COORDINATOR
- 点 Apply

**4. 领取免费的币**

- 在 Sparrow 里点 Receive，复制地址
- 把它粘贴到 [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)
- 在 Transactions 里等待，可能要几分钟

**5. 发送**

- Send：输入地址和金额 > Create Transaction >
  Finalize Transaction for Signing > Show QR
- 用你的签名器扫描这个二维码，核对地址和金额，然后签名：
  - Krux：Sign > PSBT > Load from camera
  - Kern：Scan
  - KISS Signer：SIGN > SCAN QR
- 在 Sparrow 里点 Scan QR，出示签好名的二维码
- 可选：先用下面的预览工具检查一下
- 点 Broadcast Transaction

### 🔍 发送前检查交易

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
（真正的比特币用：[mempool.space/tx/preview](https://mempool.space/tx/preview)）

**它是什么：** 粘贴一笔已签名的交易，在任何东西发出去之前，准确看到哪些地址会收到多少。

**怎么用：**

1. 在 Sparrow 里，把签好名的二维码扫回来以后，复制已签名的交易
2. 打开预览页面，打开 **offline mode**，这样页面就不会去 mempool.space
   的服务器上查询你的币
3. 粘贴，然后点 Preview
4. 核对地址和金额是否和你想发送的一致。然后回到 Sparrow 去广播，不要在这个页面广播

### 🔩 为你的助记词挑一个金属备份

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**它是什么：** Jameson Lopp 测试了 75 种保存助记词的金属备份，检验它们抗火、抗锈和抗挤压的能力，
并给每一种打了分。

**为什么有用：** 纸会烧掉，也会受潮。这里能看出哪些金属备份经得住考验，而且便宜的 DIY
套件得分也不错：SAFU Ninja DIY（A-，约 15 美元）和 Steel Wallet DIY（A，约 20 美元）。

## 🕵️ 隐私工具

### 🔎 看看一笔交易会暴露什么

🌐 [am-i.exposed](https://am-i.exposed/)，
代码在 [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**它是什么：** 一个隐私扫描工具。粘贴一笔交易、一个地址，或者 Sparrow 里一笔未签名的交易，
它会给出 0 到 100 的分数，并说明观察区块链的人能从中看出什么：哪个输出很可能是你的找零，
哪些币看起来属于同一个人，哪些整数金额会暴露付款，等等。

**为什么有用：** 你可以在签名之前发现隐私问题，这时还来得及改，比如在 Sparrow 里换用别的币。

**怎么用：**

1. 在 Sparrow 里点 **Finalize Transaction for Signing** 之后，点
   **File > Save PSBT > To Clipboard > As Base64**
2. 打开 [am-i.exposed](https://am-i.exposed/)，粘贴到输入框里，然后看结果
3. 能改的先在 Sparrow 里改好，再像平常一样用签名器签名

🔒 **隐私：** 这样粘贴未签名的交易，不会把它发送到任何地方，检查在你的浏览器里完成。
不要点结果页面上的 **Look up on mempool.space**。点了就等于告诉 mempool.space
你准备花哪些币、要花到哪里。

查询地址或交易 ID 时，总会去问 mempool.space，它就会同时看到你的 IP 地址和你查询的内容。
这类查询请用 Tor Browser。
