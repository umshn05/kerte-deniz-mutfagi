/*
 * KERTE — başlangıç verisi (seed)
 * ---------------------------------------------------------------
 * Bu dosya sitenin "veritabanı"dır. Her dizi ileride bir veritabanı
 * tablosuna karşılık gelir (urunler, baliklar, duyurular ...).
 * Sayfalar bu veriyi doğrudan okumaz; js/veri.js katmanı üzerinden okur.
 * Admin panelinde yapılan değişiklikler localStorage'a yazılır ve
 * bu dosyadaki varsayılanların üzerine geçer.
 * 2. dönemde yalnızca js/veri.js değiştirilip gerçek bir API'ye bağlanacak.
 */
window.KERTE_SEED = {
  surum: 6,

  /* ---------- Site ayarları (footer, iletişim, harita) ---------- */
  ayarlar: {
    ad: "Kerte",
    altAd: "Deniz Mutfağı",
    slogan: "Kerpe koyunda, sabah teknesinden gelen balığı akşam sofranıza getiren deniz mutfağı.",
    kisaTanitim: "Kerte, Kandıra'nın Kerpe koyunda, yalnızca mevsiminde ve yerel teknelerden alınan balıkla çalışan bir deniz mutfağıdır.",
    adres: "Kerpe Mahallesi, Liman Yolu No: 12, 41600 Kandıra / Kocaeli",
    telefon: "+90 262 555 41 12",
    whatsapp: "+90 532 555 41 12",
    eposta: "merhaba@kertedenizmutfagi.com.tr",
    musteriIliskileri: { ad: "Selin Karaca", unvan: "Müşteri İlişkileri Temsilcisi", eposta: "musteri@kertedenizmutfagi.com.tr" },
    calisma: [
      { gun: "Salı – Perşembe", saat: "17:00 – 23:30" },
      { gun: "Cuma – Pazar", saat: "12:30 – 00:00" },
      { gun: "Pazartesi", saat: "Kapalı (tekneler de dinlenir)" }
    ],
    sosyal: {
      instagram: "https://www.instagram.com/",
      facebook: "https://www.facebook.com/",
      x: "https://x.com/",
      youtube: "https://www.youtube.com/"
    },
    harita: { enlem: 41.1618, boylam: 30.1965, yakinlik: 15 },
    tasarimci: { ad: "Umut Şahin", no: "231307091", bolum: "KOÜ Teknoloji Fakültesi, Bilişim Sistemleri Mühendisliği", ders: "TBL303 Web Tasarımı, 2026–2027 Güz" }
  },

  /* ---------- Menü kategorileri (Menümüz alt menüleri) ---------- */
  kategoriler: [
    { id: "soguk-mezeler", ad: "Soğuk Mezeler", sayfa: "menu-soguk-mezeler.html", sira: 1,
      aciklama: "Sabah tezgâhından ayrılan balığın tuzla, limonla ve zeytinyağıyla tanıştığı ilk tabaklar." },
    { id: "ara-sicaklar", ad: "Ara Sıcaklar", sayfa: "menu-ara-sicaklar.html", sira: 2,
      aciklama: "Ateşe kısa süre dokunan, sofrayı ana yemeğe hazırlayan sıcak tabaklar." },
    { id: "izgara-firin", ad: "Izgara & Fırın", sayfa: "menu-izgara-firin.html", sira: 3,
      aciklama: "Günün balığı: kömür ateşinde, tuz kabuğunda ya da tavada, mevsimine göre." },
    { id: "tatlilar", ad: "Tatlılar", sayfa: "menu-tatlilar.html", sira: 4,
      aciklama: "Balıktan sonra ağzı yormayan, Karadeniz bahçelerinden gelen tatlılar." }
  ],

  /* ---------- Ürünler (menü tabakları) ----------
   * katmanlar: "katmanlara ayrılan tabak" animasyonu için, ÜSTTEN ALTA sıralı.
   * tip: js/tabak.js içindeki çizim türü; renk: isteğe bağlı ton.
   */
  urunler: [
    /* --- Soğuk mezeler --- */
    { id: "levrek-marin", kategori: "soguk-mezeler", ad: "Levrek Marin", fiyat: 420, porsiyon: "120 g",
      kisa: "Kâğıt inceliğinde levrek, limon kabuğu ve kapari.",
      aciklama: "Günün doğal levreği kılçıkları tek tek alınarak kâğıt inceliğinde dilimlenir, limon suyu ve deniz tuzuyla on iki saat dinlendirilir. Servisten hemen önce soğuk sıkım zeytinyağı, kapari ve dereotu eklenir.",
      ozellikler: ["Çiğ balık, asitle pişirilmiş", "Glutensiz", "12 saat marine"], alerjen: ["Balık"], balik: "levrek",
      foto: ["levrek-marin"], katmanlar: [
        { tip: "ot", renk: "#5f8f4e", etiket: "Dereotu", not: "taze, elde koparılmış" },
        { tip: "tane", renk: "#6d7f3a", etiket: "Kapari", not: "tuzda dinlenmiş" },
        { tip: "limon", etiket: "Limon kabuğu", not: "rendelenmiş" },
        { tip: "dilim", renk: "#f1d9cf", etiket: "Levrek", not: "ince dilim, marine" },
        { tip: "sos", renk: "#c9b54a", etiket: "Zeytinyağı", not: "soğuk sıkım, Edremit" }
      ] },
    { id: "lakerda", kategori: "soguk-mezeler", ad: "Lakerda", fiyat: 460, porsiyon: "4 dilim",
      kisa: "Eylül palamudu, tuzda kırk gün; kırmızı soğanla.",
      aciklama: "Eylülde iri palamutlar dilimlenip kaba tuzda kırk gün bekletilir. Lakerdayı kırmızı soğan halkaları, karabiber ve bol zeytinyağıyla, yanında bir dilim limonla sunuyoruz.",
      ozellikler: ["Ev yapımı tuzlama", "40 gün olgunlaştırma"], alerjen: ["Balık"], balik: "palamut",
      foto: ["lakerda"], katmanlar: [
        { tip: "ot", renk: "#4f7f45", etiket: "Roka", not: "yaprakları ayıklanmış" },
        { tip: "halka", renk: "#9b4a7a", etiket: "Kırmızı soğan", not: "ince halka" },
        { tip: "dilim", renk: "#b8574e", etiket: "Lakerda", not: "palamut, tuzda 40 gün" },
        { tip: "sos", renk: "#c9b54a", etiket: "Zeytinyağı", not: "bol" }
      ] },
    { id: "fava", kategori: "soguk-mezeler", ad: "Fava", fiyat: 320, porsiyon: "180 g",
      kisa: "Kuru bakla, zeytinyağı, dereotu ve kırmızı soğan.",
      aciklama: "Bir gece suda bekleyen kuru bakla, soğan ve zeytinyağıyla kısık ateşte pişirilir, ezilir ve soğuyunca kalıba dökülür. Dereotu, ince doğranmış kırmızı soğan ve zeytinyağıyla gelir.",
      ozellikler: ["Vegan", "Glutensiz"], alerjen: [], balik: null,
      foto: ["fava"], katmanlar: [
        { tip: "ot", renk: "#5f8f4e", etiket: "Dereotu", not: "" },
        { tip: "tane", renk: "#9b4a7a", etiket: "Kırmızı soğan", not: "ince kıyım" },
        { tip: "pure", renk: "#e6cf6e", etiket: "Fava", not: "kuru bakla püresi" },
        { tip: "sos", renk: "#c9b54a", etiket: "Zeytinyağı", not: "" }
      ] },
    { id: "deniz-borulcesi", kategori: "soguk-mezeler", ad: "Deniz Börülcesi", fiyat: 340, porsiyon: "150 g",
      kisa: "Kıyıdan toplanan börülce, sarımsak ve limon.",
      aciklama: "Haziranla eylül arasında tuzlu kıyılarda yetişen deniz börülcesi haşlanır, liflerinden ayıklanır. Sarımsaklı zeytinyağı ve taze limonla sade bir meze olur.",
      ozellikler: ["Vegan", "Mevsimlik"], alerjen: [], balik: null,
      foto: ["deniz-borulcesi"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "taze sıkım" },
        { tip: "tane", renk: "#efe6c8", etiket: "Sarımsak", not: "ince dilim" },
        { tip: "cubuk", renk: "#4f8a4a", etiket: "Deniz börülcesi", not: "haşlanmış, ayıklanmış" },
        { tip: "sos", renk: "#c9b54a", etiket: "Zeytinyağı", not: "" }
      ] },

    /* --- Ara sıcaklar --- */
    { id: "ahtapot-izgara", kategori: "ara-sicaklar", ad: "Ahtapot Izgara", fiyat: 780, porsiyon: "1 kol, 220 g",
      kisa: "Kömürde ahtapot kolu, fava yatağında.",
      aciklama: "Ahtapot önce kendi suyunda yumuşayana kadar pişirilir, sonra kömür ateşinde kabuğu çıtırlaşana kadar ızgaralanır. Sıcak fava yatağında, maydanoz ve kekik yağıyla gelir.",
      ozellikler: ["Kömür ateşi", "Glutensiz"], alerjen: ["Yumuşakça"], balik: "ahtapot",
      foto: ["ahtapot-1", "ahtapot-2"], katmanlar: [
        { tip: "ot", renk: "#4f7f45", etiket: "Maydanoz", not: "" },
        { tip: "ahtapot", etiket: "Ahtapot", not: "kömürde ızgara" },
        { tip: "sos", renk: "#8a9a3e", etiket: "Kekik yağı", not: "" },
        { tip: "pure", renk: "#e6cf6e", etiket: "Fava", not: "sıcak yatak" }
      ] },
    { id: "kalamar-tava", kategori: "ara-sicaklar", ad: "Kalamar Tava", fiyat: 620, porsiyon: "200 g",
      kisa: "Çıtır kalamar halkaları, cevizli tarator.",
      aciklama: "Taze kalamar halka halka doğranır, hafif bir hamura bulanıp yüksek ısıda kısa sürede kızartılır. Yanında cevizli tarator ve limon gelir.",
      ozellikler: ["Taze, dondurulmamış"], alerjen: ["Yumuşakça", "Gluten", "Ceviz"], balik: "kalamar",
      foto: ["kalamar-1", "kalamar-2"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "ot", renk: "#4f7f45", etiket: "Roka", not: "" },
        { tip: "halka", renk: "#e0b25a", etiket: "Kalamar", not: "çıtır halkalar" },
        { tip: "sos", renk: "#efe3c2", etiket: "Tarator", not: "cevizli, sarımsaklı" }
      ] },
    { id: "karides-tava", kategori: "ara-sicaklar", ad: "Karides Tava", fiyat: 690, porsiyon: "8 adet",
      kisa: "Tereyağında karides, sarımsak ve pul biber.",
      aciklama: "İri karidesler kabukları soyulup kuyrukları bırakılarak tereyağında kısa sürede pişirilir. Sarımsak, pul biber ve limonla tamamlanır; sosunu ekmeğe banmak serbesttir.",
      ozellikler: ["Kuyruklu iri karides"], alerjen: ["Kabuklu", "Süt"], balik: null,
      foto: ["karides-1", "karides-2"], katmanlar: [
        { tip: "ot", renk: "#4f7f45", etiket: "Maydanoz", not: "" },
        { tip: "karides", etiket: "Karides", not: "8 adet, tereyağında" },
        { tip: "tane", renk: "#b8402e", etiket: "Pul biber", not: "Maraş" },
        { tip: "sos", renk: "#e2a83c", etiket: "Sarımsaklı tereyağı", not: "" }
      ] },
    { id: "hamsi-tava", kategori: "ara-sicaklar", ad: "Hamsi Tava", fiyat: 540, porsiyon: "250 g",
      kisa: "Mısır ununda Karadeniz hamsisi, soğan ve roka.",
      aciklama: "Kasımdan şubata kadar tezgâha gelen hamsi, temizlenip mısır ununa bulanır ve yelpaze dizilerek tavada çevrilir. Roka, soğan ve limonla, sıcak sıcak.",
      ozellikler: ["Mevsimlik: Kasım – Şubat"], alerjen: ["Balık"], balik: "hamsi",
      foto: ["hamsi-tava-2", "hamsi-tava"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "salata", etiket: "Soğan & roka", not: "" },
        { tip: "kucukbalik", renk: "#c98f3a", etiket: "Hamsi", not: "mısır ununda" },
        { tip: "tane", renk: "#e8c25a", etiket: "Mısır unu", not: "iri öğütülmüş" }
      ] },

    /* --- Izgara & fırın --- */
    { id: "kozde-lufer", kategori: "izgara-firin", ad: "Közde Lüfer", fiyat: 1450, porsiyon: "1 adet, ~450 g",
      kisa: "Kömür ateşinde lüfer; defne, deniz tuzu ve limon.",
      aciklama: "Eylülden aralığa kadar göç yolundaki lüfer, yalnızca yasal boyun üstündeyse menümüze girer. Bütün olarak, defne yaprağı ve deniz tuzuyla kömür ateşinde pişirilir; roka-soğan salatası ve limonla servis edilir.",
      ozellikler: ["Bütün balık", "Yalnızca mevsiminde", "Yasal boy kontrolü"], alerjen: ["Balık"], balik: "lufer",
      foto: ["lufer-kozde", "lufer-izgara"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "salata", etiket: "Roka & soğan", not: "sumaklı" },
        { tip: "butunbalik", renk: "#6f8a9a", etiket: "Lüfer", not: "kömür ateşinde" },
        { tip: "ot", renk: "#5d7a3a", etiket: "Defne", not: "ateşe atılan yapraklar" },
        { tip: "tane", renk: "#f2f2ee", etiket: "Deniz tuzu", not: "iri taneli" }
      ] },
    { id: "kalkan-tava", kategori: "izgara-firin", ad: "Panelenmiş Kalkan", fiyat: 1850, porsiyon: "2 dilim, ~400 g",
      kisa: "Karadeniz kalkanı, mısır unlu pane, mevsim salatası.",
      aciklama: "Kalkan, kılçığıyla birlikte kalın dilimlere ayrılır. Un, mısır unu ve galeta ununu baharatla karıştırdığımız harca bulanıp tavada altın rengi alana kadar kızartılır. Roka, domates, salatalık ve soğandan bir salata ile limon eşlik eder.",
      ozellikler: ["Dilim, kılçıklı", "Mevsimlik: Aralık – Mart"], alerjen: ["Balık", "Gluten"], balik: "kalkan",
      foto: ["kalkan-tava"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "ot", renk: "#4f7f45", etiket: "Maydanoz", not: "" },
        { tip: "salata", etiket: "Salata", not: "roka, domates, salatalık, soğan" },
        { tip: "pane", etiket: "Pane harcı", not: "un, mısır unu, galeta unu, baharat" },
        { tip: "biftek", renk: "#efe3d6", etiket: "Kalkan", not: "kalın dilim" },
        { tip: "tane", renk: "#c9a24a", etiket: "Baharatlar", not: "tuz, karabiber, limon kabuğu" }
      ] },
    { id: "tuzda-levrek", kategori: "izgara-firin", ad: "Tuzda Levrek", fiyat: 1380, porsiyon: "1 adet, 2 kişilik",
      kisa: "Tuz kabuğunda fırınlanmış levrek, masada açılır.",
      aciklama: "Bütün levrek, yumurta akıyla karıştırılmış deniz tuzundan bir kabuğa sarılıp fırınlanır. Kabuk masada kırılır; balık kendi buharında, nemini kaybetmeden pişmiş olur. Biberiye ve limonla.",
      ozellikler: ["Masada servis", "2 kişilik", "Glutensiz"], alerjen: ["Balık", "Yumurta"], balik: "levrek",
      foto: ["tuzda-levrek", "levrek-tezgah"], katmanlar: [
        { tip: "ot", renk: "#567a4a", etiket: "Biberiye", not: "" },
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "kabuk", renk: "#efece4", etiket: "Tuz kabuğu", not: "deniz tuzu ve yumurta akı" },
        { tip: "butunbalik", renk: "#9aa8ad", etiket: "Levrek", not: "kendi buharında" }
      ] },
    { id: "palamut-bugulama", kategori: "izgara-firin", ad: "Palamut Buğulama", fiyat: 1150, porsiyon: "2 dilim",
      kisa: "Domates, biber ve soğanla kendi suyunda palamut.",
      aciklama: "Palamut dilimleri domates, sivri biber ve soğan yatağına dizilir, kapağı kapalı tencerede kendi suyuyla buğulanır. Sonbaharın en sade, en Karadenizli tabağı.",
      ozellikler: ["Mevsimlik: Eylül – Kasım", "Glutensiz"], alerjen: ["Balık"], balik: "palamut",
      foto: ["palamut-bugulama"], katmanlar: [
        { tip: "ot", renk: "#4f7f45", etiket: "Maydanoz", not: "" },
        { tip: "biftek", renk: "#b9706a", etiket: "Palamut", not: "iki kalın dilim" },
        { tip: "kup", renk: "#c94a3a", etiket: "Domates", not: "" },
        { tip: "halka", renk: "#6f9a46", etiket: "Sivri biber", not: "" },
        { tip: "sos", renk: "#c2553f", etiket: "Buğulama suyu", not: "" }
      ] },
    { id: "barbun-tava", kategori: "izgara-firin", ad: "Barbun Tava", fiyat: 980, porsiyon: "6 – 8 adet",
      kisa: "Kızgın tavada barbun, roka ve limon.",
      aciklama: "Kumlu diplerin balığı barbun, pullarından arındırılıp hafifçe una bulanır ve kızgın tavada çıtırlaşana kadar pişirilir. Roka ve limondan başka bir şeye ihtiyaç duymaz.",
      ozellikler: ["Küçük, bütün balık"], alerjen: ["Balık", "Gluten"], balik: "barbun",
      foto: ["barbun-tava"], katmanlar: [
        { tip: "limon", etiket: "Limon", not: "" },
        { tip: "ot", renk: "#4f7f45", etiket: "Roka", not: "" },
        { tip: "kucukbalik", renk: "#c9604a", etiket: "Barbun", not: "çıtır" },
        { tip: "tane", renk: "#e8d9b0", etiket: "Un", not: "hafif" }
      ] },

    /* --- Tatlılar --- */
    { id: "kabak-tatlisi", kategori: "tatlilar", ad: "Kabak Tatlısı", fiyat: 340, porsiyon: "2 dilim",
      kisa: "Fırın kabağı, tahin, ceviz ve kaymak.",
      aciklama: "Bal kabağı şekerle kendi suyunu salana kadar bekletilir, ağır ateşte pişirilir. Tahin, iri dövülmüş ceviz ve bir kaşık kaymakla gelir.",
      ozellikler: ["Mevsimlik: Ekim – Şubat", "Vejetaryen"], alerjen: ["Susam", "Ceviz", "Süt"], balik: null,
      foto: ["kabak-tatlisi"], katmanlar: [
        { tip: "krema", renk: "#f6f0e0", etiket: "Kaymak", not: "" },
        { tip: "tane", renk: "#8a5a32", etiket: "Ceviz", not: "iri dövülmüş" },
        { tip: "sos", renk: "#b88a4a", etiket: "Tahin", not: "" },
        { tip: "kup", renk: "#e07a2a", etiket: "Kabak", not: "ağır ateşte" }
      ] },
    { id: "irmik-helvasi", kategori: "tatlilar", ad: "İrmik Helvası", fiyat: 310, porsiyon: "1 kase",
      kisa: "Tereyağında kavrulmuş irmik, dondurmayla.",
      aciklama: "İrmik tereyağında ve çam fıstığıyla sabırla kavrulur, sütlü şerbetle demlenir. Sıcak helvanın yanında sade dondurma, yani soğukla sıcağın buluşması.",
      ozellikler: ["Sıcak servis", "Vejetaryen"], alerjen: ["Gluten", "Süt"], balik: null,
      foto: ["irmik-helvasi"], katmanlar: [
        { tip: "krema", renk: "#fbf6ea", etiket: "Sade dondurma", not: "" },
        { tip: "tane", renk: "#e9d6a8", etiket: "Çam fıstığı", not: "kavrulmuş" },
        { tip: "pure", renk: "#d9a85a", etiket: "İrmik helvası", not: "sütlü şerbetle" }
      ] },
    { id: "ayva-tatlisi", kategori: "tatlilar", ad: "Ayva Tatlısı", fiyat: 360, porsiyon: "yarım ayva",
      kisa: "Karanfilli şerbette ayva, kaymak ve antep fıstığı.",
      aciklama: "Ayva yarıları çekirdekleriyle birlikte karanfilli şerbette, kendi pektiniyle yakut rengini alana kadar pişirilir. Kaymak ve antep fıstığıyla.",
      ozellikler: ["Mevsimlik: Ekim – Ocak", "Vejetaryen"], alerjen: ["Süt", "Antep fıstığı"], balik: null,
      foto: ["ayva-tatlisi"], katmanlar: [
        { tip: "tane", renk: "#7fa04a", etiket: "Antep fıstığı", not: "" },
        { tip: "krema", renk: "#f6f0e0", etiket: "Kaymak", not: "" },
        { tip: "yarim", renk: "#b8432f", etiket: "Ayva", not: "karanfilli şerbette" },
        { tip: "sos", renk: "#8f2a22", etiket: "Şerbet", not: "" }
      ] }
  ],

  /* ---------- Ana sayfa slider'ı (ürün tanıtımı) ---------- */
  slider: [
    { id: 1, urun: "kozde-lufer", baslik: "Közde Lüfer", altMetin: "Eylülden aralığa, göç yolundaki lüfer kömür ateşinde.", foto: "lufer-kozde", sira: 1, aktif: true },
    { id: 2, urun: "ahtapot-izgara", baslik: "Ahtapot Izgara", altMetin: "Kendi suyunda yumuşar, kömürde çıtırlaşır.", foto: "ahtapot-1", sira: 2, aktif: true },
    { id: 3, urun: "kalamar-tava", baslik: "Kalamar Tava", altMetin: "Taze kalamar, cevizli taratorla.", foto: "kalamar-2", sira: 3, aktif: true },
    { id: 4, urun: "karides-tava", baslik: "Karides Tava", altMetin: "Sarımsaklı tereyağı, Maraş biberi, limon.", foto: "karides-1", sira: 4, aktif: true },
    { id: 5, urun: "hamsi-tava", baslik: "Hamsi Tava", altMetin: "Kasımla birlikte Karadeniz'in gümüşü sofrada.", foto: "hamsi-tava-2", sira: 5, aktif: true }
  ],

  /* ---------- Balık rehberi ----------
   * grup: yuzey | kiyi | dip | yumusakca   (derinlik sahnesi bu sırayla iner)
   * aylar: 12 değer, 0 = yok/yasak, 1 = bulunur, 2 = en lezzetli dönemi
   */
  baliklar: [
    { id: "hamsi", ad: "Hamsi", foto: "balik/hamsi", latince: "Engraulis encrasicolus", grup: "yuzey", derinlik: "0 – 50 m", sekil: "ince", renk: "#7d97a6",
      aylar: [2,2,1,1,0,0,0,0,1,1,2,2], yag: "Yüksek", tat: "Yoğun, iyotlu", doku: "Yumuşak, ince kılçıklı",
      pisirme: ["Tava", "Buğulama", "Pilav", "Kuşu"],
      bilgi: "Karadeniz'in sembol balığı. Sonbaharda büyük sürüler halinde Karadeniz'in güneyine iner; kış ortasında yağ oranı en yüksek düzeye çıkar. Türkiye'de avlanan balığın büyük bölümü hamsidir.",
      secim: "Gözü parlak ve şiş, sırtı koyu mavi-yeşil, karnı sağlam olmalı. Karnı dağılmışsa bayattır.",
      sorumlu: "Ticari av sezonu sonbaharda açılır, ilkbaharda kapanır. Küçük boy hamsi tezgâha geliyorsa sezon sonuna yaklaşılmıştır." },
    { id: "lufer", ad: "Lüfer", foto: "balik/lufer", latince: "Pomatomus saltatrix", grup: "yuzey", derinlik: "0 – 40 m", sekil: "uzun", renk: "#6f8a9a",
      aylar: [0,0,0,0,0,0,0,1,2,2,2,1], yag: "Orta – yüksek", tat: "Belirgin, hafif tatlı", doku: "Sıkı, iri lifli",
      pisirme: ["Izgara", "Közde", "Buğulama"],
      bilgi: "Karadeniz'den Marmara'ya ve Ege'ye göç eden, avcı bir balık. Boyuna göre çinekop, sarıkanat, lüfer ve kofana adlarını alır. İstanbul'un ve Karadeniz kıyılarının en sevilen sonbahar balığıdır.",
      secim: "Solungaçlar kan kırmızısı, gözler berrak olmalı. Ete parmakla bastırınca hemen geri gelmeli.",
      sorumlu: "Yasal avlanma boyunun altındaki lüferler (çinekop) üreme fırsatı bulamadan tükenir. Kerte, yasal boyun altındaki lüferi satın almaz." },
    { id: "palamut", ad: "Palamut", foto: "balik/palamut", latince: "Sarda sarda", grup: "yuzey", derinlik: "0 – 80 m", sekil: "uzun", renk: "#58707e",
      aylar: [0,0,0,0,0,0,0,1,2,2,1,0], yag: "Orta", tat: "Dolgun, hafif ekşimsi", doku: "Koyu, etli",
      pisirme: ["Buğulama", "Izgara", "Lakerda"],
      bilgi: "Uskumrugiller ailesinden, sırtında koyu eğik çizgiler taşıyan hızlı bir göçmen. Ağustos sonunda Karadeniz'den çıkışa geçer; boyuna göre vonoz, çingene palamudu, palamut ve torik diye anılır.",
      secim: "Sırt çizgileri net, karın gümüş ve parlak olmalı. Eti kesildiğinde koyu kırmızı ve nemli görünmeli.",
      sorumlu: "Çok küçük boydaki vonozlar yerine eylül ortasından itibaren iri palamut tercih ediyoruz." },
    { id: "istavrit", ad: "İstavrit", foto: "balik/istavrit", latince: "Trachurus mediterraneus", grup: "yuzey", derinlik: "0 – 100 m", sekil: "ince", renk: "#8ea2ac",
      aylar: [2,1,1,0,0,0,0,0,1,2,2,2], yag: "Orta", tat: "Hafif, tatlımsı", doku: "Sıkı",
      pisirme: ["Tava", "Izgara", "Pilaki"],
      bilgi: "Yan çizgisi boyunca dizilen sert pullarıyla tanınır. Sürüler halinde yaşar ve hamsiyle birlikte Karadeniz'in en çok avlanan balıklarındandır.",
      secim: "Yan çizgisindeki pullar parlak, karın gergin olmalı.",
      sorumlu: "Bol bulunan, ekonomik ve sürdürülebilir bir tercih." },
    { id: "levrek", ad: "Levrek", foto: "balik/levrek", latince: "Dicentrarchus labrax", grup: "kiyi", derinlik: "0 – 30 m", sekil: "dolgun", renk: "#9aa8ad",
      aylar: [2,2,1,0,0,0,0,0,0,1,2,2], yag: "Düşük – orta", tat: "Narin, temiz", doku: "Beyaz, yaprak yaprak",
      pisirme: ["Tuzda", "Izgara", "Marin", "Buğulama"],
      bilgi: "Haliç ağızlarını, kayalık kıyıları ve dalgalı suları sever. Menülerde gördüğümüz levreğin çoğu çiftlik balığıdır; doğal levrek kışın daha sık yakalanır ve eti daha sıkıdır.",
      secim: "Doğal levreğin sırtı daha koyu, gövdesi daha ince ve kuyruğu daha geniştir.",
      sorumlu: "Kışın doğal levrek, diğer aylarda izlenebilir çiftliklerden sertifikalı levrek kullanıyoruz." },
    { id: "cipura", ad: "Çipura", foto: "balik/cipura", latince: "Sparus aurata", grup: "kiyi", derinlik: "0 – 30 m", sekil: "dolgun", renk: "#a9b4b0",
      aylar: [1,1,0,0,0,0,0,1,2,2,2,1], yag: "Düşük – orta", tat: "Tatlı, yumuşak", doku: "Sıkı, beyaz",
      pisirme: ["Izgara", "Fırın", "Tuzda"],
      bilgi: "İki gözü arasındaki altın renkli bant ona Latince adını (aurata: altınlı) verir. Kıyıya yakın, kumlu ve otlu diplerde yaşar.",
      secim: "Alnındaki altın bant belirgin, pullar sıkı yapışık olmalı.",
      sorumlu: "Sonbaharda doğal çipura, diğer dönemlerde sertifikalı çiftlik çipurası." },
    { id: "kefal", ad: "Kefal", foto: "balik/kefal", latince: "Mugil cephalus", grup: "kiyi", derinlik: "0 – 20 m", sekil: "uzun", renk: "#8f9c94",
      aylar: [1,1,0,0,0,0,0,0,1,2,2,2], yag: "Orta", tat: "Belirgin", doku: "Yumuşak",
      pisirme: ["Pilaki", "Izgara", "Fırın"],
      bilgi: "Kıyıların ve tatlı su ağızlarının dayanıklı balığı. Yumurtası kurutulup balmumuna batırılarak havyar (tarama) yapılır.",
      secim: "Temiz, akıntılı sulardan avlananı tercih edilmeli; karın içi zarı koyu değil açık renk olmalı.",
      sorumlu: "Yalnızca güvendiğimiz Karadeniz kıyı avcılarından alıyoruz." },
    { id: "barbun", ad: "Barbun", foto: "balik/barbun", latince: "Mullus barbatus", grup: "dip", derinlik: "10 – 100 m", sekil: "kisa", renk: "#c9604a",
      aylar: [1,0,0,0,1,1,1,2,2,2,1,1], yag: "Orta", tat: "Tatlı, karidesimsi", doku: "İnce, narin",
      pisirme: ["Tava", "Izgara"],
      bilgi: "Çenesinin altındaki iki bıyıkla kumu yoklayarak beslenir. Kırmızı rengi pişince daha da canlanır; tekir onun kayalık diplerde yaşayan, çizgili akrabasıdır.",
      secim: "Rengi canlı kırmızı-pembe, pulları yerinde olmalı. Solgun barbun bekletilmiştir.",
      sorumlu: "Avlanma boyunun altındaki küçük barbunları menüye almıyoruz." },
    { id: "mezgit", ad: "Mezgit", foto: "balik/mezgit", latince: "Merlangius merlangus", grup: "dip", derinlik: "30 – 100 m", sekil: "uzun", renk: "#b3b8ad",
      aylar: [2,2,2,1,0,0,0,0,0,1,2,2], yag: "Düşük", tat: "Hafif", doku: "Çok yumuşak, beyaz",
      pisirme: ["Tava", "Buğulama", "Köfte"],
      bilgi: "Karadeniz'in soğuk derin sularını seven, eti çok yumuşak bir balık. Kışın kıyıya yaklaşır ve tezgâhları doldurur.",
      secim: "Eti çabuk yumuşadığı için aynı gün tüketilmeli; gözleri bulanıksa alınmamalı.",
      sorumlu: "Kış ayları boyunca bol ve ekonomik bir seçenek." },
    { id: "kalkan", ad: "Kalkan", foto: "balik/kalkan", latince: "Scophthalmus maximus", grup: "dip", derinlik: "20 – 100 m", sekil: "yassi", renk: "#8a7e6a",
      aylar: [2,2,2,1,0,0,0,0,0,1,1,2], yag: "Orta", tat: "Zengin, tatlı", doku: "Sıkı, kalın, beyaz",
      pisirme: ["Tava", "Izgara", "Buğulama"],
      bilgi: "Kumlu dipte yan yatarak yaşayan yassı balık. Gözleri vücudunun tek yanındadır; üst yüzeyindeki kemik düğmelerle (kalkan) tanınır. Karadeniz'in en değerli balıklarındandır.",
      secim: "Beyaz alt yüzü parlak ve kaygan, eti kalın olmalı. Sırt düğmeleri belirgin olmalı.",
      sorumlu: "İlkbaharda üreme dönemi nedeniyle kalkan avı yasaktır; bu dönemde menümüzde kalkan bulunmaz." },
    { id: "dil", ad: "Dil", foto: "balik/dil", latince: "Solea solea", grup: "dip", derinlik: "10 – 70 m", sekil: "yassi", renk: "#9b8a72",
      aylar: [2,2,1,1,0,0,0,0,1,1,2,2], yag: "Düşük", tat: "Çok narin", doku: "İnce, ipeksi",
      pisirme: ["Tava", "Tereyağında"],
      bilgi: "Kuma gömülerek saklanan, uzun ve yassı bir balık. Narin eti nedeniyle Avrupa mutfaklarında da çok değerlidir.",
      secim: "Derisi koyu ve ıslak görünmeli, gövdesi esnemeden sağlam kalmalı.",
      sorumlu: "Küçük boyları tercih etmiyoruz; tezgâhta az bulunduğunda menüde de az bulunur." },
    { id: "ahtapot", ad: "Ahtapot", foto: "balik/ahtapot", latince: "Octopus vulgaris", grup: "yumusakca", derinlik: "0 – 100 m", sekil: "ahtapot", renk: "#8f5a6a",
      aylar: [1,1,1,1,1,0,0,0,1,2,2,2], yag: "Çok düşük", tat: "Hafif tuzlu, deniz", doku: "Sıkı, doğru pişince yumuşak",
      pisirme: ["Izgara", "Salata", "Güveç"],
      bilgi: "Sekiz kollu, son derece zeki bir yumuşakça. Kayalık kovuklarda yaşar, rengini ve dokusunu ortama göre değiştirebilir.",
      secim: "Kolları dolgun, vantuzları sağlam olmalı; hoş bir deniz kokusu dışında koku olmamalı.",
      sorumlu: "Yalnızca kıyı balıkçılarının pinterle (sepet tuzak) yakaladığı ahtapotları kullanıyoruz." },
    { id: "kalamar", ad: "Kalamar", foto: "balik/kalamar", latince: "Loligo vulgaris", grup: "yumusakca", derinlik: "20 – 200 m", sekil: "kalamar", renk: "#c9a7a0",
      aylar: [2,2,1,1,0,0,0,0,1,1,2,2], yag: "Düşük", tat: "Tatlımsı", doku: "Elastik, ince",
      pisirme: ["Tava", "Izgara", "Dolma"],
      bilgi: "Mürekkep kesesi ve şeffaf iç kabuğu (kalem) olan hızlı bir yumuşakça. Geceleri ışıkla avlanır.",
      secim: "Derisi parlak ve benekli, gözleri berrak olmalı. Pembeleşmiş kalamar bekletilmiştir.",
      sorumlu: "Dondurulmamış, günlük kalamar kullanıyoruz; bulamadığımız gün menüden çıkarıyoruz." }
  ],

  /* ---------- Duyurular / fırsatlar / kampanyalar ---------- */
  duyurular: [
    { id: 7, tarih: "2026-12-01", tur: "Kampanya", baslik: "Yılbaşı akşamı: yedi tabaklık deniz menüsü",
      ozet: "31 Aralık akşamı için sınırlı sayıda masa ayırıyoruz.",
      icerik: "31 Aralık akşamı Kerte'de yedi tabaklık bir deniz menüsü hazırlıyoruz: levrek marin ile başlayıp közde kalkan ve ayva tatlısıyla biten bir akşam. Masa sayısı 24 ile sınırlı; rezervasyonlar 20 Aralık'a kadar alınacak. Menünün tamamını ekteki PDF'te bulabilirsiniz.",
      gorsel: "aksam-sofrasi", ekler: [{ ad: "Yılbaşı menüsü.pdf", tur: "pdf", url: "belgeler/yilbasi-menusu.pdf" }] },
    { id: 6, tarih: "2026-11-24", tur: "Duyuru", baslik: "Hamsi geldi: kasım boyunca hamsi haftaları",
      ozet: "Hamsi tava, hamsili pilav ve hamsi buğulama kasım ve aralık boyunca menüde.",
      icerik: "Karadeniz hamsisi tezgâha bolca gelmeye başladı. Kasım ve aralık boyunca her gün hamsi tava, cuma ve cumartesi akşamları da fırında hamsili pilav sunuyoruz. Hamsili pilavı önceden sipariş etmenizi öneririz.",
      gorsel: "hamsi-tava", ekler: [] },
    { id: 5, tarih: "2026-11-10", tur: "Etkinlik", baslik: "Cuma akşamları: Kerpe'de akustik fasıl",
      ozet: "Her cuma 21:00'den itibaren kanun, ud ve klarnet.",
      icerik: "Kış boyunca her cuma akşamı 21:00'den itibaren üç kişilik akustik bir topluluk masaların arasında çalıyor. Müzik için ayrıca ücret alınmıyor; cuma akşamları için rezervasyon yaptırmanızı öneririz.",
      gorsel: "fener-masa", ekler: [{ ad: "Kış programı.jpg", tur: "resim", url: "img/foto/k/fener-masa.jpg" }] },
    { id: 4, tarih: "2026-10-15", tur: "Fırsat", baslik: "KOÜ öğrencilerine ve akademisyenlerine %15 indirim",
      ozet: "Hafta içi akşamlarında kurum kartını göstermeniz yeterli.",
      icerik: "Kocaeli Üniversitesi öğrencileri ve akademik personeli salıdan perşembeye tüm akşam menüsünde %15 indirimden yararlanabilir. Öğrenci veya personel kartınızı garsonunuza göstermeniz yeterlidir. Kampanya diğer indirimlerle birleştirilemez.",
      gorsel: "meze-sofrasi", ekler: [] },
    { id: 3, tarih: "2026-09-02", tur: "Duyuru", baslik: "Lüfer sezonu açıldı",
      ozet: "Göç yolundaki lüfer, yasal boy kontrolüyle menümüzde.",
      icerik: "Eylülün ilk haftasıyla birlikte lüfer, Karadeniz'den güneye doğru göçüne başladı. Közde lüferi yalnızca yasal avlanma boyunun üzerindeki balıklarla hazırlıyoruz; günlük miktar tekne getirisine bağlı olduğu için akşam saatlerinde tükenebilir.",
      gorsel: "lufer-izgara", ekler: [] },
    { id: 2, tarih: "2026-07-20", tur: "Duyuru", baslik: "Ekibimize katılın: komi ve servis elemanı arıyoruz",
      ozet: "Sezon için deneyimli ya da öğrenmeye hevesli arkadaşlar arıyoruz.",
      icerik: "Eylül–mayıs dönemi için komi ve servis elemanı arıyoruz. Deneyim şart değil; denizi ve misafirini seven, öğrenmeye açık arkadaşları bekliyoruz. Ekteki başvuru formunu doldurup e-posta ile gönderebilirsiniz.",
      gorsel: "sef-servis", ekler: [{ ad: "Başvuru formu.docx", tur: "word", url: "belgeler/basvuru-formu.docx" }] },
    { id: 1, tarih: "2026-04-15", tur: "Duyuru", baslik: "Kalkan av yasağı başladı",
      ozet: "Üreme dönemi boyunca kalkan menümüzde yer almayacak.",
      icerik: "Kalkanın üreme dönemi nedeniyle av yasağı başladı. Yasak süresince kalkan tabaklarımızı menüden kaldırıyoruz. Bu dönemde dil ve barbunu öneriyoruz. Denizin dinlenmesine saygı, gelecek sezonun lezzeti demek.",
      gorsel: "tezgah-balik", ekler: [] }
  ],

  /* ---------- Birimlerimiz ---------- */
  birimler: [
    { id: "mutfak", ad: "Mutfak", sayfa: "birim-mutfak.html", foto: ["sef-tabak", "sef-servis"],
      baslik: "Ateş, tuz ve zaman",
      giris: "Kerte'nin mutfağı bir ızgara ocağı, bir taş fırın ve bir soğuk mezeler tezgâhından oluşur. Altı kişilik ekip, her sabah tezgâha gelen balığa göre günün menüsünü yeniden yazar.",
      paragraflar: [
        "Şef Güneş Aydoğdu, İstanbul ve İzmir'deki balık restoranlarında geçen on beş yılın ardından 2019'da Kerte mutfağının başına geçti. Ona göre iyi bir balık tabağının sırrı, balığa ne eklediğinizden çok neyi eklemediğinizdir.",
        "Izgara ocağımızda yalnızca meşe kömürü yanar. Lakerda, tarama ve turşularımız mutfağın arkasındaki serin odada, mevsiminde hazırlanıp yıl boyu kullanılır."
      ],
      ekip: [{ ad: "Güneş Aydoğdu", rol: "Mutfak şefi" }, { ad: "Mert Yalçın", rol: "Izgara şefi" }, { ad: "Derya Uslu", rol: "Soğuk mutfak şefi" }],
      rakamlar: [{ deger: "6", etiket: "kişilik mutfak ekibi" }, { deger: "2", etiket: "kez değişen günlük menü" }, { deger: "40", etiket: "gün olgunlaşan lakerda" }] },
    { id: "tedarik", ad: "Balık Tezgâhı & Tedarik", sayfa: "birim-tedarik.html", foto: ["tekne-iskele", "tezgah-balik", "balik-vitrini"],
      baslik: "Sabah 06:00'da iskelede",
      giris: "Balığımızı toptancıdan değil, Kerpe ve Cebeci limanlarına yanaşan on dört küçük teknenin kaptanlarından alıyoruz. Tezgâh sorumlumuz her sabah iskelede, balık daha kasaya girmeden seçimini yapar.",
      paragraflar: [
        "Her balığın teknesi, avlandığı bölge ve saat bilgisi tezgâhımızda yazılıdır. Misafirlerimiz isterse tabaklarındaki balığın hangi tekneden geldiğini sorabilir.",
        "Av yasaklarına ve yasal boylara uyuyoruz; tezgâhta olmayan balık menüde de olmaz. Mevsimi dışındaki balıkları dondurulmuş olarak tutmuyoruz."
      ],
      ekip: [{ ad: "Halit Kerpeli", rol: "Kurucu, tezgâh sorumlusu" }, { ad: "Cemil Öztürk", rol: "Tedarik ve kalite" }],
      rakamlar: [{ deger: "14", etiket: "yerel tekneyle çalışıyoruz" }, { deger: "06:00", etiket: "her sabah iskelede" }, { deger: "0", etiket: "dondurulmuş balık" }] },
    { id: "davetler", ad: "Özel Davetler", sayfa: "birim-davetler.html", foto: ["davet-masa", "fener-masa", "mekan-gunbatimi"],
      baslik: "Koya bakan uzun bir masa",
      giris: "Nişan, doğum günü, iş yemeği ya da yalnızca kalabalık bir sofra: deniz kıyısındaki terasımızı ve kış bahçemizi 12 ile 80 kişilik davetlere ayırıyoruz.",
      paragraflar: [
        "Davet menüsünü mevsime göre birlikte belirliyoruz. Tadım menüsü, aile usulü paylaşımlı servis ya da kokteyl düzeni seçebilirsiniz.",
        "Davet sorumlumuz teklif hazırlamadan önce sizi mekâna davet eder; masa düzenini ve gün batımı saatini birlikte planlarız."
      ],
      ekip: [{ ad: "Nevin Kerpeli", rol: "Kurucu, davet sorumlusu" }, { ad: "Burak Tan", rol: "Salon şefi" }],
      rakamlar: [{ deger: "80", etiket: "kişiye kadar teras" }, { deger: "12", etiket: "kişilik özel oda" }, { deger: "3", etiket: "farklı servis düzeni" }] }
  ],

  /* ---------- Kurumsal sayfa metinleri ---------- */
  sayfalar: {
    hakkimizda: {
      baslik: "Bir teknenin kıyıya çıkışı",
      giris: "Kerte'nin hikâyesi 1987'de, Halit Kerpeli'nin babasından kalan altı metrelik ahşap tekneyle başladı.",
      paragraflar: [
        "Halit Reis yirmi yedi yıl boyunca Kerpe açıklarında ağ çekti. Yakaladığı balığın en iyisini her akşam iskelede, karısı Nevin'in kurduğu iki masalık sofrada pişiriyordu. Sofraya gelen konukların sayısı yıllar içinde artınca, 2014'te iskelenin hemen yanındaki eski ağ deposu restorana dönüştürüldü.",
        "Adımızı denizcilerin pusulasından aldık. Kerte, pusulada yönü gösteren otuz iki birimden biridir; \"kertesinde\" ise tam yerinde, tam kıvamında demektir. Biz de her tabağı balığın mevsimine, ateşin ve tuzun ölçüsüne göre kertesinde pişirmeye çalışıyoruz.",
        "Bugün Kerte; bir mutfak, bir balık tezgâhı ve koya bakan bir terastan oluşuyor. Halit Reis artık ağ çekmiyor, ama her sabah saat altıda yine iskelede."
      ],
      zamanCizelgesi: [
        { yil: "1987", olay: "Halit Kerpeli ilk teknesiyle Kerpe açıklarında ava çıkıyor." },
        { yil: "2005", olay: "İskelede iki masalık balık sofrası kuruluyor." },
        { yil: "2014", olay: "Eski ağ deposu Kerte'ye dönüşüyor." },
        { yil: "2019", olay: "Şef Güneş Aydoğdu mutfağın başına geçiyor." },
        { yil: "2024", olay: "14 yerel tekneyle doğrudan tedarik ağı tamamlanıyor." }
      ]
    },
    misyon: "Karadeniz'in balığını mevsiminde, yerel balıkçıdan ve yasal sınırlar içinde alarak; ateşi, tuzu ve zamanı doğru kullanan sade tabaklarla misafirlerimize sunmak.",
    vizyon: "Türkiye'nin Karadeniz kıyısında, balığın nereden ve nasıl geldiğini her misafirine anlatabilen, sorumlu balıkçılığın ve kıyı mutfağının örnek gösterilen adresi olmak.",
    degerler: [
      { baslik: "Mevsim", metin: "Denizde olmayan balık menümüzde de olmaz. Av yasaklarında tabaklarımızı değiştiririz." },
      { baslik: "Yakınlık", metin: "Balığımızın çoğunu 20 deniz mili içinden, adını bildiğimiz teknelerden alırız." },
      { baslik: "Sadelik", metin: "İyi balığın tuza, ateşe ve limona ihtiyacı vardır; gerisi süstür." },
      { baslik: "Şeffaflık", metin: "Hangi balığın hangi tekneden geldiğini sorabilirsiniz; cevabımız tezgâhta yazılıdır." }
    ]
  },

  /* ---------- Rakamlarla Kerte (grafik sayfası verisi) ---------- */
  istatistikler: {
    sayaclar: [
      { id: "tekne", deger: 14, onEk: "", sonEk: "", etiket: "Yerel tekne", aciklama: "doğrudan çalıştığımız Kerpe ve Cebeci tekneleri" },
      { id: "tur", deger: 38, onEk: "", sonEk: "", etiket: "Balık ve deniz ürünü türü", aciklama: "bir yıl boyunca menümüze giren" },
      { id: "misafir", deger: 52400, onEk: "+", sonEk: "", etiket: "Misafir", aciklama: "2025 yılında ağırladığımız" },
      { id: "ton", deger: 21, onEk: "", sonEk: " ton", etiket: "Taze balık", aciklama: "2025'te iskeleden mutfağa" },
      { id: "personel", deger: 34, onEk: "", sonEk: "", etiket: "Çalışan", aciklama: "mutfak, salon ve tezgâhta" },
      { id: "yil", deger: 12, onEk: "", sonEk: "", etiket: "Yıl", aciklama: "2014'ten bu yana Kerpe'de" }
    ],
    aylar: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
    aylikMisafir: { "2024": [2650, 2480, 2900, 3150, 3900, 4800, 5600, 5750, 4700, 3950, 3200, 3600],
                    "2025": [2880, 2700, 3150, 3420, 4250, 5100, 5980, 6150, 5050, 4300, 3500, 3920] },
    turDagilimi: { etiketler: ["Hamsi & istavrit", "Lüfer & palamut", "Levrek & çipura", "Kalkan & dil", "Barbun & mezgit", "Ahtapot & kalamar", "Diğer"],
                   degerler: [24, 19, 17, 11, 12, 10, 7] },
    mevsimTedarik: { etiketler: ["Kış", "İlkbahar", "Yaz", "Sonbahar"],
                     yuzey: [6.1, 1.2, 0.6, 4.4], kiyi: [1.6, 1.1, 1.3, 1.7], dip: [1.9, 0.4, 0.5, 0.9], yumusakca: [0.5, 0.3, 0.2, 0.6] },
    memnuniyet: { etiketler: ["Lezzet", "Tazelik", "Servis", "Atmosfer", "Fiyat / değer"], degerler: [4.8, 4.9, 4.6, 4.7, 4.2] },
    tekneMesafe: { etiketler: ["0–5 mil", "5–10 mil", "10–20 mil", "20+ mil"], degerler: [5, 4, 3, 2] }
  },

  /* ---------- Görsel kaynakları (Unsplash Lisansı) ---------- */
  gorselKaynaklari: [
    { dosya: "balik/*", fotografci: "Wikimedia Commons (CC BY / CC BY-SA)", url: "https://commons.wikimedia.org/wiki/Category:Fish" },
    { dosya: "levrek-marin", fotografci: "Flickr (CC BY)", url: "https://www.flickr.com/photos/44611202405" },
    { dosya: "lakerda", fotografci: "Wikimedia Commons (CC BY 4.0)", url: "https://commons.wikimedia.org/wiki/File:Lakerda_steaks_in_oil.jpg" },
    { dosya: "fava", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Piece_of_fava.jpg" },
    { dosya: "deniz-borulcesi", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Glasswort_salad.jpg" },
    { dosya: "hamsi-tava-2", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Hamsi_tava,_roka,_lemon_and_red_onions.jpg" },
    { dosya: "lufer-kozde", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Lufer_on_the_grill.jpg" },
    { dosya: "kalkan-tava", fotografci: "Flickr (CC BY-NC)", url: "https://www.flickr.com/photos/2508055858" },
    { dosya: "tuzda-levrek", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Tuzda_bal%C4%B1k_being_opened.jpg" },
    { dosya: "palamut-bugulama", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Palamut.jpg" },
    { dosya: "kabak-tatlisi", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Kabak_and_kaymak.jpg" },
    { dosya: "irmik-helvasi", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Irmik_helvas%C4%B1_and_dondurma.jpg" },
    { dosya: "ayva-tatlisi", fotografci: "Wikimedia Commons (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:Quince_dessert_(ayva_tatl%C4%B1s%C4%B1).jpg" },
    { dosya: "lufer-izgara", fotografci: "Alex Teixeira", url: "https://unsplash.com/photos/N8-bMqUMS8g" },
    { dosya: "levrek-tezgah", fotografci: "engin akyurt", url: "https://unsplash.com/photos/KhKK4JSrJ4g" },
    { dosya: "ahtapot-1", fotografci: "Tomi Saputra", url: "https://unsplash.com/photos/FrWT5qiCkWE" },
    { dosya: "ahtapot-2", fotografci: "Tomi Saputra", url: "https://unsplash.com/photos/5YHU5zNGkyE" },
    { dosya: "kalamar-1", fotografci: "Julia Fiander", url: "https://unsplash.com/photos/K7S_ZeCl9SI" },
    { dosya: "kalamar-2", fotografci: "Brett Wharton", url: "https://unsplash.com/photos/r-bxHPo5ico" },
    { dosya: "karides-1", fotografci: "sheri silver", url: "https://unsplash.com/photos/GfX-VoGImCk" },
    { dosya: "karides-2", fotografci: "Pim Myten", url: "https://unsplash.com/photos/Dt1e0VRRW1A" },
    { dosya: "meze-sofrasi", fotografci: "Chetanya Sharma", url: "https://unsplash.com/photos/zyeyksoJf78" },
    { dosya: "aksam-sofrasi", fotografci: "Mohammad Farooq", url: "https://unsplash.com/photos/ttqFkZVScC4" },
    { dosya: "hamsi-tava", fotografci: "Leon Bredella", url: "https://unsplash.com/photos/HEHfJSLkLnQ" },
    { dosya: "barbun-tava", fotografci: "Elena Mozhvilo", url: "https://unsplash.com/photos/EMN2Lh1DnQs" },
    { dosya: "mekan-gunbatimi", fotografci: "Romain Gal", url: "https://unsplash.com/photos/rGAoOn1p_e0" },
    { dosya: "balik-vitrini", fotografci: "Filipp Romanovski", url: "https://unsplash.com/photos/Gt-riOWFFsY" },
    { dosya: "tekne-iskele", fotografci: "Fotógrafo Samuel Cruz", url: "https://unsplash.com/photos/N0NfsNQz1sw" },
    { dosya: "tekne-acik-deniz", fotografci: "Diego Romeo", url: "https://unsplash.com/photos/uhnlMDLBBkM" },
    { dosya: "sef-tabak", fotografci: "Alfonso Betancourt", url: "https://unsplash.com/photos/q4nWGwVM2Vk" },
    { dosya: "sef-servis", fotografci: "Madeline Liu", url: "https://unsplash.com/photos/hrlBBk2ILXM" },
    { dosya: "deniz-urunleri-buz", fotografci: "Mike Bergmann", url: "https://unsplash.com/photos/tHjXXy1kk_Q" },
    { dosya: "tezgah-balik", fotografci: "engin akyurt", url: "https://unsplash.com/photos/gfcvc5vTyEM" },
    { dosya: "deniz-alacakaranlik", fotografci: "Saffu", url: "https://unsplash.com/photos/UEgo43quyCw" },
    { dosya: "gunbatimi-kiyi", fotografci: "Jonny Clow", url: "https://unsplash.com/photos/W0StUnfWtdI" },
    { dosya: "fener-masa", fotografci: "Izzudin Habib", url: "https://unsplash.com/photos/HrV__kt9im8" },
    { dosya: "davet-masa", fotografci: "Mark Chan", url: "https://unsplash.com/photos/3kSDV0-yJv4" }
  ]
};
