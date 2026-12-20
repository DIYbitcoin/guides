# 📟 DIY 서명 장치

직접 만드는 오픈 소스 비트코인 서명 장치예요.

<a id="builds"></a>

### 모든 DIY 서명 장치

모든 오픈 소스 DIY 서명 장치와 만드는 방법이에요.

- **Krux** · K210 보드 · [Krux-Installer로 설치](https://selfcustody.github.io/krux/getting-started/installing/from-gui/) · [ESP32-P4 포트](https://github.com/kkdao/krux/tree/p4/port) *비공식. 테스트 자금만 쓰세요.*
- **Jade DIY** · ESP32, ESP32-S3 보드 · [보드를 골라 만들기](https://github.com/Blockstream/Jade/tree/master/diy) · [배선 예시](https://github.com/Blockstream/Jade/blob/master/diy/esp32-wrover-cam/README.md)
- **SeedSigner** · Raspberry Pi Zero · [부품 목록과 설치](https://github.com/SeedSigner/seedsigner#shopping-list) · [ESP32-P4 포트](https://github.com/kdmukai/seedsigner-micropython-builder) *테스트 자금만 쓰세요.*
- **ShieldSigner** · Raspberry Pi 또는 Luckfox Pico · [구성과 조립 방법](https://github.com/3rdIteration/seedsigner/blob/dev/docs/hardware.md) · [쇼핑 목록](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md)
- **Specter-DIY** · 디스커버리 보드, 판매 종료 · [ESP32-P4 포트](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) *비공식. 테스트 자금만 쓰세요.*
- **Satochip-DIY** · Javacard · [그림 가이드](../javacards/) · [애플릿 설치](https://github.com/3rdIteration/Satochip-DIY#flashing-applets-to-javacards)
- **Kern** · ESP32-P4 터치 보드 · [Waveshare 3.5인치 플래싱](#workshop)
- **KISS Signer** · ESP32-P4 터치 보드 · [Waveshare 3.5인치 플래싱](#workshop)

### Waveshare 3.5인치 보드 플래싱

워크숍 보드에 Kern, KISS Signer 또는 SeedSigner를 설치해요.

- [시작하기 전에](#workshop)
- [Kern](#kern) · [KISS Signer](#kiss) · [SeedSigner](#seedsigner)
- [배터리 넣기](#battery) · [문제 해결](#troubleshooting)

## 📟 모든 서명 장치와 보드

| 서명 장치 | 보드 | 칩 | ESP32-P4 |
|---|---|---|---|
| Krux | M5StickV, Maix Amigo, Maix Dock, Maix Cube, Yahboom, WonderMV, TZT, Embed Fire, WonderK PRO | K210 | [ESP32-P4 포트](https://github.com/kkdao/krux/tree/p4/port), Waveshare 3.5″와 Guition 4.3″, v1.x 칩. Krux 팀이 만든 것이 아니에요. 테스트 자금만 쓰세요. |
| Jade | TTGO T-Display, M5Stack, ESP32-CAM, Waveshare 보드 등 | ESP32, ESP32-S3 | |
| SeedSigner | Raspberry Pi Zero | Raspberry Pi | [실험용 포트](#seedsigner), Waveshare 4.3″, Guition 4.3″, Waveshare 3.5″. 테스트 자금만 쓰세요. |
| ShieldSigner | Raspberry Pi Zero, Luckfox Pico | Raspberry Pi, Rockchip | |
| Specter-DIY | STM32F469 디스커버리 보드, 판매 종료 | STM32 | [ESP32-P4 포트](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port), Waveshare 4.3″, v1.x와 v3.x 칩. Specter 팀이 만든 것이 아니에요. 테스트 자금만 쓰세요. |
| Satochip-DIY | J3H145 또는 J3R180 자바카드 | 스마트카드 | |
| Kern | Waveshare ESP32-P4 터치 보드와 ESP32-P4-Pico, Elecrow CrowPanel, Guition 4.3인치 | ESP32-P4 | [Waveshare 3.5″ · v1.x / v3.x](#kern) |
| KISS Signer | Guition 4.3인치, Waveshare 3.5인치, Guition 7인치 | ESP32-P4 | [Waveshare 3.5″ · v1.x](#kiss) |

## 💬 코드와 도움 채팅방

🦾 DIYbitcoin 채팅방 [t.me/DIYbitcoin](https://t.me/DIYbitcoin)에서는
이 서명 장치 어느 것에 대해서든 질문할 수 있어요. 서명 장치마다 따로
있는 채팅방은 아래 표에 있어요.

| 서명 장치 | 코드 | 텔레그램 |
|---|---|---|
| Krux | [selfcustody/krux](https://github.com/selfcustody/krux) · [ESP32-P4 · 비공식 포트](https://github.com/kkdao/krux/tree/p4/port) | [t.me/KruxDIY](https://t.me/KruxDIY) |
| Jade | [Blockstream/Jade](https://github.com/Blockstream/Jade) | Blockstream 직원 여러 명이 [DIYbitcoin 채팅방](https://t.me/DIYbitcoin)에 있어요 |
| SeedSigner | [SeedSigner/seedsigner](https://github.com/SeedSigner/seedsigner) · [ESP32-P4 · 실험용 포트](https://github.com/kdmukai/seedsigner-micropython-builder) | [SeedSigner 채팅방](https://t.me/joinchat/GHNuc_nhNQjLPWsS) |
| ShieldSigner | [3rdIteration/seedsigner](https://github.com/3rdIteration/seedsigner) | [ShieldSigner 채팅방](https://t.me/+mp3CIjCQuk0yMjUx) |
| Specter-DIY | [cryptoadvance/specter-diy](https://github.com/cryptoadvance/specter-diy) · [ESP32-P4 · 비공식 포트](https://github.com/sandman21vs/specter-diy/tree/esp32-p4-port) | [Specter-DIY 채팅방](https://t.me/+VEinVSYkW5TUl5Ai) |
| Satochip-DIY | [3rdIteration/Satochip-DIY](https://github.com/3rdIteration/Satochip-DIY) | [Satochip_DIY 채팅방](https://t.me/+mp3CIjCQuk0yMjUx) |
| Kern | [odudex/Kern](https://github.com/odudex/Kern) | [t.me/kern_custody](https://t.me/kern_custody) |
| KISS Signer | [DIYbitcoin/kiss-signer](https://github.com/DIYbitcoin/kiss-signer) | [t.me/KISS_signer](https://t.me/KISS_signer) |

## 🎮 사기 전에 써 보기

보드를 사기 전에 내 컴퓨터에서 각 서명 장치의 화면을 직접 만져 보세요.
브라우저에서 돌아가는 건 KISS Signer뿐이에요. 나머지는 내 컴퓨터에
설치해야 하고, 일부는 빌드 도구가 필요해요.

| 서명 장치 | 시뮬레이터 | 실행 환경 |
|---|---|---|
| Krux | [Krux 장치 시뮬레이터](https://github.com/selfcustody/krux#run-the-device-simulator) | 내 컴퓨터 |
| Jade | [Jade 에뮬레이터](https://github.com/Blockstream/Jade#emulatorvirtualizer-qemu-in-docker) | 내 컴퓨터, Docker 안에서 |
| SeedSigner | [SeedSigner 에뮬레이터](https://github.com/enteropositivo/seedsigner-emulator), 커뮤니티 프로젝트 | 내 컴퓨터 |
| ShieldSigner | [데스크톱 시뮬레이션 가이드](https://github.com/3rdIteration/seedsigner/blob/dev/docs/desktop_simulation.md) | 내 컴퓨터 |
| Specter-DIY | [Specter-DIY 시뮬레이터](https://github.com/cryptoadvance/specter-diy/blob/master/docs/simulator.md) | 내 컴퓨터 (Linux 또는 macOS) |
| Satochip-DIY | 없음: 화면이 없는 카드예요 | |
| Kern | [Kern 데스크톱 시뮬레이터](https://github.com/odudex/Kern#desktop-simulator) | 내 컴퓨터 |
| KISS Signer | [KISS Signer 시뮬레이터](https://diybitcoin.github.io/kiss-signer/sim/) | 내 브라우저 |

## 🛒 구매처

각 프로젝트가 안내하는 보드 구매처예요. KISS Signer의 README는 보드
이름만 적고 매장은 적지 않아서, 그 줄에는 보드를 파는 곳을 적었어요.

| 서명 장치 | 구매처 |
|---|---|
| Krux | [Krux 부품 목록](https://selfcustody.github.io/krux/parts/) |
| Jade | [Jade DIY 하드웨어 가이드](https://github.com/Blockstream/Jade/tree/master/diy) |
| SeedSigner | Raspberry Pi Zero: [SeedSigner 쇼핑 목록](https://github.com/SeedSigner/seedsigner#shopping-list). ESP32-P4: [스토어 링크가 있는 보드 목록](https://github.com/kdmukai/seedsigner-micropython-builder#readme) |
| ShieldSigner | [ShieldSigner 쇼핑 목록](https://github.com/3rdIteration/seedsigner/blob/dev/docs/shopping_list.md) |
| Specter-DIY | STM32F469 디스커버리 보드는 이제 팔지 않아요. ESP32-P4 포트: [Waveshare 4.3인치 보드](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4.3.htm) |
| Satochip-DIY | [Satochip-DIY 구매처](https://github.com/3rdIteration/Satochip-DIY#where-to-buy) |
| Kern | [Kern 하드웨어 목록](https://github.com/odudex/Kern#hardware), 보드마다 스토어 링크가 있어요 |
| KISS Signer | Waveshare 3.5인치: [Waveshare 스토어](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm) 또는 내 나라의 [Waveshare 판매점](https://www.waveshare.com/distributors). Guition 4.3인치와 7인치: AliExpress에서 [JC4880P443C](https://www.aliexpress.com/w/wholesale-JC4880P443C.html)나 [JC1060P470C](https://www.aliexpress.com/w/wholesale-JC1060P470C.html)를 검색하거나, 내 나라의 Amazon에서 같은 모델 번호를 검색하세요 |

<a id="workshop"></a>

## 🛠️ 워크숍: Waveshare 3.5인치 보드

서명 장치는 비트코인 키를 보관하고 거래에 서명하는 작은 오프라인 장치예요.
그래서 키가 컴퓨터나 휴대폰에 절대 닿지 않아요. 이 가이드에서는 오픈 소스
서명 장치를
[Waveshare ESP32-P4-WIFI6-Touch-LCD-3.5](https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.5.htm)에
설치("플래싱")해요. 카메라와 microSD 슬롯이 있는 3.5인치 터치스크린 보드예요. 납땜은 필요 없어요.

📷 **사용 방법:** 서명 장치는 인터넷에 절대 연결되지 않아요. 장치 카메라로
QR 코드를 스캔해서 Sparrow 같은 지갑 앱과 연결하고, 거래 서명도
같은 방식으로 해요.

⚠️ **워크숍에서 받은 보드는 다시 플래싱하기 전에 먼저 전원을 켜고 어떤 펌웨어가 설치돼 있는지 확인하세요.** 보드마다 다를 수 있어요. 원하는 앱이 이미 있으면 다시 설치할 필요가 없어요. 확실하지 않으면 멈추고 진행자에게 확인하세요.

다시 플래싱하면 기존 펌웨어가 교체되고 저장된 데이터가 지워질 수 있어요. 연습용 시드와 테스트넷만 쓰세요. 실제 키나 자금은 절대 사용하지 마세요.

### 🧰 필요한 것

- 📟 Waveshare 3.5인치 보드
- 🔌 데이터 전송이 되는 USB-C 케이블. 충전 전용 케이블은 보드에 전원은
  들어가지만 컴퓨터가 보드를 전혀 인식하지 못해요.
- 💻 컴퓨터: SeedSigner는 Mac이나 Linux나 Windows, Kern과 KISS Signer는
  **Chrome**이나 **Brave**가 있는 컴퓨터면 다 돼요

### 👉 서명 장치 고르기

부팅 화면으로 설치된 앱을 짐작할 수 있지만 펌웨어가 정품인지, 칩 버전이 무엇인지는 알 수 없어요. 바꾸려면 아래에서 하나만 골라 따라 하세요.

- **[Kern](#kern)** 로고 다음에 PIN 입력 화면이나 **Kern is R&D** 문구가 나올 수 있고, 이어서 **KERN** 메뉴가 열려요. 여기서는 잠기지 않은 v1.x 또는 v3.x 보드용 연구 단계의 CI 빌드를 써요.
- **[KISS Signer](#kiss)**는 서명 기능을 감추는 **FRUIT ISLAND** 게임으로 시작해요. 게임 메뉴에서 손가락으로 **KISS**를 그리세요. 이 릴리스는 **v1.x 전용**이에요. v3.x용은 별도의 서명되지 않은 테스트 빌드예요.
- **[SeedSigner](#seedsigner)** 로고 다음에 **Scan / Seeds / Tools / Settings** 메뉴가 보여요. 3.5인치 버전은 실험용으로 이식한 것으로, 공식 Raspberry Pi 버전과 달라요.

<a id="kern"></a>

## 🌐 Kern

⚠️ 이 가이드의 **Latest CI Build**는 Secure Boot로 잠기지 않은 v1.x와 v3.x 보드용 연구 빌드예요. 이미 잠겨 있으면 멈추세요. 다른 펌웨어로 바꿀 계획이라면 **Secure Boot** 잠금을 켜지 마세요. 한 번 잠그면 되돌릴 수 없어요.

**Chrome**이나 **Brave**가 필요해요. Safari와 Firefox로는 플래싱할 수
없어요.

1. USB-C 케이블을 보드의 **UART** 포트에 꽂고, 반대쪽을 컴퓨터에
   꽂아요.

   🐧 **Linux에서는** 아래 [Linux 단계](#linux-kern)를 먼저 하세요.

2. [Kern 웹 플래셔](https://odudex.github.io/Kern/flash/)를 열어요.
3. **📦 Latest CI Build**는 선택된 그대로 두세요.
4. **Board**에서 **Waveshare ESP32-P4 3.5" (320×480 SPI)**를 골라요.
   목록이 다른 보드로 시작하니까 꼭 확인하세요.
5. **🔌 Connect**를 클릭해요. 작은 창이 열리면 내 보드를 고르고
   (🍎 이름에 `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`이 들어 있어요) **연결**을
   클릭해요.

   ✅ 버튼 아래 검은 상자에 `Connected to: ESP32-P4`가 나와요.
   플래셔가 칩을 읽어서 v1.x나 v3.x 빌드를 알아서 골라요.

6. **⚡ Flash**를 클릭하고, 케이블을 뽑지 말고 기다려요.

   ✅ `Device reset. Flash successful! ✓`가 나와요.

7. 보드를 뽑고 3초 기다린 다음 다시 꽂아요.

   ✅ 보드에서 Kern이 시작돼요. 🎉

<details id="linux-kern">
<summary><b>🐧 Linux 단계: 브라우저가 보드와 통신하게 하기</b></summary>

1. **터미널**을 열어요: **Ctrl + Alt + T**를 눌러요.
2. 실행해요:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 컴퓨터 비밀번호를 물어봐요. 입력하는 동안 아무것도 안 보이는 게
   정상이니까 그냥 입력하고 **Enter**를 누르세요.

3. **컴퓨터에서 로그아웃했다가 다시 로그인**한 다음, 위의 2단계로
   돌아가요.

</details>

📦 [Kern 0.0.23 사전 릴리스](https://github.com/odudex/Kern/releases)에는 3.5인치 보드의 v1.x용과 v3.x용이 모두 있어요. 위에서 고른 CI 빌드와는 별개예요.

다음: [🔋 배터리 넣기](#battery), 문제가 생겼다면
[🩺 문제 해결](#troubleshooting).

<a id="kiss"></a>

## 🌐 KISS Signer

**Chrome**이나 **Brave**가 필요해요. Safari와 Firefox로는 플래싱할 수
없어요.

1. 양쪽이 모두 USB-C인 데이터 케이블을 써요. 한쪽을 보드의 **UART**
   포트에 꽂고 반대쪽은 컴퓨터에 연결해요. 충전 전용 케이블은 쓸 수 없어요.

   🐧 **Linux에서는** 아래 [Linux 단계](#linux-kiss)를 먼저 하세요.

   ⚠️ 이 릴리스는 **v1.x** 칩 전용이에요. 먼저 [칩 버전을 확인](#ss-chip)하고
   이 페이지로 돌아오세요. v3.x이거나 버전이 확실하지 않으면 여기서 멈추세요.
   기기 데이터를 지우거나 펌웨어를 설치하지 마세요.

2. [KISS Signer 설치 페이지](https://diybitcoin.github.io/kiss-signer/)를
   열어요.
3. **Which board is it?**에서 **Waveshare 3.5in**을 골라요.
4. 설치하면 기기 데이터가 모두 지워져요. 빈 연습용 보드만 쓰세요.
   이 키로 관리하는 자금이 전혀 없을 때만
   **This erases the device. I'm starting with keys that hold nothing.**
   상자에 체크하세요.
5. **Connect and install**을 클릭해요. 작은 창이 열리면 내 보드를
   고르고 (🍎 이름에 `usbmodem`, 🐧 `ttyACM`, 🪟 `COM`이 들어 있어요) **연결**을
   클릭해요.
6. 다음 창에서 **Install KISS Signer (Waveshare 3.5in)**을 클릭해요.
   **Erase device**에 체크하고 **Next**, 그다음 **Install**을 클릭해요.
   케이블을 뽑지 말고 기다려요.

   ✅ **Installation complete!**가 나와요.

7. 보드를 뽑고 3초 기다린 다음 다시 꽂아요.

   ✅ 보드가 KISS Signer의 첫 화면인 게임 **FRUIT ISLAND**로 시작해요. 🎉

8. 화면이 계속 검은색이라면 다시 플래싱하지 말고 멈추세요. 화면만으로
   칩 버전을 알 수는 없어요. [칩 버전](#ss-chip)을 다시 확인하고
   [문제 해결](#troubleshooting)을 참고하세요.

   ⚠️ **v3.x**용으로 서명되지 않은 테스트 빌드가 따로 있어요.
   이 가이드에서는 사용하지 않아요.

<details id="linux-kiss">
<summary><b>🐧 Linux 단계: 브라우저가 보드와 통신하게 하기</b></summary>

1. **터미널**을 열어요: **Ctrl + Alt + T**를 눌러요.
2. 실행해요:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 컴퓨터 비밀번호를 물어봐요. 입력하는 동안 아무것도 안 보이는 게
   정상이니까 그냥 입력하고 **Enter**를 누르세요.

3. **컴퓨터에서 로그아웃했다가 다시 로그인**한 뒤 [칩 버전](#ss-chip)을
   확인하세요. **v1.x**가 맞을 때만 위의 2단계로 돌아가세요.

</details>

다음: [🔋 배터리 넣기](#battery), 문제가 생겼다면
[🩺 문제 해결](#troubleshooting).

<a id="seedsigner"></a>

## 💻 SeedSigner 1(실험판): 컴퓨터 준비하기

이 3.5인치 보드에서는 Keith의 [kdmukai/seedsigner-micropython-builder](https://github.com/kdmukai/seedsigner-micropython-builder)로 만든 실험용 MicroPython 이식판을 써요. 공식 Raspberry Pi 버전과 다른 프로젝트이므로 테스트 데이터만 사용하세요. 칩 제조사의 도구인 `esptool`로 **터미널**에서 플래싱해요. 각 명령의 **복사** 버튼을 눌러 터미널에 붙여 넣고 **Enter**를 누르세요.

<details>
<summary><b>🍎 Mac을 써요</b></summary>

1. **터미널**을 열어요: **Cmd + Space**를 누르고 `Terminal`을 입력한
   다음 **Enter**를 눌러요.

2. 터미널용 Mac 앱 설치 도구인 **Homebrew**를 설치해요. 이미 있다면
   건너뛰세요 (`brew --version`을 실행하면 버전이 나와요).

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   🔒 Mac 비밀번호를 물어봐요. 입력하는 동안 아무것도 안 보이는 게
   정상이니까 그냥 입력하고 **Enter**를 누르세요.

   ⚠️ 설치가 끝나면 명령어 두세 개가 담긴 **Next steps**가 나와요.
   그것도 복사해서 실행하세요. 안 그러면 Mac이 `brew`를 찾지 못해요.

3. esptool을 설치해요:

   ```bash
   brew install esptool
   ```

</details>

<details>
<summary><b>🐧 Linux를 써요</b></summary>

1. **터미널**을 열어요: **Ctrl + Alt + T**를 눌러요.

2. 내 사용자가 보드와 통신하게 해요:

   ```bash
   sudo usermod -aG dialout $USER
   ```

   🔒 컴퓨터 비밀번호를 물어봐요. 입력하는 동안 아무것도 안 보이는 게
   정상이니까 그냥 입력하고 **Enter**를 누르세요.

3. `esptool`과 `unzip`을 설치해요. 한 줄씩 실행하세요:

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

4. **컴퓨터에서 로그아웃했다가 다시 로그인**한 다음, 터미널을 다시
   열어요.

</details>

<details>
<summary><b>🪟 Windows를 써요</b></summary>

1. **PowerShell**을 열어요: **Windows 키**를 누르고 `powershell`을 입력한
   다음 **Enter**를 눌러요.

2. Python이 있는지 확인해요:

   ```powershell
   py --version
   ```

   안 되면 [python.org](https://www.python.org/downloads/)에서
   Python을 설치한 다음, PowerShell을 닫았다가 다시 열어요.

3. esptool을 설치해요:

   ```powershell
   py -m pip install --upgrade esptool
   ```

</details>

✅ esptool이 잘 되는지 확인해요:

🍎 Mac, 🐧 Linux:

```bash
esptool version
```

🪟 Windows:

```powershell
py -m esptool version
```

**5.3 이상**이 나와야 해요. 더 오래된 버전은 새 칩을 플래싱하지 못해요:
🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`,
🪟 `py -m pip install --upgrade esptool`.

다음: [SeedSigner 2: 보드 꽂고 칩 확인하기](#ss-chip).

<a id="ss-chip"></a>

## 💻 SeedSigner 2: 보드 꽂고 칩 확인하기

이 보드에는 두 가지 칩 버전 중 하나가 들어 있어요. 예전 보드는
**v1.x**, 새 보드는 **v3.x**이고, 버전마다 SeedSigner 빌드가 따로
필요해요. 이 페이지에서 내 칩이 어느 쪽인지 알 수 있어요.

1. USB-C 케이블을 보드의 **UART** 포트에 꽂고, 반대쪽을 컴퓨터에
   꽂아요.

2. 내 컴퓨터에 맞는 줄을 실행해요:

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

3. `ESP32-P4 (revision ...)`라고 나온 줄을 찾아요:

   - `revision v1.3`처럼 **v1**이면: **v1.x** 칩이에요.
   - `revision v3.0`, `v3.2`처럼 **v3**이면: **v3.x** 칩이에요.

   적어 두세요: 다음 페이지에서 필요해요.

다음: [SeedSigner 3: 내 칩에 맞는 빌드 내려받기](#ss-download).

<a id="ss-download"></a>

## 💻 SeedSigner 3(실험판): 내 칩에 맞는 빌드 내려받기

[2단계](#ss-chip)에서 확인한 칩에 맞는 실험용 빌드만 쓰세요. **v1.x**는 DIYbitcoin의 터치 수정판, **v3.x**는 kdmukai의 빌더가 만든 GitHub Actions 빌드 파일을 받아요. 칩 버전이 확실하지 않으면 멈추세요.

<details open>
<summary><b>1️⃣ 내 칩은 v1.x예요</b></summary>

클릭해서
[seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip](https://github.com/DIYbitcoin/guides/releases/download/seedsigner-p4-35-touchfix/seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip)을
**다운로드** 폴더에 내려받아요.

밀어서 넘기면 버튼이 눌리는 대신 메뉴가 스크롤되도록 하는 **터치
수정**이 들어 있어요. 이 수정은 아직
[열린 풀 리퀘스트](https://github.com/kdmukai/esp-board-common/pull/21)이고,
SeedSigner에 정식으로 들어가지 않았어요. v1.3 보드에서 시험했어요.

zip 파일의 SHA256:
`d372f345a1895f2e90ed5d86cf473136bd69948ec2384de7c8dd9313eea169e5`

</details>

<details open>
<summary><b>3️⃣ 내 칩은 v3.x예요</b></summary>

Keith의 빌드는 GitHub에서 나와서, 내려받으려면 무료 GitHub 계정이
필요해요.

1. [github.com/login](https://github.com/login)에서 로그인하거나, 먼저
   계정을 만들어요.
2. [kdmukai 실험용 빌드](https://github.com/kdmukai/seedsigner-micropython-builder/actions/workflows/build-firmware.yml?query=branch%3Amain+is%3Asuccess)를
   열어요.
3. 목록 **맨 위**의 빌드를 클릭해요. 그게 가장 최신이에요.
4. **Artifacts**까지 내려가서
   **flashable-dist-waveshare-esp32-p4-35**를 클릭해 **다운로드**
   폴더에 내려받아요.

   ⚠️ 이름이 **35**로 끝나는지 꼭 확인하세요. `43`은 4.3인치 보드용이고,
   Keith의 Releases 페이지에 있는 파일도 4.3인치용이에요. 둘 다 이
   보드에서는 시작되지 않아요.

</details>

다음: [SeedSigner 4: 압축 풀고 플래싱하기](#ss-flash).

<a id="ss-flash"></a>

## 💻 SeedSigner 4: 압축 풀고 플래싱하기

1. 보드는 **UART** 포트에 꽂아 둔 채로 두세요. 내 컴퓨터와 칩에 맞는 줄
   **하나**만 실행해요. 다운로드 폴더로 가서 빌드 압축을 풀고(브라우저가
   이미 풀었다면 그 폴더를 써요) 플래싱해요.

   🍎 Mac, v1.x 칩:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🍎 Mac, v3.x 칩:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/cu.usbmodem* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v1.x 칩:

   ```bash
   cd ~/Downloads && { [ -f seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip ] && unzip -oq seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🐧 Linux, v3.x 칩:

   ```bash
   cd ~/Downloads && { [ -f flashable-dist-waveshare-esp32-p4-35.zip ] && unzip -oq flashable-dist-waveshare-esp32-p4-35.zip -d flashable-dist-waveshare-esp32-p4-35; cd flashable-dist-waveshare-esp32-p4-35; } && esptool --chip esp32p4 -p $(ls /dev/ttyACM* | head -n 1) write-flash @flash_args
   ```

   🪟 Windows, v1.x 칩:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force seedsigner-waveshare-p4-35-pre-rev3-touchfix.zip .; cd seedsigner-waveshare-p4-35-pre-rev3-touchfix; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   🪟 Windows, v3.x 칩:

   ```powershell
   cd ~\Downloads; Expand-Archive -Force flashable-dist-waveshare-esp32-p4-35.zip; cd flashable-dist-waveshare-esp32-p4-35; py -m esptool --chip esp32p4 write-flash "@flash_args"
   ```

   4분쯤 걸리니까 보드를 뽑지 마세요. 처음에 나오는 `Deprecated`
   경고 몇 개는 괜찮아요.

   ✅ 끝나면 보드가 다시 시작되면서 SeedSigner가 켜져요. 🎉

2. 테스트 데이터로 써 보세요: 컴퓨터에서
   [testqrs.com](https://testqrs.com)을 열고 보드 카메라로 QR 코드를
   비춰요. 그 시드 단어는 공개된 것이니까 연습용으로만 쓰세요.

다음: [🔋 배터리 넣기](#battery), 문제가 생겼다면
[🩺 문제 해결](#troubleshooting).

<a id="battery"></a>

## 🔋 배터리 넣기

케이스가 있는 Waveshare 3.5인치 모델에는 호환되는 3.7V 배터리와 작은 드라이버를 사용하세요. 사진에서 배터리 소켓은 오른쪽 아래에 있어요.

1. 보드 전원을 끄고 USB 케이블을 뽑으세요. 뒷면의 나사 덮개 4개를 빼세요.
2. 나사 4개를 풀고 뒷판을 살짝 들어 올리세요. 스피커 선이 아직 연결돼 있어요.
3. 보드 모서리 쪽에서 배터리 소켓을 찾으세요. 스피커 플러그는 그대로 두세요.
4. 동봉된 배터리의 플러그를 소켓에 맞춰 살짝 누르세요. 억지로 끼우지 마세요.
5. 플러그가 끝까지 들어갔는지 확인하세요. 두 선 모두 케이스 가장자리에 끼지 않게 정리하세요.
6. 뒷판을 덮고 나사를 조이세요. PWR 버튼을 눌러 화면이 켜지는지 확인하세요.

![케이스를 열고 배터리를 꽂은 Waveshare 3.5인치 보드](images/battery.jpg)

<a id="troubleshooting"></a>

## 🩺 문제 해결

| 이런 게 보이면 | 이렇게 하세요 |
|---|---|
| 브라우저 창에 고를 보드가 없어요 | **Chrome**이나 **Brave**, **UART** 포트, 데이터 케이블을 쓰세요. 🐧 [Kern](#linux-kern)이나 [KISS Signer](#linux-kiss) 페이지의 Linux 단계를 하세요. |
| `port is busy` 또는 `could not open port` | 웹 플래셔 탭과 보드를 쓰는 다른 터미널을 닫고 다시 해 보세요. |
| 🍎 `no matches found: /dev/cu.usbmodem*` 또는 🐧 `No such file or directory` | 컴퓨터가 보드를 못 찾고 있어요: **UART** 포트와 데이터 전송이 되는 케이블을 쓰세요. |
| 🪟 브라우저 창에 보드가 없거나 esptool이 보드를 못 찾아요 | **장치 관리자**를 열고 **포트(COM & LPT)** 아래를 보세요. 보드를 꽂아도 새 포트가 안 나오면 WCH의 CH343 드라이버(wch-ic.com의 `CH343SER` 패키지)를 설치하세요. |
| 🐧 `Permission denied`, 또는 브라우저가 보드를 열지 못해요 | 로그아웃했다가 다시 로그인하는 것까지 포함해서 Linux 단계를 하세요. |
| `Failed to connect` | 보드를 쓰는 다른 프로그램을 닫고, 보드를 뽑았다가 다시 꽂은 다음 다시 해 보세요. |
| 🍎 `brew: command not found` | Homebrew 설치가 끝날 때 나온 **Next steps** 명령어를 실행하세요. |
| 🐧 `esptool: command not found` | 로그아웃했다가 다시 로그인한 다음, 새 터미널을 여세요. |
| `requires chip revision in range` | 빌드가 칩과 맞지 않아요: [SeedSigner 2](#ss-chip)를 다시 하고 다른 빌드를 내려받으세요. |
| `cd: no such file or directory: …` or `cd: …: No such file or directory` | 빌드가 다운로드 폴더에 없거나 다른 칩용 빌드예요: [SeedSigner 3](#ss-download)을 다시 하세요. |
| 플래싱 후 화면에 아무것도 안 나와요 | 뽑고 3초 기다린 다음 다시 꽂으세요. 빌드가 칩과 맞는지 확인하세요. |
| `esptool`이 칩을 플래싱하지 못해요 | 5.3 이상이어야 해요: 🍎 `brew upgrade esptool`, 🐧 `pipx upgrade esptool`, 🪟 `py -m pip install --upgrade esptool`. |

## 🙏 감사의 말

- [Kern](https://github.com/odudex/Kern), odudex.
- [SeedSigner · 실험용 포트 (ESP32-P4)](https://github.com/kdmukai/seedsigner-micropython-builder), kdmukai.
- [KISS Signer](https://github.com/DIYbitcoin/kiss-signer), DIYbitcoin.
