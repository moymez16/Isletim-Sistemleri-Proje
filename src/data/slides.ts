export type SlideLayoutKind = 'cover' | 'agenda' | 'split-cards' | 'split-code';

export type HighlightTone = 'amber' | 'danger';

export interface SemaphoreItem {
  name: string;
  value: number | 'T' | 'F';
  /** Vurgu rengi (ör. açık sinyal yeşili, kilitli kırmızı, normal) */
  tone?: 'neutral' | 'success' | 'danger' | 'amber';
}

export interface AlertBadge {
  text: string;
  tone: 'danger' | 'amber';
}

export interface ConceptCardItem {
  id: string;
  badge: string;
  title: string;
  body: string;
  accent?: 'amber' | 'success' | 'danger' | 'neutral';
  highlights?: string[];
  /** True ise adım bu karta ulaşana kadar içeriği gizler (Sıra Sizde! cevap kartı için) */
  hiddenUntilActive?: boolean;
}

export interface SlideStep {
  stepIndex: number;
  /** Kod satırları (1-bazlı). Boş dizi ise tüm satırlar pasif/beklemede görünür. */
  highlightLines: number[];
  /** Aktif satır vurgu rengi: varsayılan amber (#F59E0B), Deadlock için danger (#E11D48) */
  highlightTone?: HighlightTone;
  /** Üst semafor barındaki değerler (Yalnızca Slayt 4–9'da gösterilir) */
  semaphores?: SemaphoreItem[];
  /** Üst semafor barında opsiyonel alarm rozeti (ör. DEADLOCK #6, OVERFLOW) */
  alertBadge?: AlertBadge;
  /** Kod editörü altındaki 1-2 satırlık kısa sunucu ipucu */
  hint?: string;
  /** Sol sahne yer tutucusu / adım açıklaması */
  stageNote: string;
}

export interface SlideData {
  index: number;
  eyebrow: string;
  title: string;
  subtitle?: string;
  layout: SlideLayoutKind;
  /** Üst semafor barı yalnızca Slayt 4–9'da true olabilir */
  showTopSemaphoreBar: boolean;
  /** Kitap referans bilgisi (ör. Sayfa 102) */
  bookRef?: string;
  /** Birebir kitap kodu (Yalnızca Slayt 4–9) — KİLİTLİ */
  code?: string;
  /** Slayt 0, 1, 2, 3, 10 için kavram/gündem/özet kartları */
  cards?: ConceptCardItem[];
  /** Slayt 0 kapak sunanlar metni */
  presenters?: string;
  /** Slayt 10 kapanış alt notu */
  closingTagline?: string;
  /** Deterministik alt adımlar */
  steps: SlideStep[];
}

/**
 * 11 Slaytın tamamı ve The Little Book of Semaphores (Allen B. Downey,
 * Bölüm 4.5, Sayfa 102–113) kitabından BİREBİR kilitli kod blokları.
 */
