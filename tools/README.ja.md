# 🧰 便利なツール

ほかのビットコインに関わる人たちが作った無料のツールで、これらのガイドで用意したものに役立ちます。それぞれ、何をするのか、使い方、役に立つ理由を書いています。

## 🖥️ ノードのツール

[ノードのガイド](../nodes/)で立ち上げたノード、またはどの Bitcoin Core ノードにも使えます。

### 📊 Addrman の健全性ダッシュボード

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/)、コードは [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)

**どんなものか：** ノードは、接続できるほかのビットコインノードのアドレス帳を持っていて、`peers.dat` というファイルに保存しています。このページはそのファイルを読み込み、健全かどうかを確認します：ほとんどのアドレスがまだ使えるか、そしてさまざまなネットワークやプロバイダーから来ているか。アドレス帳が使えないアドレスや似たようなアドレスばかりだと、誰かがあなたのノードを自分のノードで取り囲み、ビットコインの偽の状態を見せることが簡単になります（「エクリプス攻撃」）。

**役に立つ理由：** チェックごとのチェックマークかバツ印と、その下のグラフで、ノードがうまくつながっているかがひと目でわかります。

**使い方：**

1. ノードではなく自分のパソコンで、ノードからアドレス帳をダウンロードフォルダにコピーします：

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. ダッシュボードを開いて **Choose peers.dat** をクリックし、ダウンロードフォルダにあるファイルを選びます。
3. 終わったら、ダウンロードフォルダのコピーを削除します。

🔒 **プライバシー：** `peers.dat` には鍵もコインもウォレットも入っておらず、ほかのノードのアドレスだけです。このページのコードは、ファイルをブラウザの中で開き、どこにも送信しません。それでも、ファイルやそのスクリーンショットは公開しないでください。このリストから、誰かがあなたのノードを見つけ出せることがあります。

🧅 ノードを Tor だけで動かしている場合（ノードのガイドのステップ10）、ほとんどのアドレスは `.onion` のものになります。これは想定どおりです。

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**どんなものか：** Bitcoin Network Operations Collective は、ノードを動かす人や研究者が、ビットコインネットワークで見たことを共有する公開フォーラムです：おかしなピア、失敗したメッセージ、障害、新しい監視ツール。上の addrman ダッシュボードも、最初はここで共有されました。

**役に立つ理由：** 自分で動かすツールではなく、ノードの様子がおかしいときに見に行く場所です。まず検索し、まだ誰も見ていないことなら、ノードの `debug.log` に出ている内容を投稿します。読むだけならアカウントは要りません。

## 📟 署名デバイスのツール

### 🧪 signet で送金を練習する

signet は練習用のビットコインネットワークです：コインは無料で価値がないので、署名デバイスで送金と受け取りをリスクなしで試せます。

🌐 無料の signet コイン：[bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Sparrow を準備する**

- [sparrowwallet.com/download](https://sparrowwallet.com/download/) から Sparrow をインストールします。
- signet で起動します：
  - Mac：`open /Applications/Sparrow.app --args -n signet`
  - Windows：`Sparrow.exe -n signet`
  - Linux：`Sparrow/bin/Sparrow -n signet`
- 最初の画面で：Configure Server > Public Server > mempool.space

**2. 署名デバイスを testnet に設定する**（シードワードを読み込む前に）

- Krux：Settings > Default Wallet > Network > Testnet
- Kern：ホーム画面の設定ボタン > Network > Testnet
- KISS Signer：SETTINGS > SIGNER > NETWORK

**3. 署名デバイスを Sparrow に追加する**

- File > New Wallet > 名前を入力 > Create Wallet
- Airgapped Hardware Wallet をクリックし、自分の署名デバイスの横にある Scan… をクリックします（リストにない場合は SeedSigner > Scan… を使います）。
- 署名デバイスの公開鍵の QR コードを、ノートパソコンのカメラに見せます：
  - Krux：Extended Public Key > zpub QR
  - Kern：Extended Public Key > Show XPUB
  - KISS Signer：KEYS > PAIR COORDINATOR
- Apply をクリックします。

**4. 無料のコインをもらう**

- Sparrow で Receive をクリックし、アドレスをコピーします。
- それを [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/) に貼り付けます。
- Transactions で待ちます。数分かかることがあります。

**5. 送る**

- Send：アドレスと金額を入力 > Create Transaction > Finalize Transaction for Signing > Show QR
- 署名デバイスで QR コードを読み取り、アドレスと金額を確認して署名します：
  - Krux：Sign > PSBT > Load from camera
  - Kern：Scan
  - KISS Signer：SIGN > SCAN QR
- Sparrow で Scan QR をクリックし、署名済みの QR コードを見せます。
- 任意：先に下のプレビューツールで確認します。
- Broadcast Transaction をクリックします。

### 🔍 送る前に取引を確認する

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)（本物のビットコインの場合：[mempool.space/tx/preview](https://mempool.space/tx/preview)）

**どんなものか：** 署名済みの取引を貼り付けると、何かが送られる前に、どのアドレスにいくら届くのかを正確に確認できます。

**使い方：**

1. Sparrow で署名済みの QR コードを読み取ったら、署名済みの取引をコピーします。
2. プレビューのページを開いて **offline mode** をオンにします。こうすると、ページが mempool.space のサーバーで自分のコインを調べません。
3. 貼り付けて Preview をクリックします。
4. アドレスと金額が、送るつもりだったものと合っているか確認します。そのあと、このページではなく Sparrow に戻ってブロードキャストします。

### 🔩 シードワード用の金属バックアップを選ぶ

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**どんなものか：** Jameson Lopp が、シードワード用の金属バックアップ75種類を、火、さび、押しつぶしに対してテストし、それぞれを評価しました。

**役に立つ理由：** 紙は燃えますし、濡れます。どの金属バックアップが耐えられるかがわかり、安い DIY キットの評価も高いです：SAFU Ninja DIY（A-、約 $15）と Steel Wallet DIY（A、約 $20）。

## 🕵️ プライバシーのツール

### 🔎 取引から何がわかるかを見る

🌐 [am-i.exposed](https://am-i.exposed/)、コードは [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)

**どんなものか：** プライバシーを調べるスキャナーです。取引、アドレス、または Sparrow の未署名の取引を貼り付けると、0から100のスコアと、ブロックチェーンを見ている人に何がわかるかを表示します：どの出力がおそらくお釣りか、どのコインが同じ人のものに見えるか、支払いだとわかってしまう切りのいい金額など。

**役に立つ理由：** プライバシーの問題に署名する前に気づけます。その時点なら、たとえば Sparrow で別のコインを選ぶなどして、まだ直せます。

**使い方：**

1. Sparrow で **Finalize Transaction for Signing** のあと、**File > Save PSBT > To Clipboard > As Base64** をクリックします。
2. [am-i.exposed](https://am-i.exposed/) を開き、入力欄に貼り付けて、結果を読みます。
3. 直せるところを Sparrow で直してから、いつもどおり署名デバイスで署名します。

🔒 **プライバシー：** この方法で未署名の取引を貼り付けても、取引はどこにも送信されず、確認はブラウザの中で行われます。結果のページにある **Look up on mempool.space** は押さないでください。押すと、これから使うコインとその送り先が mempool.space に伝わります。

アドレスや取引 ID を調べると、必ず mempool.space に問い合わせます。そのため mempool.space には、調べた内容と一緒にあなたの IP アドレスが見えます。この場合は Tor Browser を使ってください。
