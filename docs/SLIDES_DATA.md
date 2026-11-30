# Slayt Verileri ve Birebir Kitap Kodları (11 Slayt)

> **KRİTİK KURAL:** Aşağıdaki kod blokları *The Little Book of Semaphores* (Allen B. Downey, Bölüm 4.5, Sayfa 102–113) kitabından birebir alınmıştır. Slayt 4–9'da bu kodların dışına çıkılamaz.

---

### Slayt 0 — Kapak (Üst Semafor Barı: GİZLİ)
- **Yerleşim:** Ortalanmış sinematik kapak + arka planda hafif nefes alan 7 hamam böceği silueti/kadrosu.
- **İçerik:**
  - Üst Etiket: `İşletim Sistemleri Projesi • Bölüm 4.5`
  - Ana Başlık: `Cigarette Smokers Problem`
  - Alt Başlık: `Semaforlar, Deadlock #6 ve Scoreboard Deseni`
  - Sunanlar: `Mahmut • Mehmet Can • Semih`
- **Adımlar:** Adım 0 (Kapak hazır).

---

### Slayt 1 — Gündem / Yol Haritası (Üst Semafor Barı: GİZLİ)
- **Başlık:** `Bu Sunumda Neler Anlatacağız?`
- **Adımlar (Tuşa bastıkça maddeler sırayla vurgulanır):**
  - Adım 0: `1. Problem ve İşletim Sistemi Analojisi` (4 Thread, 3 Malzeme, 3 Versiyon)
  - Adım 1: `2. Agent Yapısı ve Deadlock #6 Tuzağı` (Doğal çözüm neden kilitlenir?)
  - Adım 2: `3. Parnas'ın Çözümü: Pushers & Mutex` (Ajan'a dokunmadan doğru içiciyi uyandırma)
  - Adım 3: `4. Generalized Problem & Scoreboard Deseni` (Biriken kaynaklar için sayaç mimarisi)

---

### Slayt 2 — 4 Thread, 3 Malzeme & OS Analojisi (Üst Semafor Barı: GİZLİ)
- **Sol %55 Sahne:** Mutfak altı masasında Tütün Abi, Kağıt Kardeş, Kibrit Reis ve arkada 3 malzemeli kasayla OS Garson.
- **Sağ %45 Kartlar:**
  - Adım 0: **4 Thread & 3 Malzeme** (Agent: sonsuz Tütün, Kağıt, Kibrit; Her Smoker: yalnızca 1 malzemeden sonsuz stok).
  - Adım 1: **OS Analojisi** (`Agent = İşletim Sistemi`, `Smokers = Uygulamalar`, Temel Kural: *Devam edemeyecek uygulamayı asla boş yere uyandırma!*).

---

### Slayt 3 — 3 Versiyon (Üst Semafor Barı: GİZLİ)
- **Sol %55 Sahne:** OS Garson parlayan cam fanus içinde dokunulmaz durur; 3 içici dışarıdan camı inceler.
- **Sağ %45 Kartlar:**
  - Adım 0: **The Impossible Version (Patil, 1971):** Agent değiştirilemez + `if` ve semafor dizisi yasak.
  - Adım 1: **The Trivial Version:** Agent kimin kalkacağını doğrudan söyler (pratik değil, OS her uygulamayı bilemez).
  - Adım 2: **The Interesting Version (Odak Noktamız):** Agent koduna dokunmak yasak (cam fanus), geri kalan her şey serbest!

---

### Slayt 4 — Agent A, B, C ve 4 Semafor (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 102 (`Agent semaphores`, `Agent A/B/C code`).
- **Sağ %45 Kilitli Kod:**
```python
# Agent semaphores
agentSem = Semaphore(1)
tobacco  = Semaphore(0)
paper    = Semaphore(0)
match    = Semaphore(0)

# Agent A code
agentSem.wait()
tobacco.signal()
paper.signal()

# Agent B code
agentSem.wait()
paper.signal()
match.signal()

# Agent C code
agentSem.wait()
tobacco.signal()
match.signal()
```
- **Adımlar:**
  - **Adım 0:** Satır 1–5 vurgulu. Semaforlar: `agentSem: 1`, `tobacco: 0`, `paper: 0`, `match: 0`. Sahne: 3 OS Garson yeşil yanan zil önünde bekler. İpucu: *"agentSem=1 ile başlar; 3 garson aynı anda zili bekler."*
  - **Adım 1:** Satır 7–10 (Agent A) vurgulu. Semaforlar: `agentSem: 0`, `tobacco: 1`, `paper: 1`, `match: 0`. Sahne: Zil çalar (`ding()`), Agent A zili kapatıp masaya Tütün + Kağıt bırakır; B ve C kapıda kalır. İpucu: *"Agent A zili 0 yapar, masaya Tütün ve Kağıt koyar."*

---

### Slayt 5 — Doğal Çözüm & DEADLOCK #6 (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 102–103 & 105 (`Smoker with matches`, `Smoker with tobacco`, `Smoker with paper`, `4.5.1 Deadlock #6`).
- **Sağ %45 Kilitli Kod:**
```python
# Smoker with matches
tobacco.wait()
paper.wait()
agentSem.signal()

# Smoker with tobacco
paper.wait()
match.wait()
agentSem.signal()

# Smoker with paper
tobacco.wait()
match.wait()
agentSem.signal()
```
- **Adımlar:**
  - **Adım 0:** Satır 1–4 ve 6–9 vurgulu. Semaforlar: `agentSem: 0`, `tobacco: 1`, `paper: 1`, `match: 0`. Sahne: Masada Tütün + Kağıt var; Kibrit Reis ve Tütün Abi odaklanır. İpucu: *"İlk akla gelen saf çözüm: Herkes eksik iki malzemeye wait() atar."*
  - **Adım 1:** Satır 2 (`tobacco.wait()`) ve Satır 7 (`paper.wait()`) vurgulu. Semaforlar: `agentSem: 0`, `tobacco: 0`, `paper: 0`, `match: 0`. Sahne: Kibrit Reis Tütünü, Tütün Abi Kağıdı aynı anda kapar! Masa boşalır. İpucu: *"İki thread aynı anda birer malzemeyi kapar — masa boşalır!"*
  - **Adım 2 (DEADLOCK #6):** Satır 3 (`paper.wait()`) ve Satır 8 (`match.wait()`) kırmızı vurgulu. Üst barda kırmızı `DEADLOCK #6` rozeti yanar! Sahne: Mavi donma ışığı iner, idle animasyon durur, `BLOCKED` etiketleri çıkar (`deadlock()` SFX). İpucu: *"Kibritçi kağıtta, Tütüncü kibritte, Ajan zilde kilitlendi!"*

---

### Slayt 6 — Parnas'ın Fikri: Pushers (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 107 (`4.5.2 Smokers problem hint`).
- **Sağ %45 Kilitli Kod:**
```python
# Smokers problem hint
isTobacco = isPaper = isMatch = False
tobaccoSem = Semaphore(0)
paperSem   = Semaphore(0)
matchSem   = Semaphore(0)
```
- **Adımlar:**
  - **Adım 0:** Kod henüz pasif/beklemede. Semaforlar: `isTobacco: F`, `isPaper: F`, `isMatch: F`. Sahne: Işık geri açılır, Hamamcan Tek (Pusher A) sahneye girer. İpucu: *"Ajan'a dokunmadan araya 3 yardımcı thread (Pusher) giriyor."*
  - **Adım 1:** Satır 2 vurgulu (`isTobacco = isPaper = isMatch = False`). Sahne: Pusher B (mavi) ve Pusher C (sarı) hizalanır; duvardaki 3 sönük bayrak lambası belirir. İpucu: *"3 boolean bayrak masada hangi malzemenin beklediğini tutar."*
  - **Adım 2:** Satır 3–5 vurgulu (`tobaccoSem`, `paperSem`, `matchSem`). Semaforlar: `tobaccoSem: 0`, `paperSem: 0`, `matchSem: 0`. Sahne: 3 özel uyandırma zili belirir. İpucu: *"İçiciler uyur; sadece kendi özel zilleri çalınca uyanırlar."*

---

### Slayt 7 — Pusher A + Mutex + Boolean Çözümü (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 109 (`4.5.3 Smoker problem solution` — `Pusher A` & `Smoker with tobacco`).
- **Sağ %45 Kilitli Kod:**
```python
# Pusher A
tobacco.wait()
mutex.wait()
    if isPaper:
        isPaper = False
        matchSem.signal()
    elif isMatch:
        isMatch = False
        paperSem.signal()
    else:
        isTobacco = True
mutex.signal()

# Smoker with tobacco
tobaccoSem.wait()
makeCigarette()
agentSem.signal()
smoke()
```
- **Adımlar:**
  - **Adım 0:** Satır 2–3 (`tobacco.wait()`, `mutex.wait()`) vurgulu. Semaforlar: `mutex: 0`, `isPaper: T`, `matchSem: 0`. Sahne: `isPaper` lambası yanık, Hamamcan Tek altın Mutex kilidini kapatır (`lock()` SFX). İpucu: *"Mutex kilidi sayesinde bayraklara aynı anda tek Pusher dokunur."*
  - **Adım 1:** Satır 4–6 (`if isPaper: isPaper = False; matchSem.signal()`) ve Satır 12 (`mutex.signal()`) vurgulu. Semaforlar: `mutex: 1`, `isPaper: F`, `matchSem: 1`. Sahne: Hamamcan Tek lambayı söndürür, Kibrit Reis'in ziline basar (`ding()` SFX) ve kilidi açar. İpucu: *"Kağıt zaten masadaydı -> lamba söner, Kibritçi'nin zili çalar!"*
  - **Adım 2:** Satır 14–18 (`Smoker` 4 satır) vurgulu. Semaforlar: `matchSem: 0`, `agentSem: 1`. Sahne: Kibrit Reis uyanır, sarar, Ajan ziline basar ve stilize duman halkası üfler. İpucu: *"Tüm işi Pusher yaptığı için Smoker kodu artık sadece 4 satır!"*

---

### Slayt 8 — Generalized Smokers Problem & Hint (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 109 & 111 (`4.5.4 Generalized Smokers Problem`, `4.5.5 Generalized Smokers Problem Hint`).
- **Sağ %45 Kilitli Kod:**
```python
# Generalized Smokers problem hint
numTobacco = numPaper = numMatch = 0
```
- **Adımlar:**
  - **Adım 0:** Kod henüz gizli/soluk. Semaforlar: `isTobacco: T`, `isPaper: T`, `isMatch: T`. Sahne: 3 OS Garson beklemeden masaya durmadan malzeme yığar. İpucu: *"Ya Ajan beklemezse? Masada birden fazla aynı malzeme birikir!"*
  - **Adım 1:** Hata durumu. Üst barda `OVERFLOW` uyarısı yanar. Sahne: 3 boolean ampulü kıvılcımla patlar (`pop()` SFX), duman tüter; Pusher ekibi panikler. İpucu: *"Boolean (True/False) 3 tütünü sayamaz — 2'si kaybolur!"*
  - **Adım 2:** Satır 2 (`numTobacco = numPaper = numMatch = 0`) vurgulu. Semaforlar: `numTobacco: 0`, `numPaper: 0`, `numMatch: 0`. Sahne: Patlayan ampullerin yerine sayaç ikonu belirir. İpucu: *"Çözüm: Tek bitlik boolean yerine tam sayı sayaçlar!"*

---

### Slayt 9 — Generalized Pusher A & Scoreboard Deseni (Üst Semafor Barı: AÇIK)
- **Kitap Kaynağı:** Sayfa 113 (`4.5.6 Generalized Smokers Problem Solution` — `Pusher A`).
- **Sağ %45 Kilitli Kod:**
```python
# Pusher A
tobacco.wait()
mutex.wait()
    if numPaper:
        numPaper -= 1
        matchSem.signal()
    elif numMatch:
        numMatch -= 1
        paperSem.signal()
    else:
        numTobacco += 1
mutex.signal()
```
- **Adımlar:**
  - **Adım 0:** Satır 2–3 (`tobacco.wait()`, `mutex.wait()`) vurgulu. Semaforlar: `mutex: 0`, `numTobacco: 0`, `numPaper: 2`, `numMatch: 1`. Sahne: Duvarda mekanik Skor Tablosu (0 - 2 - 1), Pusher'lar Mutex kapısında tek sıra bekler. İpucu: *"Scoreboard Deseni: Pusher'lar odaya tek sıra girip tabelaya bakar."*
  - **Adım 1:** Satır 4–6 (`if numPaper: numPaper -= 1; matchSem.signal()`) vurgulu. Semaforlar: `mutex: 1`, `numTobacco: 0`, `numPaper: 1`, `numMatch: 1`, `matchSem: 1`. Sahne: Hamamcan Tek orta kartı `2 -> 1` çevirir (`flip()` SFX) ve zili çalar (`ding()` SFX). İpucu: *"Kağıt 2'den 1'e düşer, Kibritçi uyanır — kalan 1 kağıt kaybolmaz!"*
  - **Adım 2:** Satır 10–11 (`else: numTobacco += 1`) vurgulu. Semaforlar: `numTobacco: 1`, `numPaper: 1`, `numMatch: 1`. Sahne: Eşleşme yoksa kendi sayacını `+1` yapıp sessizce çıkış animasyonu. İpucu: *"Eşleşme yoksa kendi sayacını +1 artırıp kimseyi uyandırmadan çık."*

---

### Slayt 10 — Kapanış & 3 Altın Çıkarım (Üst Semafor Barı: GİZLİ)
- **Sol %55 Sahne:** Tüm 7 hamam böceği (3 İçici, OS Garson, 3 Pusher) düzenli ve mutlu şekilde selam verir.
- **Sağ %45 Özet Kartları:**
  - Adım 0: `1. Ara Katman Gücü:` OS/Agent koduna dokunmadan senkronizasyon kur.
  - Adım 1: `2. Deadlock #6'dan Kaçış:` Pusher + Mutex ile yalnızca devam edebilecek thread'i uyandır.
  - Adım 2: `3. Scoreboard Deseni:` Biriken kaynakları boolean ile değil, tam sayı sayaçla yönet. (`Teşekkürler & Sorular?`)