export const SLIDES: SlideData[] = [
  // =========================================================================
  // SLAYT 0 — Kapak (Üst Semafor Barı: GİZLİ)
  // =========================================================================
  {
    index: 0,
    eyebrow: 'İşletim Sistemleri Projesi • Bölüm 4.5',
    title: 'Cigarette Smokers Problem',
    subtitle: 'Semaforlar, Deadlock #6 ve Scoreboard Deseni',
    presenters: 'Mahmut • Mehmet Can • Semih',
    layout: 'cover',
    showTopSemaphoreBar: false,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Arka planda hafif nefes alan 7 hamam böceği kadrosu (Faz 3 & 4)',
      },
    ],
  },

  // =========================================================================
  // SLAYT 1 — Gündem / Yol Haritası (Üst Semafor Barı: GİZLİ)
  // =========================================================================
  {
    index: 1,
    eyebrow: 'Yol Haritası • Slayt 01',
    title: 'Bu Sunumda Neler Anlatacağız?',
    layout: 'agenda',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'agenda-1',
        badge: '01',
        title: 'Problem ve İşletim Sistemi Analojisi',
        body: '4 Thread, 3 Malzeme, 3 Versiyon',
        accent: 'amber',
      },
      {
        id: 'agenda-2',
        badge: '02',
        title: 'Agent Yapısı ve Deadlock #6 Tuzağı',
        body: 'Doğal çözüm neden kilitlenir?',
        accent: 'danger',
      },
      {
        id: 'agenda-3',
        badge: '03',
        title: "Parnas'ın Çözümü: Pushers & Mutex",
        body: "Ajan'a dokunmadan doğru içiciyi uyandırma",
        accent: 'success',
      },
      {
        id: 'agenda-4',
        badge: '04',
        title: 'Generalized Problem & Scoreboard Deseni',
        body: 'Biriken kaynaklar için sayaç mimarisi',
        accent: 'amber',
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Adım 0: 1. Problem ve İşletim Sistemi Analojisi vurgulanır.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'Adım 1: 2. Agent Yapısı ve Deadlock #6 Tuzağı vurgulanır.',
      },
      {
        stepIndex: 2,
        highlightLines: [],
        stageNote: "Adım 2: 3. Parnas'ın Çözümü: Pushers & Mutex vurgulanır.",
      },
      {
        stepIndex: 3,
        highlightLines: [],
        stageNote: 'Adım 3: 4. Generalized Problem & Scoreboard Deseni vurgulanır.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 2 — 4 Thread, 3 Malzeme & OS Analojisi (Üst Semafor Barı: GİZLİ)
  // =========================================================================
  {
    index: 2,
    eyebrow: 'Problem Tanımı • Bölüm 4.5',
    title: '4 Thread, 3 Malzeme & OS Analojisi',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'analogy-1',
        badge: 'Adım 1 • Aktörler',
        title: '4 Thread & 3 Malzeme (Suhas Patil)',
        body: 'Suhas Patil [8] tarafından sunulan problemde 4 sonsuz döngü thread’i vardır: Agent sonsuz Tütün, Kağıt ve Kibrit stoğundan her tur rastgele 2 malzeme bırakır; 3 Smoker’ın her birinde ise yalnızca 1 malzeme sonsuzdur.',
        accent: 'amber',
        highlights: ['Agent = 3 malzemeden sonsuz stok', 'Smoker döngüsü: bekle → sar → signal → iç'],
      },
      {
        id: 'analogy-2',
        badge: 'Adım 2 • İşletim Sistemi',
        title: 'OS Analojisi & Çift Yönlü Kural',
        body: 'Agent = İşletim Sistemi, Smokers = Uygulamalar. Hem kaynaklar hazır olduğunda ilerleyebilecek uygulama uyandırılmalı, hem de devam edemeyecek uygulama asla boş yere uyandırılmamalıdır.',
        accent: 'success',
        highlights: ['Agent → İşletim Sistemi (Kaynak Dağıtıcı)', 'Hazır olanı uyandır • Hazır olmayanı beklet'],
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Mutfak altı masasında Tütün Abi, Kağıt Kardeş, Kibrit Reis ve 3 malzemeli kasayla OS Garson.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'OS Analojisi vurgusu: Agent = İşletim Sistemi, Smokers = Uygulamalar.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 3 — 3 Versiyon (Üst Semafor Barı: GİZLİ)
  // =========================================================================
  {
    index: 3,
    eyebrow: 'Problem Varyantları • Bölüm 4.5',
    title: 'Problemin 3 Versiyonu',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'ver-impossible',
        badge: 'Versiyon 1',
        title: 'The Impossible Version (Patil, 1971)',
        body: 'Agent değiştirilemez; üstelik if koşulları ve semafor dizileri yasaktır. Parnas’a [7] göre ikinci kısıt yapaydır (artificial) — böyle kısıtlarla pek çok problem çözümsüz kalır.',
        accent: 'danger',
      },
      {
        id: 'ver-trivial',
        badge: 'Versiyon 2',
        title: 'The Trivial Version',
        body: 'Agent kimin uyanacağını doğrudan söyler; bu yaklaşım malzemeleri anlamsızlaştırır ve pratikte OS’in tüm uygulamaların ne beklediğini bilmesini gerektirir.',
        accent: 'neutral',
      },
      {
        id: 'ver-interesting',
        badge: 'Versiyon 3 • Odak Noktamız',
        title: 'The Interesting Version',
        body: 'Yalnızca ilk kısıt kalır: Agent koduna dokunmak yasak (cam fanus içinde dokunulmaz), fakat yardımcı thread, mutex, boolean ve sayaç tamamen serbest!',
        accent: 'success',
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'OS Garson cam fanusta; Patil (1971) Impossible Version tanıtılıyor.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'Trivial Version: Ajan doğrudan yönlendirirse OS genelliği bozulur.',
      },
      {
        stepIndex: 2,
        highlightLines: [],
        stageNote: 'Interesting Version: OS Garson parlayan cam fanusta dokunulmaz; 3 içici dışarıdan inceler.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 4 — Agent A, B, C ve 4 Semafor (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 4,
    eyebrow: 'Kitap Kaynağı • Sayfa 102',
    title: 'Agent A, B, C ve 4 Semafor',
    bookRef: 'Allen B. Downey — Sayfa 102',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Agent semaphores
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
match.signal()`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [1, 2, 3, 4, 5],
        highlightTone: 'amber',
        semaphores: [
          { name: 'agentSem', value: 1, tone: 'success' },
          { name: 'tobacco', value: 0, tone: 'neutral' },
          { name: 'paper', value: 0, tone: 'neutral' },
          { name: 'match', value: 0, tone: 'neutral' },
        ],
        hint: 'agentSem=1 ile başlar; 3 garson aynı anda zili bekler.',
        stageNote: '3 OS Garson yeşil yanan zil önünde bekler.',
      },
      {
        stepIndex: 1,
        highlightLines: [7, 8, 9, 10],
        highlightTone: 'amber',
        semaphores: [
          { name: 'agentSem', value: 0, tone: 'amber' },
          { name: 'tobacco', value: 1, tone: 'success' },
          { name: 'paper', value: 1, tone: 'success' },
          { name: 'match', value: 0, tone: 'neutral' },
        ],
        hint: 'Agent A zili 0 yapar, masaya Tütün ve Kağıt koyar.',
        stageNote: 'Zil çalar, Agent A zili kapatıp masaya Tütün + Kağıt bırakır; B ve C kapıda kalır.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 5 — Doğal Çözüm & DEADLOCK #6 (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 5,
    eyebrow: 'Kitap Kaynağı • Sayfa 102–105',
    title: 'Doğal Çözüm & DEADLOCK #6',
    bookRef: 'Allen B. Downey — Sayfa 102–103 & 105 (4.5.1)',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Smoker with matches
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
agentSem.signal()`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [1, 2, 3, 4, 6, 7, 8, 9],
        highlightTone: 'amber',
        semaphores: [
          { name: 'agentSem', value: 0, tone: 'neutral' },
          { name: 'tobacco', value: 1, tone: 'success' },
          { name: 'paper', value: 1, tone: 'success' },
          { name: 'match', value: 0, tone: 'neutral' },
        ],
        hint: 'İlk akla gelen saf çözüm: Herkes eksik iki malzemeye wait() atar.',
        stageNote: 'Masada Tütün + Kağıt var; Kibrit Reis ve Tütün Abi odaklanır.',
      },
      {
        stepIndex: 1,
        highlightLines: [2, 7],
        highlightTone: 'amber',
        semaphores: [
          { name: 'agentSem', value: 0, tone: 'neutral' },
          { name: 'tobacco', value: 0, tone: 'amber' },
          { name: 'paper', value: 0, tone: 'amber' },
          { name: 'match', value: 0, tone: 'neutral' },
        ],
        hint: 'İki thread aynı anda birer malzemeyi kapar — masa boşalır!',
        stageNote: 'Kibrit Reis Tütünü, Tütün Abi Kağıdı aynı anda kapar! Masa boşalır.',
      },
      {
        stepIndex: 2,
        highlightLines: [3, 8],
        highlightTone: 'danger',
        semaphores: [
          { name: 'agentSem', value: 0, tone: 'danger' },
          { name: 'tobacco', value: 0, tone: 'danger' },
          { name: 'paper', value: 0, tone: 'danger' },
          { name: 'match', value: 0, tone: 'danger' },
        ],
        alertBadge: { text: 'DEADLOCK #6', tone: 'danger' },
        hint: 'Kibritçi kağıtta, Tütüncü kibritte, Ajan zilde kilitlendi!',
        stageNote: 'Mavi donma ışığı iner, idle animasyon durur, BLOCKED etiketleri çıkar.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 6 — Parnas'ın Fikri: Pushers (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 6,
    eyebrow: 'Kitap Kaynağı • Sayfa 107',
    title: "Parnas'ın Fikri: Pushers",
    bookRef: 'Allen B. Downey — Sayfa 107 (4.5.2)',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Smokers problem hint
isTobacco = isPaper = isMatch = False
tobaccoSem = Semaphore(0)
paperSem   = Semaphore(0)
matchSem   = Semaphore(0)`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        highlightTone: 'amber',
        semaphores: [
          { name: 'isTobacco', value: 'F', tone: 'neutral' },
          { name: 'isPaper', value: 'F', tone: 'neutral' },
          { name: 'isMatch', value: 'F', tone: 'neutral' },
        ],
        hint: "Ajan'a dokunmadan araya 3 yardımcı thread (Pusher) giriyor.",
        stageNote: 'Işık geri açılır, Hamamcan Tek (Pusher A) sahneye girer.',
      },
      {
        stepIndex: 1,
        highlightLines: [2],
        highlightTone: 'amber',
        semaphores: [
          { name: 'isTobacco', value: 'F', tone: 'amber' },
          { name: 'isPaper', value: 'F', tone: 'amber' },
          { name: 'isMatch', value: 'F', tone: 'amber' },
        ],
        hint: '3 boolean bayrak masada hangi malzemenin beklediğini tutar.',
        stageNote: 'Pusher B (mavi) ve Pusher C (sarı) hizalanır; duvardaki 3 sönük bayrak lambası belirir.',
      },
      {
        stepIndex: 2,
        highlightLines: [3, 4, 5],
        highlightTone: 'amber',
        semaphores: [
          { name: 'isTobacco', value: 'F', tone: 'neutral' },
          { name: 'isPaper', value: 'F', tone: 'neutral' },
          { name: 'isMatch', value: 'F', tone: 'neutral' },
          { name: 'tobaccoSem', value: 0, tone: 'success' },
          { name: 'paperSem', value: 0, tone: 'success' },
          { name: 'matchSem', value: 0, tone: 'success' },
        ],
        hint: 'İçiciler uyur; sadece kendi özel zilleri çalınca uyanırlar.',
        stageNote: '3 özel uyandırma zili belirir.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 7 — Pusher A + Mutex + Boolean Çözümü (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 7,
    eyebrow: 'Kitap Kaynağı • Sayfa 109',
    title: 'Pusher A + Mutex + Boolean Çözümü',
    bookRef: 'Allen B. Downey — Sayfa 109 (4.5.3)',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Pusher A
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
smoke()`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [2, 3, 10, 11, 12],
        highlightTone: 'amber',
        semaphores: [
          { name: 'mutex', value: 1, tone: 'success' },
          { name: 'isTobacco', value: 'T', tone: 'amber' },
          { name: 'isPaper', value: 'F', tone: 'neutral' },
          { name: 'isMatch', value: 'F', tone: 'neutral' },
        ],
        hint: 'Pusher A ilk gelirse isPaper ve isMatch False’tur → isTobacco=True bırakır, mutex.signal() ile çıkar.',
        stageNote: 'İlk gelen Pusher A durumu: bayrakları boş görür, isTobacco yakar ve sessizce çıkar.',
      },
      {
        stepIndex: 1,
        highlightLines: [2, 3],
        highlightTone: 'amber',
        semaphores: [
          { name: 'mutex', value: 0, tone: 'amber' },
          { name: 'isPaper', value: 'T', tone: 'success' },
          { name: 'matchSem', value: 0, tone: 'neutral' },
        ],
        hint: 'İkinci senaryo: isPaper zaten True iken Pusher A gelir → Mutex kilidiyle bayrakları korur.',
        stageNote: 'isPaper lambası yanık; Hamamcan Tek altın Mutex kilidini kapatır.',
      },
      {
        stepIndex: 2,
        highlightLines: [4, 5, 6, 12],
        highlightTone: 'amber',
        semaphores: [
          { name: 'mutex', value: 1, tone: 'success' },
          { name: 'isPaper', value: 'F', tone: 'neutral' },
          { name: 'matchSem', value: 1, tone: 'success' },
        ],
        hint: "Kağıt zaten masadaydı -> lamba söner, Kibritçi'nin zili çalar ve mutex.signal() açılır!",
        stageNote: "Hamamcan Tek lambayı söndürür, Kibrit Reis'in ziline basar ve kilidi açar.",
      },
      {
        stepIndex: 3,
        highlightLines: [14, 15, 16, 17, 18],
        highlightTone: 'amber',
        semaphores: [
          { name: 'matchSem', value: 0, tone: 'neutral' },
          { name: 'agentSem', value: 1, tone: 'success' },
        ],
        hint: 'Smoker artık 4 satır! (Kitapta şablon olarak Smoker with tobacco verilir; sahnede matchSem ile Kibrit Reis uyanır.)',
        stageNote: 'Kibrit Reis uyanır, sarar, Ajan ziline basar, duman üfler; Parnas bitwise notu görünür.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 8 — Generalized Smokers Problem & Hint (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 8,
    eyebrow: 'Kitap Kaynağı • Sayfa 109 & 111',
    title: 'Generalized Smokers Problem & Hint',
    bookRef: 'Allen B. Downey — Sayfa 109 & 111 (4.5.4 – 4.5.5)',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Generalized Smokers problem hint
numTobacco = numPaper = numMatch = 0`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        highlightTone: 'amber',
        semaphores: [
          { name: 'isTobacco', value: 'T', tone: 'amber' },
          { name: 'isPaper', value: 'T', tone: 'amber' },
          { name: 'isMatch', value: 'T', tone: 'amber' },
        ],
        hint: 'Ya Ajan beklemezse? Masada birden fazla aynı malzeme birikir!',
        stageNote: '3 OS Garson beklemeden masaya durmadan malzeme yığar.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        highlightTone: 'danger',
        semaphores: [
          { name: 'isTobacco', value: 'T', tone: 'danger' },
          { name: 'isPaper', value: 'T', tone: 'danger' },
          { name: 'isMatch', value: 'T', tone: 'danger' },
        ],
        alertBadge: { text: 'OVERFLOW', tone: 'danger' },
        hint: "Boolean (True/False) 3 tütünü sayamaz — 2'si kaybolur!",
        stageNote: '3 boolean ampulü kıvılcımla patlar, duman tüter; Pusher ekibi panikler.',
      },
      {
        stepIndex: 2,
        highlightLines: [2],
        highlightTone: 'amber',
        semaphores: [
          { name: 'numTobacco', value: 0, tone: 'success' },
          { name: 'numPaper', value: 0, tone: 'success' },
          { name: 'numMatch', value: 0, tone: 'success' },
        ],
        hint: 'Çözüm: Tek bitlik boolean yerine tam sayı sayaçlar!',
        stageNote: 'Patlayan ampullerin yerine sayaç ikonu belirir.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 9 — Generalized Pusher A & Scoreboard Deseni (Üst Semafor Barı: AÇIK)
  // =========================================================================
  {
    index: 9,
    eyebrow: 'Kitap Kaynağı • Sayfa 113',
    title: 'Generalized Pusher A & Scoreboard Deseni',
    bookRef: 'Allen B. Downey — Sayfa 113 (4.5.6)',
    layout: 'split-code',
    showTopSemaphoreBar: true,
    code: `# Pusher A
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
mutex.signal()`,
    steps: [
      {
        stepIndex: 0,
        highlightLines: [2, 3],
        highlightTone: 'amber',
        semaphores: [
          { name: 'mutex', value: 0, tone: 'amber' },
          { name: 'numTobacco', value: 0, tone: 'neutral' },
          { name: 'numPaper', value: 2, tone: 'success' },
          { name: 'numMatch', value: 1, tone: 'success' },
        ],
        hint: "Oda Modeli (s. 113): Pusher'lar 3 uyuyan içicinin olduğu odaya tek sıra girip tabelaya bakar.",
        stageNote: "Duvarda mekanik Skor Tablosu (0 - 2 - 1), Pusher'lar Mutex kapısında tek sıra bekler.",
      },
      {
        stepIndex: 1,
        highlightLines: [4, 5, 6, 12],
        highlightTone: 'amber',
        semaphores: [
          { name: 'mutex', value: 1, tone: 'success' },
          { name: 'numTobacco', value: 0, tone: 'neutral' },
          { name: 'numPaper', value: 1, tone: 'amber' },
          { name: 'numMatch', value: 1, tone: 'neutral' },
          { name: 'matchSem', value: 1, tone: 'success' },
        ],
        hint: "Tam set tamamlanırsa masadan alır, Kibritçi'yi uyandırır — kalan 1 kağıt kaybolmaz!",
        stageNote: 'Hamamcan Tek orta kartı 2 -> 1 çevirir ve Kibritçi ziline basar.',
      },
      {
        stepIndex: 2,
        highlightLines: [10, 11, 12],
        highlightTone: 'amber',
        semaphores: [
          { name: 'numTobacco', value: 1, tone: 'amber' },
          { name: 'numPaper', value: 1, tone: 'neutral' },
          { name: 'numMatch', value: 1, tone: 'neutral' },
        ],
        hint: 'Set tamamlanmıyorsa malzemeyi masaya bırakır (numTobacco += 1) ve mutex.signal() ile çıkar.',
        stageNote: 'Eşleşme yoksa kendi sayacını +1 yapıp sessizce çıkış animasyonu.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 10 — Kapanış & 3 Altın Çıkarım (Üst Semafor Barı: GİZLİ)
  // =========================================================================
  {
    index: 10,
    eyebrow: 'Kapanış • Özet',
    title: 'Kapanış & 3 Altın Çıkarım',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    closingTagline: 'Teşekkürler & Sorular?',
    cards: [
      {
        id: 'takeaway-1',
        badge: 'Çıkarım 1',
        title: 'Ara Katman Gücü',
        body: 'OS/Agent koduna dokunmadan araya yardımcı katman koyarak güvenli senkronizasyon kur.',
        accent: 'amber',
      },
      {
        id: 'takeaway-2',
        badge: 'Çıkarım 2',
        title: "Deadlock #6'dan Kaçış",
        body: "Pusher + Mutex ile yalnızca devam edebilecek thread'i uyandır; boşuna uyanış ve kilitlenmeyi önle.",
        accent: 'danger',
      },
      {
        id: 'takeaway-3',
        badge: 'Çıkarım 3',
        title: 'Scoreboard Deseni',
        body: 'Biriken kaynakları tek bitlik boolean bayraklarla değil, tam sayı sayaçlarla yönet.',
        accent: 'success',
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Tüm 7 hamam böceği sahnede; 1. Altın Çıkarım vurgulanır.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: '2. Altın Çıkarım: Deadlock #6 kaçışı vurgulanır.',
      },
      {
        stepIndex: 2,
        highlightLines: [],
        stageNote: '3. Altın Çıkarım: Scoreboard Deseni & Teşekkürler!',
      },
    ],
  },

  // =========================================================================
  // SLAYT 11 — Sıra Sizde! Soru 1 / 3 (Kapanıştan Sonra)
  // =========================================================================
  {
    index: 11,
    eyebrow: 'Sıra Sizde! • Soru 1 / 3',
    title: 'Sıra Sizde! — Soru 1: Sinyal Sırası',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'quiz-1-q',
        badge: 'SIRA SİZDE • SORU 1',
        title: 'Neden önce agentSem.signal(), sonra smoke()?',
        body: 'Smoker kodunda makeCigarette() sonrası önce agentSem.signal(), sonra smoke() çağrılıyor. Bu iki satırın yerini değiştirsek ne olur?',
        accent: 'amber',
        highlights: ['A) Sistem Deadlock olur', 'B) Deadlock olmaz ama paralellik düşer', 'C) Hiçbir fark olmaz'],
      },
      {
        id: 'quiz-1-a',
        badge: '✓ DOĞRU CEVAP (B)',
        title: 'Paralelliği Artırmak İçin!',
        body: 'makeCigarette() bittiği anda masadaki malzemeler alınmıştır, masa boştur! Önce agentSem.signal() atarak içici sigarasını içerken Agent’ın yeni turu başlatmasını sağlarız. Yer değiştirirsek deadlock olmaz ama içici bitirene kadar sistem boşuna bekler.',
        accent: 'success',
        highlights: ['Masa boşaldığı an yeni tur başlar', 'Eşzamanlılık (Concurrency) ↑'],
        hiddenUntilActive: true,
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Soru 1 sorulur; cevap gizlidir.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'Cevap açılır; Kibrit Reis zili çalıp duman üflerken OS Garson aynı anda servise geçer.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 12 — Sıra Sizde! Soru 2 / 3
  // =========================================================================
  {
    index: 12,
    eyebrow: 'Sıra Sizde! • Soru 2 / 3',
    title: 'Sıra Sizde! — Soru 2: Mutex Olmasaydı?',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'quiz-2-q',
        badge: 'SIRA SİZDE • SORU 2',
        title: 'Pusher kodunda mutex kullanmasaydık ne olurdu?',
        body: 'Pusher A, B ve C içindeki mutex.wait() ve mutex.signal() satırlarını tamamen silsek sistem yine düzgün çalışır mı?',
        accent: 'amber',
        highlights: ['A) Daha hızlı çalışır, sorun olmaz', 'B) Aynı anda 2 içici uyanır', 'C) Race Condition & Kayıp Uyanış (Kilitlenme)'],
      },
      {
        id: 'quiz-2-a',
        badge: '✓ DOĞRU CEVAP (C)',
        title: 'Yarış Durumu ve Kayıp Uyanış!',
        body: 'Pusher A ve Pusher B aynı anda içeri girip birbirinin bayrağını False okur; ikisi de else dalına düşüp isTobacco=True ve isPaper=True bırakarak çıkar. Masada 2 malzeme olduğu halde hiçbir içici uyanmaz — sistem kilitlenir!',
        accent: 'danger',
        highlights: ['Race Condition', 'Lost Wakeup (Kayıp Uyanış)', 'mutex şarttır'],
        hiddenUntilActive: true,
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Soru 2 sorulur; cevap gizlidir.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'Cevap açılır; iki Pusher aynı anda dalıp iki ampulü yakar ama Kibrit Reis uyur.',
      },
    ],
  },

  // =========================================================================
  // SLAYT 13 — Sıra Sizde! Soru 3 / 3
  // =========================================================================
  {
    index: 13,
    eyebrow: 'Sıra Sizde! • Soru 3 / 3',
    title: 'Sıra Sizde! — Soru 3: Patil vs Parnas',
    layout: 'split-cards',
    showTopSemaphoreBar: false,
    cards: [
      {
        id: 'quiz-3-q',
        badge: 'SIRA SİZDE • SORU 3',
        title: 'Patil "çözülemez" demişti — biz nasıl çözdük?',
        body: 'Suhas Patil (1971) bu problemin semaforlarla çözülemeyeceğini kanıtlamıştı. Bizim çözümümüz Patil’in hangi kuralını aşarak çalıştı?',
        accent: 'amber',
        highlights: ['A) Agent kodunu değiştirerek', 'B) Yapay olan if / semafor dizisi yasağını kaldırarak', 'C) 4. bir içici ekleyerek'],
      },
      {
        id: 'quiz-3-a',
        badge: '✓ DOĞRU CEVAP (B)',
        title: 'Agent Korundu, Yapay Kısıt Kaldırıldı!',
        body: 'Agent’a dokunmama kuralı (OS genelliği) gerçekçidir ve korundu. Ancak Patil’in 2. kısıtı (if ve semafor dizisi yasağı) Parnas’a göre yapaydı. Pusher + Mutex + if (hatta Parnas’ın bitwise dizi indekslemesi) ile problem tam çözüldü!',
        accent: 'success',
        highlights: ['Agent = Dokunulmaz ✓', 'Pusher + Mutex + Scoreboard ✓'],
        hiddenUntilActive: true,
      },
    ],
    steps: [
      {
        stepIndex: 0,
        highlightLines: [],
        stageNote: 'Soru 3 sorulur; cevap gizlidir.',
      },
      {
        stepIndex: 1,
        highlightLines: [],
        stageNote: 'Cevap açılır; yapay kısıt kırılır, Hamamcan Tek çözümü kutlar.',
      },
    ],
  },
];
