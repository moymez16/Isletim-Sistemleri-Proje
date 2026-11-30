# 6 Fazlı Geliştirme ve Arayüz Kontrol Planı

> **ZORUNLU KURAL:** Antigravity her fazı tamamladıktan sonra durur, `npm run dev` ile çalışan arayüzü kullanıcıya sunar ve **kullanıcı onayı almadan** bir sonraki faza geçmez.

---

### FAZ 1: Proje İskeleti, Spectacle Kurulumu ve %55–%45 Bölünmüş Düzen
- **Görevler:**
  - Vite + React + TypeScript + Tailwind CSS projesi kur.
  - `spectacle` (`FormidableLabs/spectacle`), `gsap`, `framer-motion`, `shiki` paketlerini yükle.
  - `Sıcak Kağıt & Koyu Editör` renk değişkenlerini ve fontları (`Plus Jakarta Sans`, `JetBrains Mono`) yapılandır.
  - `SplitSlideLayout` (%55 Sol / %45 Sağ), `SpeakerBadge` (en sol alt) ve `src/config/speakers.ts` dosyasını oluştur.
  - 11 slaytın iskeletini (boş sahne kutusu + başlıklar) `<Deck>` içine bağla; Spectacle'ın slayt menüsünü ve oklarını kapat.
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - `Sağ/Sol Ok` ve `Space` ile 11 slayt arasında gezilebilmeli, %55–%45 oran, hafif kontrastlı tema ve sol alttaki konuşmacı adı (Mahmut / Mehmet Can / Semih) netçe görünmelidir.

---

### FAZ 2: Kilitli Kitap Kodları, Shiki Vurgulama Motoru ve Üst Semafor Barı
- **Görevler:**
  - `src/data/slides.ts` içine `docs/SLIDES_DATA.md` dosyasındaki **birebir kitap kodlarını**, tüm alt adımları ve semafor değerlerini işle.
  - `CodePanel` bileşenini `shiki` ile kur (aktif satır kehribar vurgulu, pasif satırlar soluk).
  - `PresenterHint` (kod altı kısa sunucu ipucu) bileşenini ekle.
  - `SemaphoreTopBar` bileşenini üst-ortaya yerleştir ve **yalnızca Slayt 4–9'da** görünecek şekilde bağla (Slayt 5 Adım 2'de kırmızı `DEADLOCK #6` rozeti dahil).
  - `usePresentationStep` kancasını (`Sağ Ok` ileri, `Sol Ok` geri, `F` tam ekran) bağla.
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - Tüm 11 slaytta tuşa bastıkça kod satırları adım adım parlamalı, üst-ortadaki semafor sayıları canlı değişmeli, Slayt 0–3 ve 10'da üst bar gizlenmeli ve yalnızca kitap kodları görünmelidir.

---

### FAZ 3: 7 Hamam Böceği Parçalı SVG Karakter Seti ve Idle Animasyonları
- **Görevler:**
  - `public/assets/reference/` klasöründeki kullanıcı referans görsellerini incele.
  - 7 karakteri (`TutunAbi`, `KagitKardes`, `KibritReis`, `OsGarson`, `HamamcanTek`, `PusherB`, `PusherC`) parçalı 2.5B vektör `<svg>` bileşenleri olarak oluştur.
  - `CockroachBase` içine sürekli çalışan yumuşak `idle` animasyonunu (nefes alma, anten kıpırdatma, göz kırpma) ekle.
  - Geçici bir "Karakter Vitrin" görünümü veya Slayt 0/2 üzerinde 7 karakterin tamamını yan yana göster.
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - 7 hamam böceğinin tamamı kostümleriyle (deri ceket, gözlük+süveter, bere+bomber, smokin, pembe/mavi/sarı blazer) ekranda canlı nefes alıp anten oynatırken kontrol edilecek.

---

### FAZ 4: Giriş ve Temel Problem Sahneleri (Slayt 0, 1, 2, 3, 4, 5)
- **Görevler:**
  - Slayt 0 (Kapak), Slayt 1 (Gündem), Slayt 2 (4 Thread & OS Analojisi), Slayt 3 (Cam Fanuslu 3 Versiyon) sahnelerini GSAP ile canlandır.
  - Slayt 4 (3 OS Garson, yeşil zil, Agent A'nın Tütün+Kağıt bırakması) sahnesini kod adımlarıyla birebir senkronize et.
  - Slayt 5 (Kibrit Reis ve Tütün Abi'nin aynı anda kapışması + mavi donma + idle durdurma + `BLOCKED` etiketleri) sahnesini tamamla.
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - Slayt 0'dan Slayt 5'in sonuna kadar ileri/geri (`Sağ/Sol Ok`) gidildiğinde animasyonlar, kod satırları ve semaforlar tam senkronize çalışmalı; Deadlock anında karakterler taş kesilmelidir.

---

### FAZ 5: Pusher Çözümü, Kaos, Scoreboard ve Kapanış Sahneleri (Slayt 6, 7, 8, 9, 10)
- **Görevler:**
  - Slayt 6 (Hamamcan Tek girişi, Pusher B & C hizalanması, 3 sönük lamba + 3 özel zil).
  - Slayt 7 (`isPaper` lambası, altın Mutex kilidi, lamba söndürme, Kibrit Reis'in uyanıp stilize duman halkası üflemesi).
  - Slayt 8 (3 OS Garsonun durmadan malzeme yığması, 3 ampulün kıvılcımla patlaması ve duman tütmesi).
  - Slayt 9 (Mekanik Skor Tablosu `0-2-1` → `0-1-1`, Mutex kapısında tek sıra Pusher'lar ve `else: += 1` adımı).
  - Slayt 10 (7 hamam böceğinin selam verdiği final sahnesi ve 3 altın çıkarım).
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - Slayt 6'dan 10'a kadar tüm sahneler, mekanik skor tablosu ve ampul patlaması dahil hatasız ileri/geri sararak çalışmalıdır.

---

### FAZ 6: Web Audio API Ses Efektleri, `R` Tekrar Oynatma ve Projeksiyon Cilası
- **Görevler:**
  - `src/engine/soundEngine.ts` dosyasını (`ding`, `lock`, `deadlock`, `pop`, `flip`) ekle ve `M` tuşuyla sessize alma desteğini bağla.
  - `R` tuşuyla mevcut adımın GSAP animasyonunu sıfırdan tekrar oynatma (`restart`) özelliğini tüm sahnelere bağla.
  - 16:9 projeksiyon ölçeklemesi, hızlı tuş basımlarında animasyon çakışmasını önleme (`gsap.killTweensOf` / `overwrite: 'auto'`) ve son tipografi/kontrast kontrolünü yap.
- **Kullanıcı Kontrol Kriteri (Tarayıcıda Göreceğin Şey):**
  - Tam ekran (`F`) açıldığında baştan sona 11 slayt, ses efektleri (`M`), adım tekrarı (`R`) ve birebir geri sarma (`Sol Ok`) ile sınıfta sunuma %100 hazır final ürün teslim edilir.