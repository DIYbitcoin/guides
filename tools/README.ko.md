# 🧰 유용한 도구

다른 비트코인 사람들이 만든 무료 도구로, 이 가이드에서 설치한 것을 쓸 때
도움이 돼요. 항목마다 무엇을 하는지, 어떻게 쓰는지, 왜 도움이 되는지
적었어요.

## 🖥️ 노드 도구

[노드 가이드](../nodes/)로 설치한 노드나, 어떤 Bitcoin Core 노드에든
쓸 수 있어요.

### 📊 Addrman 상태 대시보드

🌐 [stratospher.github.io/addrman-dashboard](https://stratospher.github.io/addrman-dashboard/),
코드는 [stratospher/addrman-dashboard](https://github.com/stratospher/addrman-dashboard)에 있어요

**무엇인가요:** 내 노드는 연결할 수 있는 다른 비트코인 노드들의 주소록을
`peers.dat`라는 파일에 저장해 둬요. 이 페이지는 그 파일을 읽고 상태가
건강한지 확인해요: 대부분의 주소가 아직 작동하는지, 여러 다른 네트워크와
제공업체에서 왔는지를요. 주소록이 죽은 주소나 서로 비슷한 주소로 가득하면,
누군가가 내 노드를 자기 노드들로 둘러싸고 가짜 비트코인 상황을 보여 주기가
더 쉬워져요("이클립스 공격").

**왜 도움이 되나요:** 내 노드가 잘 연결되어 있는지 한눈에 볼 수 있어요.
확인 항목마다 체크나 엑스 표시가 나오고, 아래에 차트가 있어요.

**사용 방법:**

1. 노드가 아니라 내 컴퓨터에서, 노드의 주소록을 다운로드 폴더로
   복사해요:

   ```
   scp USERNAME@IP_ADDRESS:~/.bitcoin/peers.dat ~/Downloads/peers.dat
   ```

2. 대시보드를 열고 **Choose peers.dat**를 클릭한 다음, 다운로드 폴더에
   있는 파일을 골라요.
3. 다 쓰고 나면 다운로드 폴더에 있는 복사본을 지워요.

🔒 **프라이버시:** `peers.dat`에는 키도, 코인도, 지갑도 없고 다른 노드들의
주소만 들어 있어요. 이 페이지의 코드는 파일을 브라우저 안에서 열고 아무
데도 보내지 않아요. 그래도 파일이나 그 스크린샷은 올리지
마세요. 이 목록으로 누군가가 내 노드를 찾아낼 수 있거든요.

🧅 내 노드가 Tor로만 운영된다면(노드 가이드의 10단계), 대부분의 주소가
`.onion` 주소일 거예요. 정상이에요.

### 💬 bnoc.xyz

🌐 [bnoc.xyz](https://bnoc.xyz/)

**무엇인가요:** Bitcoin Network Operations Collective예요. 노드 운영자와
연구자가 비트코인 네트워크에서 본 것을 나누는 공개 포럼이에요: 이상한
피어, 실패한 메시지, 장애, 새 모니터링 도구 같은 것들이요. 위의 addrman
대시보드도 처음에 여기서 공유됐어요.

**왜 도움이 되나요:** 직접 실행하는 도구가 아니라, 내 노드가 이상하게
움직일 때 찾아보는 곳이에요. 먼저 검색해 보고, 아직 아무도 본 적이
없다면 내 노드의 `debug.log`에 나온 내용을 올리세요. 읽기만 할 때는
계정이 필요 없어요.

## 📟 서명 장치 도구

### 🧪 시그넷으로 송금 연습하기

시그넷(signet)은 연습용 비트코인 네트워크예요. 코인은 무료이고 가치가
없어서, 위험 없이 내 서명 장치로 보내고 받아 볼 수 있어요.

🌐 무료 시그넷 코인: [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)

**1. Sparrow 준비하기**

- [sparrowwallet.com/download](https://sparrowwallet.com/download/)에서 Sparrow를 설치해요
- 시그넷으로 시작해요:
  - Mac: `open /Applications/Sparrow.app --args -n signet`
  - Windows: `Sparrow.exe -n signet`
  - Linux: `Sparrow/bin/Sparrow -n signet`
- 첫 화면에서: Configure Server > Public Server > mempool.space

**2. 서명 장치를 테스트넷으로 설정하기** (시드 단어를 불러오기 전에)

- Krux: Settings > Default Wallet > Network > Testnet
- Kern: 홈 화면의 설정 버튼 > Network > Testnet
- KISS Signer: SETTINGS > SIGNER > NETWORK

**3. Sparrow에 서명 장치 추가하기**

- File > New Wallet > 이름 입력 > Create Wallet
- Airgapped Hardware Wallet을 클릭하고, 내 서명 장치 옆의 Scan…을 클릭해요
  (목록에 없나요? SeedSigner > Scan…을 쓰세요)
- 서명 장치의 공개 키 QR을 노트북 카메라에 보여 줘요:
  - Krux: Extended Public Key > zpub QR
  - Kern: Extended Public Key > Show XPUB
  - KISS Signer: KEYS > PAIR COORDINATOR
- Apply를 클릭해요

**4. 무료 코인 받기**

- Sparrow에서 Receive를 클릭하고 주소를 복사해요
- [bitcoinsignetfaucet.com](https://bitcoinsignetfaucet.com/)에 붙여 넣어요
- Transactions에서 기다려요. 몇 분 걸릴 수 있어요

**5. 보내기**

- Send: 주소와 금액 입력 > Create Transaction >
  Finalize Transaction for Signing > Show QR
- 서명 장치로 QR을 스캔하고, 주소와 금액을 확인한 다음 서명해요:
  - Krux: Sign > PSBT > Load from camera
  - Kern: Scan
  - KISS Signer: SIGN > SCAN QR
- Sparrow에서 Scan QR을 클릭하고 서명된 QR을 보여 줘요
- 선택 사항: 아래 미리 보기 도구로 먼저 확인해요
- Broadcast Transaction을 클릭해요

### 🔍 보내기 전에 거래 확인하기

🌐 [mempool.space/signet/tx/preview](https://mempool.space/signet/tx/preview)
(진짜 비트코인은: [mempool.space/tx/preview](https://mempool.space/tx/preview))

**무엇인가요:** 서명된 거래를 붙여 넣으면, 아무것도 나가기 전에 어느
주소로 얼마가 가는지 정확히 볼 수 있어요.

**사용 방법:**

1. Sparrow에서 서명된 QR을 다시 스캔한 다음, 서명된 거래를 복사해요
2. 미리 보기 페이지를 열고 **offline mode**를 켜요. 그래야 페이지가
   mempool.space 서버에서 내 코인을 조회하지 않아요
3. 붙여 넣고 Preview를 클릭해요
4. 주소와 금액이 보내려던 것과 맞는지 확인해요. 그런 다음 이 페이지가
   아니라 Sparrow로 돌아가서 전송해요

### 🔩 시드 단어용 금속 백업 고르기

🌐 [jlopp.github.io/metal-bitcoin-storage-reviews](https://jlopp.github.io/metal-bitcoin-storage-reviews/)

**무엇인가요:** Jameson Lopp이 시드 단어용 금속 백업 75개를 불, 녹, 압착에
견디는지 시험하고 하나하나 등급을 매겼어요.

**왜 도움이 되나요:** 종이는 타고 젖어요. 어떤 금속 백업이 살아남는지
보여 주는데, 저렴한 DIY 키트도 점수가 좋아요: SAFU Ninja DIY(A-, 약
$15)와 Steel Wallet DIY(A, 약 $20).

## 🕵️ 프라이버시 도구

### 🔎 거래에서 무엇이 드러나는지 보기

🌐 [am-i.exposed](https://am-i.exposed/),
코드는 [Copexit/am-i-exposed](https://github.com/Copexit/am-i-exposed)에 있어요

**무엇인가요:** 프라이버시 검사 도구예요. 거래나 주소, 또는 Sparrow에서
만든 서명 전 거래를 붙여 넣으면 0점에서 100점까지 점수를 매기고,
블록체인을 지켜보는 사람이 무엇을 알아낼 수 있는지 보여 줘요: 어느 출력이
내 거스름돈일 가능성이 큰지, 어떤 코인들이 같은 사람 것으로 보이는지,
결제 금액임을 드러내는 딱 떨어지는 금액 같은 것들이에요.

**왜 도움이 되나요:** 아직 고칠 수 있는 서명 전에 프라이버시 실수를 찾을
수 있어요. 예를 들어 Sparrow에서 다른 코인을 고르면 돼요.

**사용 방법:**

1. Sparrow에서 **Finalize Transaction for Signing**을 누른 다음,
   **File > Save PSBT > To Clipboard > As Base64**를 클릭해요
2. [am-i.exposed](https://am-i.exposed/)를 열고 입력란에 붙여 넣은 뒤
   결과를 읽어요
3. 고칠 수 있는 것은 Sparrow에서 고치고, 평소처럼 서명 장치로 서명해요

🔒 **프라이버시:** 이렇게 서명 전 거래를 붙여 넣으면 거래가 어디로도
전송되지 않고, 검사는 브라우저 안에서 이루어져요. 결과 페이지에 있는
**Look up on mempool.space**는 누르지 마세요. 누르면 곧 쓰려는 코인과 그
코인이 가는 곳을 mempool.space가 알게 돼요.

주소나 거래 ID를 조회하면 항상 mempool.space에 물어보기 때문에,
mempool.space가 조회한 내용과 함께 내 IP 주소를 보게 돼요. 그럴 때는
Tor Browser를 쓰세요.
