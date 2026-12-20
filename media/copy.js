// One instruction per 7.5-second shot, also available in the matching WebVTT files.
window.BuildGuideCopy = {
  "en": {
    "photo": "Photo",
    "diagram": "Diagram",
    "screen": "Screen capture",
    "watch": "Watch",
    "download": "Download",
    "captions": "Subtitles",
    "steps": "Step by step",
    "credit": "Photo by Hardkernel for ODROID Wiki, via Wikimedia Commons. Close-ups, annotations and video adapted under CC BY-SA 4.0.",
    "battery": {
      "title": "Connect the battery",
      "cues": [
        "Turn off the board and unplug USB. Remove the four screw covers on the back.",
        "Undo the four screws. Lift the back gently. The speaker wire is still attached.",
        "Find the battery socket near the corner of the board. Leave the speaker plug in place.",
        "Line up the supplied battery plug with the socket. Press it in gently. Never force it.",
        "Check that the plug is fully seated. Keep both wires clear of the case edges.",
        "Refit the back and screws. Press PWR and check that the screen turns on."
      ]
    },
    "usb": {
      "title": "Prepare to flash KISS Signer",
      "cues": [
        "Flashing erases the device. Use only an empty board for practice.",
        "Find the two USB-C ports. Look for the one marked UART.",
        "Use a USB-C to USB-C data cable. A charge-only cable won’t work.",
        "Plug the cable into UART and connect the other end to your computer.",
        "In Chrome or Brave, open the KISS Signer installer linked in this guide.",
        "For a v1.x chip, select “Waveshare 3.5in”. Stop if unsure of your chip version.",
        "Read the erase warning. Tick the box only if the keys control no funds.",
        "Stop at “Connect and install”. Check the selected board before continuing in the guide."
      ]
    },
    "nvme": {
      "title": "Install the NVMe SSD",
      "cues": [
        "Disconnect power. Use an M.2 2280 NVMe SSD. M.2 SATA drives won’t work.",
        "Find the M.2 socket and the screw at the opposite end. Remove the screw if fitted.",
        "Hold the drive by its edges. Align the notch with the ridge in the socket.",
        "Slide the drive into the socket at a slight angle. Don’t force it.",
        "Lower the free end onto the mounting post and gently tighten the screw.",
        "Check that the SSD is level and secure before connecting any cables."
      ]
    },
    "cables": {
      "title": "Connect the cables and power on",
      "cues": [
        "Leave the power cable unplugged while you connect the other cables.",
        "Connect the keyboard and mouse to the USB ports.",
        "Connect the monitor to HDMI and select that input on the monitor.",
        "Plug an Ethernet cable into the network port and connect the other end to your router.",
        "Connect the ODROID-M1 power supply to the DC jack last.",
        "Look for Petitboot on the monitor. If the screen stays blank, check power and the HDMI input."
      ]
    },
    "flashdrive": {
      "title": "Create the MiniBolt USB installer",
      "cues": [
        "On your everyday computer, download the Ubuntu Server 22.04.5 LTS amd64 ISO.",
        "Follow Ubuntu’s instructions to verify the ISO before writing it.",
        "In balenaEtcher, click “Flash from file” and select that ISO.",
        "Insert a spare USB drive of at least 4 GB. Everything on it will be erased.",
        "Click “Select target”. Check the USB drive’s name and size. Never pick your backup disk.",
        "Click “Flash!” and wait for validation to finish before ejecting the USB drive."
      ]
    },
    "boot": {
      "title": "Boot the mini PC from USB",
      "cues": [
        "With the mini PC off, connect Ethernet, the monitor and the keyboard.",
        "Plug the installer USB into the mini PC. Leave other removable drives disconnected.",
        "Power on and tap the boot menu key. Check your model’s key, often F12 or Esc.",
        "In the one-time boot menu, pick the USB drive by name. Menus vary by model.",
        "Select “Try or Install Ubuntu Server” and press Enter.",
        "Choose your language. Follow the guide to check the installation disk before erasing anything."
      ]
    },
    "kern": {
      "title": "Select the Waveshare board in Kern",
      "cues": [
        "Use only an empty, unlocked Waveshare 3.5″ board and practice data.",
        "Plug a USB-C data cable into UART, then into your computer.",
        "Open the Kern web flasher. “Latest CI Build” is experimental.",
        "Open “Board”. A different model may be selected by default.",
        "Choose “Waveshare ESP32-P4 3.5″ (320×480 SPI)”.",
        "Stop before clicking “Connect”. If Secure Boot is enabled, don’t use a CI build."
      ]
    },
    "port": {
      "title": "Choose the experimental SeedSigner build",
      "cues": [
        "This SeedSigner port is experimental. Use only public test data.",
        "Check the ESP32-P4 chip revision as shown in the guide. Don’t guess.",
        "For v1.x, use DIYbitcoin’s 3.5″ pre-rev3 build with the touch fix.",
        "For v3.x, find a successful run on main in kdmukai’s builder repository.",
        "Choose the artifact ending in “-35”. The “-43” build is for a different screen.",
        "Verify the source and chip revision before flashing. Raspberry Pi images won’t work here."
      ]
    }
  },
  "es": {
    "photo": "Foto",
    "diagram": "Diagrama",
    "screen": "Captura de pantalla",
    "watch": "Ver",
    "download": "Descargar",
    "captions": "Subtítulos",
    "steps": "Paso a paso",
    "credit": "Foto de Hardkernel para ODROID Wiki, vía Wikimedia Commons. Detalles ampliados, anotaciones y vídeo adaptados bajo la licencia CC BY-SA 4.0.",
    "battery": {
      "title": "Conecta la batería",
      "cues": [
        "Apaga la placa y desconecta el USB. Quita las cuatro tapas de los tornillos traseros.",
        "Quita los cuatro tornillos. Levanta la tapa con cuidado. El cable del altavoz sigue conectado.",
        "Busca la toma de la batería cerca de la esquina de la placa. Deja el altavoz conectado.",
        "Alinea el conector de la batería incluida con la toma. Presiona con suavidad, sin forzarlo.",
        "Comprueba que el conector esté bien encajado. Aleja los dos cables del borde de la carcasa.",
        "Vuelve a poner la tapa y los tornillos. Pulsa PWR y comprueba que se encienda la pantalla."
      ]
    },
    "usb": {
      "title": "Prepara el flasheo de KISS Signer",
      "cues": [
        "El flasheo borra el contenido del dispositivo. Usa solo una placa vacía de prueba.",
        "Localiza los dos puertos USB-C. Busca el que lleva la marca UART.",
        "Usa un cable de datos USB-C a USB-C. Un cable solo de carga no sirve.",
        "Enchufa el cable al puerto UART y conecta el otro extremo al ordenador.",
        "En Chrome o Brave, abre el instalador de KISS Signer desde el enlace de esta guía.",
        "Para un chip v1.x, elige «Waveshare 3.5in». Si no sabes la versión del chip, detente.",
        "Lee el aviso de borrado. Marca la casilla solo si las claves no controlan ningún fondo.",
        "Detente en «Connect and install». Verifica la placa seleccionada antes de seguir con la guía."
      ]
    },
    "nvme": {
      "title": "Instala el SSD NVMe",
      "cues": [
        "Desconecta la alimentación. Usa un SSD NVMe M.2 2280. Los discos M.2 SATA no sirven.",
        "Busca la ranura M.2 y el tornillo del extremo opuesto. Si está puesto, retíralo.",
        "Sujeta el SSD por los bordes. Alinea la muesca con el saliente de la ranura.",
        "Introduce el SSD en la ranura con una ligera inclinación. No lo fuerces.",
        "Baja el extremo libre hasta apoyarlo en el soporte y aprieta el tornillo con suavidad.",
        "Antes de conectar los cables, comprueba que el SSD esté horizontal y bien sujeto."
      ]
    },
    "cables": {
      "title": "Conecta los cables y enciende la placa",
      "cues": [
        "Deja el cable de alimentación desenchufado mientras conectas los demás cables.",
        "Conecta el teclado y el ratón a los puertos USB.",
        "Conecta el monitor al puerto HDMI y selecciona esa entrada en el monitor.",
        "Conecta un extremo del cable Ethernet al puerto de red y el otro al router.",
        "Por último, conecta la fuente de alimentación del ODROID-M1 a la toma de corriente DC.",
        "Debería aparecer Petitboot. Si la pantalla sigue en negro, revisa la alimentación y la entrada HDMI."
      ]
    },
    "flashdrive": {
      "title": "Crea el USB de instalación de MiniBolt",
      "cues": [
        "En tu ordenador habitual, descarga la ISO de Ubuntu Server 22.04.5 LTS para amd64.",
        "Antes de grabar la ISO, verifícala siguiendo las instrucciones de Ubuntu.",
        "En balenaEtcher, haz clic en “Flash from file” y elige esa ISO.",
        "Conecta una memoria USB de al menos 4 GB que puedas borrar. Se borrará todo su contenido.",
        "Pulsa “Select target”. Comprueba el nombre y tamaño del USB. Nunca elijas el disco de copias de seguridad.",
        "Pulsa “Flash!” y espera a que termine la validación antes de expulsar el USB."
      ]
    },
    "boot": {
      "title": "Arranca el mini PC desde el USB",
      "cues": [
        "Con el mini PC apagado, conecta el cable Ethernet, el monitor y el teclado.",
        "Conecta el USB de instalación al mini PC. Deja las demás unidades extraíbles desconectadas.",
        "Enciende el equipo y pulsa la tecla del menú de arranque. Consulta la de tu modelo, suele ser F12 o Esc.",
        "En el menú de arranque temporal, elige el USB por su nombre. El menú varía según el modelo.",
        "Elige “Try or Install Ubuntu Server” y pulsa Enter.",
        "Elige tu idioma. Antes de borrar nada, sigue la guía para comprobar el disco de instalación."
      ]
    },
    "kern": {
      "title": "Elige la placa Waveshare en Kern",
      "cues": [
        "Usa solo una Waveshare de 3.5″ vacía y desbloqueada y datos de prueba.",
        "Conecta un cable USB-C de datos al puerto UART y luego al ordenador.",
        "Abre el instalador web de Kern. “Latest CI Build” es una versión experimental.",
        "Abre “Board”. Puede que esté seleccionado otro modelo.",
        "Elige “Waveshare ESP32-P4 3.5″ (320×480 SPI)”.",
        "Detente antes de pulsar “Connect”. Si Secure Boot está activo, no uses una versión de CI."
      ]
    },
    "port": {
      "title": "Elige la versión experimental de SeedSigner",
      "cues": [
        "Esta adaptación de SeedSigner es experimental. Usa solo datos de prueba públicos.",
        "Comprueba la revisión del chip ESP32-P4 como indica la guía. No la adivines.",
        "Para v1.x, usa la versión pre-rev3 de 3.5″ de DIYbitcoin con la corrección táctil.",
        "Para v3.x, busca una ejecución correcta en la rama main del repositorio de compilación de kdmukai.",
        "Elige el archivo que termina en “-35”. La versión “-43” es para otra pantalla.",
        "Verifica el origen y la revisión del chip antes de grabar. Las imágenes de Raspberry Pi no sirven aquí."
      ]
    }
  },
  "it": {
    "photo": "Foto",
    "diagram": "Schema",
    "screen": "Schermata",
    "watch": "Guarda",
    "download": "Scarica",
    "captions": "Sottotitoli",
    "steps": "Passo per passo",
    "credit": "Foto di Hardkernel per ODROID Wiki, tramite Wikimedia Commons. Ingrandimenti, annotazioni e video adattati con licenza CC BY-SA 4.0.",
    "battery": {
      "title": "Collega la batteria",
      "cues": [
        "Spegni la scheda e scollega il cavo USB. Togli i quattro coprivite sul retro.",
        "Svita le quattro viti. Solleva il coperchio con cura. Il cavo dell’altoparlante è ancora collegato.",
        "Trova la presa della batteria vicino all’angolo della scheda. Lascia collegato l’altoparlante.",
        "Allinea il connettore della batteria in dotazione alla presa. Premi delicatamente, senza forzare.",
        "Controlla che il connettore sia inserito a fondo. Tieni i due cavi lontani dai bordi del guscio.",
        "Rimonta il coperchio e le viti. Premi PWR e verifica che lo schermo si accenda."
      ]
    },
    "usb": {
      "title": "Preparati a installare KISS Signer",
      "cues": [
        "L’installazione cancella tutti i dati. Usa solo una scheda vuota per le prove.",
        "Individua le due porte USB-C. Cerca quella con la scritta UART.",
        "Usa un cavo dati da USB-C a USB-C. Un cavo solo per la ricarica non funziona.",
        "Inserisci il cavo nella porta UART e collega l’altra estremità al computer.",
        "In Chrome o Brave, apri il programma di installazione di KISS Signer dal link in questa guida.",
        "Per un chip v1.x, scegli “Waveshare 3.5in”. Se non sai che versione ha il chip, fermati.",
        "Leggi l’avviso di cancellazione. Spunta la casella solo se le chiavi non controllano fondi.",
        "Fermati a “Connect and install”. Verifica la scheda selezionata prima di proseguire nella guida."
      ]
    },
    "nvme": {
      "title": "Installa l’SSD NVMe",
      "cues": [
        "Scollega l’alimentazione. Usa un SSD NVMe M.2 2280. Le unità M.2 SATA non sono compatibili.",
        "Individua lo slot M.2 e la vite all’estremità opposta. Se la vite è già montata, rimuovila.",
        "Tieni l’SSD per i bordi. Allinea la tacca con la sporgenza nello slot.",
        "Inserisci l’SSD nello slot tenendolo leggermente inclinato. Non forzarlo.",
        "Abbassa l’estremità libera sul distanziale e stringi delicatamente la vite.",
        "Prima di collegare i cavi, controlla che l’SSD sia in piano e ben fissato."
      ]
    },
    "cables": {
      "title": "Collega i cavi e accendi la scheda",
      "cues": [
        "Lascia scollegato il cavo di alimentazione mentre colleghi gli altri cavi.",
        "Collega la tastiera e il mouse alle porte USB.",
        "Collega il monitor alla porta HDMI e seleziona quell’ingresso sul monitor.",
        "Collega un’estremità del cavo Ethernet alla porta di rete e l’altra al router.",
        "Per ultimo, collega l’alimentatore dell’ODROID-M1 alla presa DC.",
        "Sul monitor dovrebbe apparire Petitboot. Se resta nero, controlla l’alimentazione e l’ingresso HDMI."
      ]
    },
    "flashdrive": {
      "title": "Crea la chiavetta USB di installazione di MiniBolt",
      "cues": [
        "Sul computer che usi di solito, scarica la ISO di Ubuntu Server 22.04.5 LTS per amd64.",
        "Prima di scrivere la ISO, verificala seguendo le istruzioni di Ubuntu.",
        "In balenaEtcher, fai clic su “Flash from file” e seleziona quella ISO.",
        "Inserisci una chiavetta USB da almeno 4 GB che puoi svuotare. Tutti i dati verranno cancellati.",
        "Fai clic su “Select target”. Controlla nome e capacità della chiavetta. Non scegliere mai il disco di backup.",
        "Fai clic su “Flash!” e attendi la fine della verifica prima di espellere la chiavetta."
      ]
    },
    "boot": {
      "title": "Avvia il mini PC dalla chiavetta USB",
      "cues": [
        "A mini PC spento, collega il cavo Ethernet, il monitor e la tastiera.",
        "Inserisci la chiavetta di installazione nel mini PC. Lascia scollegate le altre unità rimovibili.",
        "Accendi il PC e premi il tasto del menu di avvio. Controlla quello del tuo modello, spesso F12 o Esc.",
        "Nel menu di avvio temporaneo, scegli la chiavetta per nome. Il menu varia in base al modello.",
        "Seleziona “Try or Install Ubuntu Server” e premi Enter.",
        "Scegli la lingua. Prima di cancellare dati, segui la guida per verificare il disco di destinazione."
      ]
    },
    "kern": {
      "title": "Seleziona la scheda Waveshare in Kern",
      "cues": [
        "Usa solo una Waveshare da 3.5″ vuota e sbloccata e dati di prova.",
        "Collega un cavo dati USB-C alla porta UART e poi al computer.",
        "Apri lo strumento web di Kern per il flash. “Latest CI Build” è una versione sperimentale.",
        "Apri “Board”. Potrebbe essere preselezionato un altro modello.",
        "Scegli “Waveshare ESP32-P4 3.5″ (320×480 SPI)”.",
        "Fermati prima di fare clic su “Connect”. Se Secure Boot è attivo, non usare una build CI."
      ]
    },
    "port": {
      "title": "Scegli la build sperimentale di SeedSigner",
      "cues": [
        "Questo port di SeedSigner è sperimentale. Usa solo dati di prova pubblici.",
        "Controlla la revisione del chip ESP32-P4 come indicato nella guida. Non tirare a indovinare.",
        "Per v1.x usa la build pre-rev3 da 3.5″ di DIYbitcoin con la correzione per il touch.",
        "Per v3.x cerca un’esecuzione riuscita sul ramo main nel repository di build di kdmukai.",
        "Scegli il file che termina in “-35”. La build “-43” è per un altro schermo.",
        "Verifica la fonte e la revisione del chip prima del flash. Le immagini per Raspberry Pi non funzionano qui."
      ]
    }
  },
  "tr": {
    "photo": "Fotoğraf",
    "diagram": "Şema",
    "screen": "Ekran görüntüsü",
    "watch": "İzle",
    "download": "İndir",
    "captions": "Altyazılar",
    "steps": "Adım adım",
    "credit": "Fotoğrafı ODROID Wiki için Hardkernel çekti. Kaynak Wikimedia Commons. Yakın planlar, açıklamalar ve video CC BY-SA 4.0 lisansıyla uyarlandı.",
    "battery": {
      "title": "Pili bağla",
      "cues": [
        "Kartı kapat ve USB kablosunu çıkar. Arkadaki dört vidanın kapaklarını sök.",
        "Dört vidayı sök. Arka kapağı yavaşça kaldır. Hoparlör kablosu hâlâ bağlı.",
        "Kartın köşesine yakın pil soketini bul. Hoparlör fişini yerinden çıkarma.",
        "Kutudan çıkan pilin fişini soketle hizala. Hafifçe bastırarak tak. Asla zorlama.",
        "Fişin tam oturduğundan emin ol. İki kabloyu da kasanın kenarlarından uzak tut.",
        "Kapağı ve vidaları geri tak. PWR düğmesine bas ve ekranın açıldığını kontrol et."
      ]
    },
    "usb": {
      "title": "KISS Signer kurulumuna hazırlan",
      "cues": [
        "Yazılım yüklenince cihazdaki tüm veriler silinir. Yalnızca boş bir deneme kartı kullan.",
        "İki USB-C bağlantı noktasını bul. UART yazanı kullanacaksın.",
        "İki ucu da USB-C olan bir veri kablosu kullan. Yalnızca şarj kablosu işe yaramaz.",
        "Kablonun bir ucunu UART bağlantı noktasına, diğer ucunu bilgisayarına tak.",
        "Bu kılavuzdaki KISS Signer kurulum bağlantısını Chrome veya Brave ile aç.",
        "Çip v1.x ise “Waveshare 3.5in” seçeneğini seç. Çip sürümünden emin değilsen dur.",
        "Silme uyarısını oku. Kutuyu yalnızca anahtarlara bağlı bir bakiye yoksa işaretle.",
        "“Connect and install” adımında dur. Kılavuza devam etmeden önce seçtiğin kartı kontrol et."
      ]
    },
    "nvme": {
      "title": "NVMe SSD’yi tak",
      "cues": [
        "Güç bağlantısını kes. M.2 2280 NVMe SSD kullan. M.2 SATA sürücüler çalışmaz.",
        "M.2 yuvasını ve karşı uçtaki vidayı bul. Vida takılıysa çıkar.",
        "SSD’yi kenarlarından tut. Çentiği yuvadaki çıkıntıyla hizala.",
        "SSD’yi hafif eğik tutarak yuvaya kaydır. Zorlama.",
        "Boştaki ucu montaj desteğinin üzerine indir ve vidayı hafifçe sık.",
        "Kabloları bağlamadan önce SSD’nin düz durduğundan ve sabitlendiğinden emin ol."
      ]
    },
    "cables": {
      "title": "Kabloları bağla ve kartı aç",
      "cues": [
        "Diğer kabloları bağlarken güç kablosunu takma.",
        "Klavye ve fareyi USB bağlantı noktalarına tak.",
        "Monitörü HDMI bağlantı noktasına bağla ve monitörden o HDMI girişini seç.",
        "Ethernet kablosunun bir ucunu ağ bağlantı noktasına, diğer ucunu yönlendiricine tak.",
        "En son ODROID-M1’in güç adaptörünü DC girişine tak.",
        "Monitörde Petitboot görünmeli. Ekran boş kalırsa gücü ve HDMI girişini kontrol et."
      ]
    },
    "flashdrive": {
      "title": "MiniBolt kurulum USB’sini hazırlayın",
      "cues": [
        "Günlük kullandığınız bilgisayara Ubuntu Server 22.04.5 LTS amd64 ISO dosyasını indirin.",
        "ISO dosyasını USB’ye yazmadan önce Ubuntu’nun talimatlarına göre doğrulayın.",
        "balenaEtcher’da “Flash from file”a tıklayıp indirdiğiniz ISO dosyasını seçin.",
        "En az 4 GB’lık yedek bir USB bellek takın. İçindeki her şey silinecek.",
        "“Select target”a tıklayın. USB belleğin adını ve boyutunu kontrol edin. Yedekleme diskinizi asla seçmeyin.",
        "“Flash!”a tıklayın ve USB belleği çıkarmadan önce doğrulamanın bitmesini bekleyin."
      ]
    },
    "boot": {
      "title": "Mini PC’yi USB’den başlatın",
      "cues": [
        "Mini PC kapalıyken Ethernet kablosunu, monitörü ve klavyeyi bağlayın.",
        "Kurulum USB’sini mini PC’ye takın. Diğer çıkarılabilir sürücüleri bağlamayın.",
        "PC’yi açıp önyükleme menüsü tuşuna basın. Modelinizin tuşunu kontrol edin, genelde F12 veya Esc’dir.",
        "Tek seferlik önyükleme menüsünde USB belleği adıyla seçin. Menü modele göre değişir.",
        "“Try or Install Ubuntu Server” seçeneğini seçip Enter’a basın.",
        "Dilinizi seçin. Bir şey silmeden önce kılavuzdan kurulum yapılacak diski kontrol edin."
      ]
    },
    "kern": {
      "title": "Kern’de Waveshare kartını seçin",
      "cues": [
        "Yalnızca boş, kilitsiz bir Waveshare 3.5″ kartı ve deneme verileri kullanın.",
        "USB-C veri kablosunu önce UART bağlantı noktasına, sonra bilgisayarınıza takın.",
        "Kern’in web kurulum aracını açın. “Latest CI Build” deneysel bir sürümdür.",
        "“Board” menüsünü açın. Varsayılan olarak başka bir model seçilmiş olabilir.",
        "“Waveshare ESP32-P4 3.5″ (320×480 SPI)” seçeneğini seçin.",
        "“Connect”e tıklamadan durun. Secure Boot açıksa CI derlemesi kullanmayın."
      ]
    },
    "port": {
      "title": "Deneysel SeedSigner derlemesini seçin",
      "cues": [
        "SeedSigner’ın bu uyarlaması deneyseldir. Yalnızca herkese açık test verileri kullanın.",
        "ESP32-P4 çip revizyonunu kılavuzda gösterildiği gibi kontrol edin. Tahmin etmeyin.",
        "v1.x için DIYbitcoin’in dokunmatik ekran düzeltmeli 3.5″ pre-rev3 derlemesini kullanın.",
        "v3.x için kdmukai’nin derleme deposunda main dalında başarıyla tamamlanan iş akışını bulun.",
        "Adı “-35” ile biten çıktıyı seçin. “-43” derlemesi başka bir ekran içindir.",
        "Yazmadan önce kaynağı ve çip revizyonunu doğrulayın. Raspberry Pi imajları burada çalışmaz."
      ]
    }
  },
  "ko": {
    "photo": "사진",
    "diagram": "그림",
    "screen": "화면 캡처",
    "watch": "동영상 보기",
    "download": "다운로드",
    "captions": "자막",
    "steps": "단계별 안내",
    "credit": "사진은 Hardkernel이 ODROID Wiki용으로 촬영했으며 Wikimedia Commons에서 가져왔습니다. 확대 사진, 주석이 달린 이미지와 동영상은 CC BY-SA 4.0에 따라 제작했습니다.",
    "battery": {
      "title": "배터리 연결하기",
      "cues": [
        "보드 전원을 끄고 USB 케이블을 뽑으세요. 뒷면의 나사 덮개 4개를 빼세요.",
        "나사 4개를 풀고 뒷판을 살짝 들어 올리세요. 스피커 선이 아직 연결돼 있어요.",
        "보드 모서리 쪽에서 배터리 소켓을 찾으세요. 스피커 플러그는 그대로 두세요.",
        "동봉된 배터리의 플러그를 소켓에 맞춰 살짝 누르세요. 억지로 끼우지 마세요.",
        "플러그가 끝까지 들어갔는지 확인하세요. 두 선 모두 케이스 가장자리에 끼지 않게 정리하세요.",
        "뒷판을 덮고 나사를 조이세요. PWR 버튼을 눌러 화면이 켜지는지 확인하세요."
      ]
    },
    "usb": {
      "title": "KISS Signer 설치 준비하기",
      "cues": [
        "펌웨어를 설치하면 기기 내용이 모두 지워집니다. 비어 있는 연습용 보드만 쓰세요.",
        "USB-C 포트 두 개 중 UART라고 표시된 포트를 찾으세요.",
        "양쪽이 모두 USB-C인 데이터 케이블을 쓰세요. 충전 전용 케이블은 작동하지 않아요.",
        "케이블 한쪽을 UART 포트에 꽂고 반대쪽은 컴퓨터에 연결하세요.",
        "Chrome이나 Brave에서 이 가이드의 링크로 KISS Signer 설치 페이지를 여세요.",
        "칩이 v1.x이면 “Waveshare 3.5in”을 선택하세요. 칩 버전이 확실하지 않으면 멈추세요.",
        "삭제 경고를 읽으세요. 이 키로 관리하는 자금이 전혀 없을 때만 체크하세요.",
        "“Connect and install”을 누르기 전에 멈추세요. 선택한 보드를 확인한 뒤 가이드의 다음 단계로 가세요."
      ]
    },
    "nvme": {
      "title": "NVMe SSD 장착하기",
      "cues": [
        "전원을 분리하세요. 2280 규격의 M.2 NVMe SSD를 쓰세요. M.2 SATA는 지원되지 않아요.",
        "M.2 소켓과 반대편의 나사 자리를 찾으세요. 나사가 있으면 풀어 두세요.",
        "SSD 가장자리를 잡고 단자의 홈을 소켓의 돌기에 맞추세요.",
        "SSD를 살짝 기울여 소켓에 밀어 넣으세요. 억지로 끼우지 마세요.",
        "반대쪽 끝을 받침대 위로 내리고 나사를 살살 조이세요.",
        "케이블을 연결하기 전에 SSD가 보드와 평행하고 단단히 고정됐는지 확인하세요."
      ]
    },
    "cables": {
      "title": "케이블 연결하고 전원 켜기",
      "cues": [
        "다른 케이블을 모두 연결할 때까지 전원 케이블은 뽑아 두세요.",
        "키보드와 마우스를 USB 포트에 연결하세요.",
        "모니터를 HDMI 포트에 연결하고 모니터에서 해당 HDMI 입력을 선택하세요.",
        "이더넷 케이블 한쪽을 네트워크 포트에 꽂고 반대쪽은 공유기에 연결하세요.",
        "마지막으로 ODROID-M1 전원 어댑터를 DC 전원 잭에 연결하세요.",
        "모니터에 Petitboot가 뜨는지 확인하세요. 화면이 나오지 않으면 전원과 HDMI 입력을 확인하세요."
      ]
    },
    "flashdrive": {
      "title": "MiniBolt 설치용 USB 만들기",
      "cues": [
        "평소 쓰는 컴퓨터에서 Ubuntu Server 22.04.5 LTS amd64 ISO를 다운로드하세요.",
        "USB에 쓰기 전에 Ubuntu 안내에 따라 ISO를 검증하세요.",
        "balenaEtcher에서 “Flash from file”을 클릭하고 받은 ISO를 선택하세요.",
        "여분의 4 GB 이상 USB 드라이브를 연결하세요. 안의 데이터는 모두 지워집니다.",
        "“Select target”을 클릭하고 USB의 이름과 용량을 확인하세요. 백업 디스크는 절대 선택하지 마세요.",
        "“Flash!”를 클릭하고 검증이 끝난 뒤 USB를 안전하게 꺼내세요."
      ]
    },
    "boot": {
      "title": "USB로 미니 PC 부팅하기",
      "cues": [
        "미니 PC를 끈 상태에서 이더넷 케이블, 모니터, 키보드를 연결하세요.",
        "설치용 USB를 미니 PC에 꽂으세요. 다른 이동식 드라이브는 연결하지 마세요.",
        "전원을 켜고 부팅 메뉴 키를 누르세요. 보통 F12 또는 Esc이지만 모델별로 확인하세요.",
        "일회성 부팅 메뉴에서 이름을 보고 USB를 선택하세요. 메뉴는 모델에 따라 다릅니다.",
        "“Try or Install Ubuntu Server”를 선택하고 Enter를 누르세요.",
        "언어를 선택하세요. 데이터를 지우기 전에 가이드에 따라 설치 대상 디스크를 확인하세요."
      ]
    },
    "kern": {
      "title": "Kern에서 Waveshare 보드 선택하기",
      "cues": [
        "비어 있고 잠금이 해제된 Waveshare 3.5″ 보드와 연습용 데이터만 사용하세요.",
        "USB-C 데이터 케이블을 UART 포트에 꽂은 다음 컴퓨터에 연결하세요.",
        "Kern 웹 플래셔를 여세요. “Latest CI Build”는 실험용입니다.",
        "“Board”를 여세요. 다른 모델이 기본값으로 선택되어 있을 수 있습니다.",
        "“Waveshare ESP32-P4 3.5″ (320×480 SPI)”를 선택하세요.",
        "“Connect”를 누르기 전에 멈추세요. Secure Boot가 켜져 있으면 CI 빌드를 쓰지 마세요."
      ]
    },
    "port": {
      "title": "SeedSigner 실험용 빌드 선택하기",
      "cues": [
        "이 SeedSigner 이식 버전은 실험용입니다. 공개된 테스트 데이터만 사용하세요.",
        "가이드에 따라 ESP32-P4 칩 리비전을 확인하세요. 추측하지 마세요.",
        "v1.x라면 터치 오류를 수정한 DIYbitcoin의 3.5″용 pre-rev3 빌드를 사용하세요.",
        "v3.x라면 kdmukai의 빌더 저장소에서 main 브랜치의 성공한 워크플로 실행을 찾으세요.",
        "이름이 “-35”로 끝나는 아티팩트를 선택하세요. “-43”은 다른 화면용입니다.",
        "플래싱 전에 빌드 출처와 칩 리비전을 확인하세요. Raspberry Pi 이미지는 여기서 작동하지 않습니다."
      ]
    }
  },
  "ms": {
    "photo": "Foto",
    "diagram": "Rajah",
    "screen": "Tangkapan skrin",
    "watch": "Tonton",
    "download": "Muat turun",
    "captions": "Sari kata",
    "steps": "Langkah demi langkah",
    "credit": "Foto oleh Hardkernel untuk ODROID Wiki, melalui Wikimedia Commons. Paparan dekat, imej beranotasi dan video diadaptasi di bawah lesen CC BY-SA 4.0.",
    "battery": {
      "title": "Sambungkan bateri",
      "cues": [
        "Matikan papan dan cabut kabel USB. Tanggalkan empat penutup skru di belakang.",
        "Buka empat skru. Angkat penutup belakang perlahan-lahan. Wayar pembesar suara masih bersambung.",
        "Cari soket bateri di sudut papan. Biarkan palam pembesar suara terpasang.",
        "Jajarkan palam bateri yang dibekalkan dengan soket. Tekan perlahan-lahan. Jangan paksa.",
        "Pastikan palam masuk sepenuhnya. Jauhkan kedua-dua wayar daripada tepi sarung supaya tidak tersepit.",
        "Pasang semula penutup belakang dan skru. Tekan PWR dan pastikan skrin menyala."
      ]
    },
    "usb": {
      "title": "Persediaan untuk memasang perisian tegar KISS Signer",
      "cues": [
        "Pemasangan ini memadamkan semua data pada peranti. Gunakan papan latihan yang kosong sahaja.",
        "Cari dua port USB-C. Kenal pasti port bertanda UART.",
        "Gunakan kabel data USB-C ke USB-C. Kabel untuk pengecasan sahaja tidak akan berfungsi.",
        "Sambungkan satu hujung kabel ke UART dan hujung yang satu lagi ke komputer.",
        "Dalam Chrome atau Brave, buka pautan pemasang KISS Signer dalam panduan ini.",
        "Untuk cip v1.x, pilih “Waveshare 3.5in”. Berhenti jika anda tidak pasti versi cip.",
        "Baca amaran pemadaman. Tandakan kotak hanya jika kunci ini tidak mengawal sebarang dana.",
        "Berhenti sebelum menekan “Connect and install”. Semak pilihan papan sebelum meneruskan panduan."
      ]
    },
    "nvme": {
      "title": "Pasang SSD NVMe",
      "cues": [
        "Cabut kabel kuasa. Gunakan SSD M.2 NVMe saiz 2280. Pemacu M.2 SATA tidak disokong.",
        "Cari soket M.2 dan tempat skru di hujung bertentangan. Tanggalkan skru jika ada.",
        "Pegang tepi SSD. Jajarkan takuk pada penyambung dengan kepingan pemadan dalam soket.",
        "Condongkan sedikit SSD dan luncurkannya ke dalam soket. Jangan paksa.",
        "Turunkan hujung yang satu lagi ke atas tiang sokongan dan ketatkan skru perlahan-lahan.",
        "Pastikan SSD selari dengan papan dan terpasang kukuh sebelum menyambungkan kabel."
      ]
    },
    "cables": {
      "title": "Sambungkan kabel dan hidupkan kuasa",
      "cues": [
        "Biarkan kabel kuasa tercabut semasa menyambungkan kabel lain.",
        "Sambungkan papan kekunci dan tetikus ke port USB.",
        "Sambungkan monitor ke port HDMI. Pilih input HDMI yang sepadan pada monitor.",
        "Sambungkan satu hujung kabel Ethernet ke port rangkaian dan hujung yang satu lagi ke penghala.",
        "Akhir sekali, sambungkan penyesuai kuasa ODROID-M1 ke bicu DC.",
        "Pastikan Petitboot muncul pada monitor. Jika skrin kekal kosong, semak bekalan kuasa dan input HDMI."
      ]
    },
    "flashdrive": {
      "title": "Cipta USB pemasangan MiniBolt",
      "cues": [
        "Pada komputer yang biasa anda gunakan, muat turun ISO Ubuntu Server 22.04.5 LTS amd64.",
        "Ikut arahan Ubuntu untuk mengesahkan ISO sebelum menulisnya ke USB.",
        "Dalam balenaEtcher, klik “Flash from file” dan pilih ISO tadi.",
        "Masukkan pemacu USB tambahan sekurang-kurangnya 4 GB. Semua isinya akan dipadam.",
        "Klik “Select target”. Semak nama dan saiz pemacu USB. Jangan sekali-kali pilih cakera sandaran.",
        "Klik “Flash!” dan tunggu pengesahan selesai sebelum mengeluarkan pemacu USB."
      ]
    },
    "boot": {
      "title": "But PC mini daripada USB",
      "cues": [
        "Semasa PC mini dimatikan, sambungkan kabel Ethernet, monitor dan papan kekunci.",
        "Pasang USB pemasangan pada PC mini. Biarkan pemacu boleh tanggal lain tidak bersambung.",
        "Hidupkan PC dan tekan kekunci menu but. Semak kekunci untuk model anda, biasanya F12 atau Esc.",
        "Dalam menu but sekali sahaja, pilih USB mengikut nama. Menu berbeza mengikut model.",
        "Pilih “Try or Install Ubuntu Server” dan tekan Enter.",
        "Pilih bahasa anda. Ikut panduan untuk menyemak cakera sasaran sebelum memadam apa-apa."
      ]
    },
    "kern": {
      "title": "Pilih papan Waveshare dalam Kern",
      "cues": [
        "Gunakan hanya papan Waveshare 3.5″ yang kosong dan tidak dikunci serta data latihan.",
        "Sambungkan kabel data USB-C ke port UART, kemudian ke komputer anda.",
        "Buka pemasang web Kern. “Latest CI Build” ialah binaan percubaan.",
        "Buka “Board”. Model lain mungkin sudah dipilih secara lalai.",
        "Pilih “Waveshare ESP32-P4 3.5″ (320×480 SPI)”.",
        "Berhenti sebelum klik “Connect”. Jika Secure Boot aktif, jangan gunakan binaan CI."
      ]
    },
    "port": {
      "title": "Pilih binaan percubaan SeedSigner",
      "cues": [
        "Versi SeedSigner ini masih di peringkat percubaan. Gunakan data ujian awam sahaja.",
        "Periksa versi cip ESP32-P4 mengikut panduan. Jangan teka.",
        "Untuk v1.x, gunakan binaan pre-rev3 3.5″ DIYbitcoin dengan pembaikan skrin sentuh.",
        "Untuk v3.x, cari aliran kerja yang berjaya pada cabang main dalam repositori pembina kdmukai.",
        "Pilih artifak yang namanya berakhir dengan “-35”. Binaan “-43” untuk skrin lain.",
        "Sahkan sumber binaan dan versi cip sebelum menulis perisian tegar. Imej Raspberry Pi tidak sesuai."
      ]
    }
  },
  "ja": {
    "photo": "写真",
    "diagram": "図解",
    "screen": "スクリーンショット",
    "watch": "動画を見る",
    "download": "ダウンロード",
    "captions": "字幕",
    "steps": "手順",
    "credit": "写真はHardkernelがODROID Wiki用に撮影したものです。Wikimedia Commonsから入手し、CC BY-SA 4.0に基づき、拡大写真、注釈付き画像、動画に加工しました。",
    "battery": {
      "title": "バッテリーを接続する",
      "cues": [
        "ボードの電源を切り、USBケーブルを抜きます。背面のネジカバーを4つ外します。",
        "ネジを4本外し、裏ぶたをそっと持ち上げます。スピーカーの線はまだつながっています。",
        "基板の隅にあるバッテリー用ソケットを探します。スピーカーのプラグはそのままにします。",
        "付属バッテリーのプラグをソケットに合わせ、そっと押し込みます。無理に押さないでください。",
        "プラグが奥まで入っているか確認し、両方の配線をケースの縁に挟まないようにします。",
        "裏ぶたを戻し、ネジを締めます。PWRボタンを押し、画面が点灯するか確認します。"
      ]
    },
    "usb": {
      "title": "KISS Signerの書き込みを準備する",
      "cues": [
        "書き込むと端末のデータがすべて消えます。空の練習用ボードだけを使ってください。",
        "2つのUSB-Cポートのうち、UARTと書かれた方を探します。",
        "両端がUSB-Cのデータ通信対応ケーブルを使います。充電専用ケーブルは使えません。",
        "ケーブルの片方をUARTポートに挿し、もう片方をパソコンにつなぎます。",
        "ChromeかBraveで、このガイドのリンクからKISS Signerのインストーラーを開きます。",
        "チップがv1.xなら「Waveshare 3.5in」を選びます。バージョンが不明なら、ここで止めてください。",
        "消去の警告を読みます。この鍵で管理する資金がない場合に限り、チェックを入れてください。",
        "「Connect and install」を押す前に止まります。ボードの選択を確認してから、ガイドの続きを読みます。"
      ]
    },
    "nvme": {
      "title": "NVMe SSDを取り付ける",
      "cues": [
        "電源ケーブルを抜きます。2280サイズのM.2 NVMe SSDを使います。M.2 SATAは使えません。",
        "M.2ソケットと、その反対側のネジ穴を探します。ネジが付いていれば外します。",
        "SSDの両端を持ち、端子の切り欠きをソケットの突起に合わせます。",
        "SSDを少し傾けてソケットに差し込みます。無理に押し込まないでください。",
        "反対側の端を支柱の上に下ろし、ネジを軽く締めて固定します。",
        "ケーブルをつなぐ前に、SSDが基板と平行で、ぐらつかないことを確認します。"
      ]
    },
    "cables": {
      "title": "ケーブルをつないで電源を入れる",
      "cues": [
        "ほかのケーブルをすべてつなぐまで、電源ケーブルは抜いたままにします。",
        "キーボードとマウスをUSBポートにつなぎます。",
        "モニターをHDMIポートにつなぎ、モニター側で対応するHDMI入力を選びます。",
        "LANケーブルの片方をネットワークポートに挿し、もう片方をルーターにつなぎます。",
        "最後に、ODROID-M1用の電源アダプターをDCジャックに挿します。",
        "モニターにPetitbootが表示されるか確認します。何も映らなければ電源とHDMI入力を確認します。"
      ]
    },
    "flashdrive": {
      "title": "MiniBolt のインストール用 USB を作成する",
      "cues": [
        "普段使っているパソコンで Ubuntu Server 22.04.5 LTS の amd64 用 ISO をダウンロードします。",
        "USB に書き込む前に、Ubuntu の手順に従って ISO を検証します。",
        "balenaEtcher で「Flash from file」をクリックし、入手した ISO を選びます。",
        "空いている 4 GB 以上の USB メモリを挿します。中のデータはすべて消去されます。",
        "「Select target」をクリックし、USB の名前と容量を確認します。バックアップ用ディスクは絶対に選ばないでください。",
        "「Flash!」をクリックし、検証が終わってから USB メモリを取り出します。"
      ]
    },
    "boot": {
      "title": "USB からミニ PC を起動する",
      "cues": [
        "ミニ PC の電源を切った状態で、LAN ケーブル、モニター、キーボードを接続します。",
        "インストール用 USB をミニ PC に挿します。他の外付けドライブは接続しないでください。",
        "電源を入れ、起動メニューのキーを押します。多くは F12 か Esc ですが、機種ごとに確認してください。",
        "一時起動メニューで名前を確認して USB を選びます。メニューは機種によって異なります。",
        "「Try or Install Ubuntu Server」を選び、Enter を押します。",
        "言語を選びます。消去する前に、ガイドに従ってインストール先のディスクを確認してください。"
      ]
    },
    "kern": {
      "title": "Kern で Waveshare ボードを選ぶ",
      "cues": [
        "空でロックされていない Waveshare 3.5″ ボードと練習用データだけを使います。",
        "USB-C データケーブルを UART ポートに挿し、次にパソコンに接続します。",
        "Kern のウェブ書き込みツールを開きます。「Latest CI Build」は実験用です。",
        "「Board」を開きます。初期設定では別の機種が選ばれていることがあります。",
        "「Waveshare ESP32-P4 3.5″ (320×480 SPI)」を選びます。",
        "「Connect」を押す前に止めます。Secure Boot が有効なら CI ビルドは使わないでください。"
      ]
    },
    "port": {
      "title": "SeedSigner の実験用ビルドを選ぶ",
      "cues": [
        "この SeedSigner 移植版は実験用です。公開テストデータだけを使ってください。",
        "ガイドに従って ESP32-P4 のチップリビジョンを確認します。推測で選ばないでください。",
        "v1.x には DIYbitcoin のタッチ操作修正済み 3.5″ 用 pre-rev3 ビルドを使います。",
        "v3.x では kdmukai のビルダーリポジトリで main ブランチの成功したワークフローを探します。",
        "末尾が「-35」の成果物を選びます。「-43」は別の画面用です。",
        "書き込む前に配布元とチップリビジョンを確認します。Raspberry Pi 用イメージは使えません。"
      ]
    }
  },
  "zh": {
    "photo": "照片",
    "diagram": "示意图",
    "screen": "屏幕截图",
    "watch": "观看视频",
    "download": "下载",
    "captions": "字幕",
    "steps": "分步说明",
    "credit": "照片由 Hardkernel 为 ODROID Wiki 拍摄，经维基共享资源提供。局部特写、标注图和视频根据 CC BY-SA 4.0 许可协议改编。",
    "battery": {
      "title": "连接电池",
      "cues": [
        "关闭开发板电源，拔掉 USB 线。取下背面的四个螺丝盖。",
        "拧下四颗螺丝，轻轻抬起后盖。扬声器的连线还接着，别拉扯。",
        "找到电路板角落的电池插座。不要拔动扬声器插头。",
        "将随附电池的插头对准插座，轻轻按入。不要硬塞。",
        "确认插头已完全插入。把两组线整理好，避免被外壳边缘夹住。",
        "装回后盖并拧紧螺丝。按下 PWR 键，确认屏幕亮起。"
      ]
    },
    "usb": {
      "title": "准备刷入 KISS Signer",
      "cues": [
        "刷机会清除设备上的所有数据。请只使用空白的练习用开发板。",
        "找到两个 USB-C 接口，认准标有 UART 的那个。",
        "使用两端都是 USB-C 的数据线。只能充电的线无法传输数据。",
        "将数据线一端插入 UART 接口，另一端连接电脑。",
        "用 Chrome 或 Brave 打开本指南中的 KISS Signer 安装页面链接。",
        "如果芯片是 v1.x，请选择“Waveshare 3.5in”。不确定芯片版本时，请先停下。",
        "阅读数据擦除警告。只有在确认这些密钥没有管理任何资金时，才能勾选复选框。",
        "先别点击“Connect and install”。核对所选开发板后，再按指南继续。"
      ]
    },
    "nvme": {
      "title": "安装 NVMe 固态硬盘",
      "cues": [
        "断开电源。请使用 2280 规格的 M.2 NVMe 固态硬盘。此插槽不支持 M.2 SATA 硬盘。",
        "找到 M.2 插槽和另一端的固定螺丝孔。如果已装有螺丝，先将它拧下。",
        "拿住硬盘两侧边缘，将接口上的缺口对准插槽内的凸起。",
        "将硬盘稍微倾斜，顺着插槽插入。不要硬推。",
        "将硬盘另一端放低，搭在固定柱上，再轻轻拧紧螺丝。",
        "连接线缆前，确认硬盘与主板平行且固定牢靠。"
      ]
    },
    "cables": {
      "title": "连接线缆并开机",
      "cues": [
        "接好其他所有线缆之前，先不要插电源线。",
        "将键盘和鼠标接到 USB 接口。",
        "用 HDMI 线连接显示器，并在显示器上选择对应的 HDMI 输入源。",
        "将网线一端插入主板的网口，另一端连接路由器。",
        "最后，将 ODROID-M1 的电源适配器接到直流电源插孔。",
        "查看显示器上是否出现 Petitboot 界面。如果屏幕一直不亮，请检查电源和 HDMI 输入源。"
      ]
    },
    "flashdrive": {
      "title": "制作 MiniBolt 安装 U 盘",
      "cues": [
        "在常用电脑上下载 Ubuntu Server 22.04.5 LTS 的 amd64 版 ISO 镜像。",
        "写入前，按 Ubuntu 的说明验证 ISO 镜像。",
        "在 balenaEtcher 中点击“Flash from file”，选择刚下载的 ISO 镜像。",
        "插入一个容量至少为 4 GB 的闲置 U 盘。盘内所有数据都将被清除。",
        "点击“Select target”，核对 U 盘的名称和容量。切勿选择备份盘。",
        "点击“Flash!”，等验证完成后再弹出 U 盘。"
      ]
    },
    "boot": {
      "title": "从 U 盘启动迷你电脑",
      "cues": [
        "在迷你电脑关机时，接好网线、显示器和键盘。",
        "将安装 U 盘插入迷你电脑。其他移动存储设备都不要连接。",
        "开机后按启动菜单键。请查阅机型说明，常用键为 F12 或 Esc。",
        "在一次性启动菜单中按名称选择 U 盘。不同机型的菜单可能不同。",
        "选择“Try or Install Ubuntu Server”，然后按 Enter 键。",
        "选择语言。清除任何数据前，请按指南仔细核对安装目标磁盘。"
      ]
    },
    "kern": {
      "title": "在 Kern 中选择 Waveshare 开发板",
      "cues": [
        "仅使用空白且未锁定的 Waveshare 3.5″ 开发板和练习数据。",
        "将 USB-C 数据线接入 UART 端口，再连接电脑。",
        "打开 Kern 网页刷写工具。“Latest CI Build”是实验版本。",
        "打开“Board”菜单。默认选中的可能是其他型号。",
        "选择“Waveshare ESP32-P4 3.5″ (320×480 SPI)”。",
        "先不要点击“Connect”。如果已启用 Secure Boot，请勿使用 CI 构建版本。"
      ]
    },
    "port": {
      "title": "选择 SeedSigner 实验版固件",
      "cues": [
        "这个 SeedSigner 移植版仍处于实验阶段。仅使用公开测试数据。",
        "按指南查看 ESP32-P4 芯片的修订版本。不要猜测。",
        "若为 v1.x，请使用 DIYbitcoin 修复了触控问题的 3.5″ pre-rev3 固件。",
        "若为 v3.x，请在 kdmukai 的构建仓库中找到 main 分支上成功运行的工作流。",
        "选择名称以“-35”结尾的构建产物。“-43”适用于另一种屏幕。",
        "刷写前请核对固件来源和芯片修订版本。此开发板无法使用 Raspberry Pi 镜像。"
      ]
    }
  }
};
