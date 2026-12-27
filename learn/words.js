/* Key order keeps all translations for a control together. */
window.GuideWords = (() => {
  const langs = ['en', 'es', 'it', 'ko', 'ms', 'tr', 'ja', 'zh'];
  const words = {
    retry:
      'Reload the guide|Recargar la guía|Ricarica la guida|가이드 새로고침|Muat semula panduan|Kılavuzu yeniden yükle|ガイドを再読み込み|重新加载指南',
    buildIntro:
      'Choose a device for 12 illustrated steps and three short videos.|Elige un dispositivo para ver 12 pasos ilustrados y tres vídeos breves.|Scegli un dispositivo per vedere 12 passaggi illustrati e tre brevi video.|기기를 선택하면 그림이 있는 12단계 안내와 짧은 영상 3개를 볼 수 있어요.|Pilih peranti untuk melihat 12 langkah bergambar dan tiga video pendek.|12 görselli adım ve üç kısa video için bir cihaz seç.|端末を選ぶと、画像付きの12の手順と3本の短い動画が表示されます。|选择设备，查看 12 个图解步骤和 3 段短视频。',
    home: 'Home|Inicio|Inizio|홈|Utama|Ana sayfa|ホーム|首页',
    signers: 'Signers|Firmantes|Signer|서명 기기|Penandatangan|İmzalayıcılar|署名端末|签名器',
    nodes: 'Nodes|Nodos|Nodi|노드|Nod|Düğümler|ノード|节点',
    javacards: 'JavaCards|JavaCards|JavaCard|자바카드|JavaCard|JavaCard|JavaCard|Java 卡',
    tools: 'Tools|Herramientas|Strumenti|도구|Alat|Araçlar|ツール|工具',
    contribute: 'Contribute|Colabora|Contribuisci|기여|Sumbang|Katkı|貢献する|参与贡献',
    'off-grid':
      'Off-grid|Sin internet|Senza rete|오프그리드|Luar talian|Çevrimdışı|オフグリッド|离线通信',
    menu: 'Menu|Menú|Menu|메뉴|Menu|Menü|メニュー|菜单',
    sub: 'Build your own Bitcoin hardware, one step at a time.|Construye tu propio hardware de Bitcoin paso a paso.|Costruisci il tuo hardware Bitcoin passo dopo passo.|비트코인 하드웨어를 단계별로 직접 만들어 보세요.|Bina perkakasan Bitcoin sendiri, langkah demi langkah.|Bitcoin donanımını adım adım kendin yap.|自分の手でビットコイン機器を組み立てよう。|一步步动手搭建自己的比特币硬件。',
    'go-signers':
      'Choose a board, assemble it and install your signer.|Elige una placa, móntala e instala el firmware.|Scegli una scheda, montala e installa il firmware.|보드를 고르고 조립한 뒤 펌웨어를 설치하세요.|Pilih papan, pasang dan muatkan perisian tegar.|Kart seç, birleştir ve yazılımı yükle.|基板を選び、組み立てて書き込む。|选择开发板，组装并安装固件。',
    'go-nodes':
      'Compare node software or build an ODROID-M1 node.|Compara el software o monta un nodo ODROID-M1.|Confronta il software o assembla un nodo ODROID-M1.|노드 소프트웨어 비교와 ODROID-M1 조립 방법.|Bandingkan perisian atau bina nod ODROID-M1.|Yazılımları karşılaştır veya ODROID-M1 düğümü kur.|ソフトの比較とODROID-M1の組み立て。|对比节点软件，或搭建 ODROID-M1 节点。',
    'go-javacards':
      'Turn a blank card into a wallet or backup.|Convierte una tarjeta en cartera o copia de seguridad.|Trasforma una carta in un portafoglio o un backup.|빈 카드를 지갑이나 백업으로 사용하세요.|Jadikan kad kosong sebagai dompet atau sandaran.|Boş kartı cüzdan veya yedek olarak kullan.|空のカードをウォレットやバックアップに。|把空白卡制成钱包或备份卡。',
    'go-tools':
      'Check a transaction or inspect your node.|Revisa una transacción o examina tu nodo.|Controlla una transazione o il tuo nodo.|거래를 확인하거나 노드를 점검하세요.|Periksa transaksi atau nod anda.|İşlemini veya düğümünü denetle.|取引やノードの状態を確認。|检查交易或节点状态。',
    'go-contribute':
      'Find a project to test, translate or improve.|Prueba, traduce o mejora un proyecto.|Prova, traduci o migliora un progetto.|테스트, 번역, 개선할 프로젝트를 찾아보세요.|Cari projek untuk diuji, diterjemah atau ditambah baik.|Test, çeviri ve geliştirme için proje bul.|テスト・翻訳・改善に参加。|参与项目测试、翻译或改进。',
    'go-off-grid':
      'Broadcast a signed transaction by radio.|Transmite una transacción firmada por radio.|Trasmetti una transazione firmata via radio.|서명한 거래를 무선으로 전송하세요.|Siarkan transaksi yang ditandatangani melalui radio.|İmzalı işlemi telsizle yayınla.|署名済み取引を無線で送信。|通过无线电广播已签名交易。',
    own: 'I already have a board|Ya tengo una placa|Ho già una scheda|보드가 있어요|Saya sudah ada papan|Kartım var|基板を持っている|我已有开发板',
    choose:
      'I want to build a signer|Quiero montar un firmante|Voglio costruire un signer|서명 기기를 만들고 싶어요|Saya mahu bina penandatangan|İmzalayıcı yapmak istiyorum|署名端末を作りたい|我想制作签名器',
    models:
      'Build guides|Guías de montaje|Guide di montaggio|제작 가이드|Panduan pemasangan|Yapım rehberleri|組み立てガイド|制作指南',
    steps: 'Steps|Pasos|Passi|단계|Langkah|Adımlar|手順|步骤',
    parts:
      'Parts & tools|Piezas y herramientas|Parti e strumenti|부품과 도구|Komponen dan alat|Parçalar ve araçlar|部品と工具|零件和工具',
    help: 'Troubleshooting|Solución de problemas|Risoluzione dei problemi|문제 해결|Penyelesaian masalah|Sorun giderme|うまくいかない場合|故障排查',
    save: 'Remember on this device|Recordar en este dispositivo|Ricorda su questo dispositivo|이 기기에 저장|Ingat pada peranti ini|Bu cihazda hatırla|この端末に保存|在此设备上记住',
    reset:
      'Clear progress|Borrar progreso|Azzera progressi|진행 상황 지우기|Kosongkan kemajuan|İlerlemeyi sil|進捗を消去|清除进度',
    failure:
      'Progress cannot be saved in this browser.|No se puede guardar el progreso en este navegador.|Questo browser non può salvare i progressi.|이 브라우저에 저장할 수 없습니다.|Pelayar ini tidak dapat menyimpan kemajuan.|Bu tarayıcıda ilerleme kaydedilemiyor.|このブラウザでは進捗を保存できません。|无法在此浏览器中保存进度。',
    resume: 'Resume|Continuar|Riprendi|이어보기|Teruskan|Devam|再開|继续',
    loadingClip:
      'Loading clip…|Cargando vídeo…|Caricamento video…|동영상 불러오는 중…|Memuatkan klip…|Video yükleniyor…|動画を読み込んでいます…|正在加载视频…',
    videoError:
      'The clip could not load. Use the illustrated steps or try again.|No se pudo cargar el vídeo. Sigue los pasos ilustrados o vuelve a intentarlo.|Impossibile caricare il video. Segui i passaggi illustrati o riprova.|동영상을 불러올 수 없습니다. 그림 설명을 따라 하거나 다시 시도하세요.|Klip gagal dimuatkan. Ikut langkah bergambar atau cuba lagi.|Video yüklenemedi. Görselli adımları izleyin veya tekrar deneyin.|動画を読み込めませんでした。図解を参照するか、もう一度お試しください。|视频加载失败。请参照图示步骤或重试。',
    watch:
      'Play clip|Ver vídeo|Riproduci video|동영상 재생|Mainkan klip|Klibi oynat|動画を見る|播放视频',
    done: 'Step complete|Paso completado|Passo completato|단계 완료|Langkah selesai|Adım tamamlandı|完了|已完成',
    written:
      'Detailed instructions|Instrucciones detalladas|Istruzioni dettagliate|상세 안내|Arahan terperinci|Ayrıntılı talimatlar|詳しい手順|详细说明',
    test: 'Experimental|Experimental|Sperimentale|실험용|Percubaan|Deneysel|実験版|实验版',
    unofficial: 'Unofficial|No oficial|Non ufficiale|비공식|Tidak rasmi|Resmî değil|非公式|非官方',
    release: 'Released|Publicado|Rilasciato|정식 버전|Dikeluarkan|Yayımlandı|公開版|正式版',
    old: 'Discontinued|Descatalogada|Fuori produzione|단종|Dihentikan|Üretimi durdu|販売終了|已停产',
    close: 'Close|Cerrar|Chiudi|닫기|Tutup|Kapat|閉じる|关闭',
    zoom: 'Enlarge|Ampliar|Ingrandisci|확대|Besarkan|Büyüt|拡大|放大',
    terms: 'Glossary|Glosario|Glossario|용어집|Glosari|Sözlük|用語集|术语表',
    report:
      'Report a problem|Informar de un problema|Segnala un problema|문제 신고|Laporkan masalah|Sorun bildir|問題を報告|报告问题',
    privacy:
      'Public issue. Never include keys, seed words, private data or security vulnerabilities.|Informe público. No incluyas claves, palabras semilla, datos privados ni vulnerabilidades.|Segnalazione pubblica. Ometti chiavi, parole seed, dati privati e vulnerabilità.|공개 이슈입니다. 키, 시드 단어, 개인 정보 또는 취약점을 포함하지 마세요.|Isu awam. Jangan sertakan kunci, perkataan benih, data peribadi atau kelemahan keselamatan.|Herkese açık. Anahtar, kurtarma kelimeleri, özel veri veya güvenlik açığı ekleme.|公開されます。鍵、シード、個人情報、脆弱性を含めないでください。|公开问题。请勿提供密钥、助记词、私人信息或安全漏洞。',
    draft:
      'Review on GitHub|Revisar en GitHub|Rivedi su GitHub|GitHub에서 검토|Semak di GitHub|GitHub’da incele|GitHubで確認|在 GitHub 上检查',
    play: 'Play|Reproducir|Riproduci|재생|Main|Oynat|再生|播放',
    pause: 'Pause|Pausar|Pausa|일시 정지|Jeda|Duraklat|一時停止|暂停',
    again: 'Replay|Repetir|Ripeti|다시 보기|Ulang|Yeniden oynat|もう一度|重播',
    still: 'View steps|Ver pasos|Vedi passi|단계 보기|Lihat langkah|Adımları göster|手順を見る|查看步骤',
    example: 'Illustration|Ilustración|Illustrazione|예시 그림|Ilustrasi|Çizim|図解|示意图',
    guides: 'Guides|Guías|Guide|가이드|Panduan|Rehberler|ガイド|指南',
  };
  return Object.fromEntries(
    langs.map((l, i) => [
      l,
      Object.fromEntries(Object.entries(words).map(([k, v]) => [k, v.split('|')[i]])),
    ]),
  );
})();
