(function () {
  "use strict";

  const SUBPAGE_I18N = {
    tr: {
      "a11y.skip": "İçeriğe geç",
      "nav.toggleAria": "Menüyü aç/kapat",
      "nav.brandSub": "SAMSUN ÜNİVERSİTESİ",
      "nav.folio1": "Ana Sayfa",
      "nav.folio2": "Danışmanlık",
      "nav.folio3": "Hakkında",
      "nav.folio4": "Kariyer",
      "nav.folio5": "Projeler",
      "nav.folio6": "Yayınlar",
      "nav.folio7": "Dersler",
      "nav.folio8": "İletişim",
      "btn.theme": "Açık Tema",
      "btn.themeObsidian": "Koyu Tema",
      "btn.themeAria": "Görünüm Temasını Değiştir",
      "btn.langAria": "Dil Değiştir",

      "doc.title.about": "Hakkında & Akademik Biyografi — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.career": "Kariyer Kronolojisi (2006–2026) — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.projects": "Girişimler ve Projeler — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.courses": "Dersler ve Akademik Mentörlük — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.contact": "İletişim & Kurumsal Başvuru — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.cv": "Özgeçmiş & Akademik Biyografi — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.consultancy": "Üniversite-Sanayi Danışmanlık Dosyası — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",
      "doc.title.publications": "Bilimsel Yayınlar ve Tez Arşivi — Öğr. Gör. Ali Samet Ayvaz | Samsun Üniversitesi",

      "sub.backHome": "Ana Sayfaya Dön",
      "sub.printPdf": "Yazdır / PDF",
      "sub.crumbHome": "Ana Sayfa",

      "abt.crumb": "Hakkında &amp; Akademik Profil",
      "abt.kicker": "AKADEMİK MONOGRAFİ · ÖĞR. GÖR. ALİ SAMET AYVAZ",
      "abt.title": 'Saha Mühendisliğinden <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Akademik Liderliğe</span>',
      "abt.lead": "1987 yılında Samsun’da doğan İnşaat ve Ulaştırma Mühendisi Öğr. Gör. Ali Samet Ayvaz; SAMULAŞ hafif raylı sistem işletmeciliği ve Samsun Büyükşehir Belediyesi kentsel ulaşım ana planlama deneyimini Samsun Üniversitesi’nde akademik yöneticilik, teknoloji transferi ve Ar-Ge liderliği ile birleştirmektedir.",
      "abt.ctaCareer": "Kariyer Kronolojisini Gör",
      "abt.pill1": "Mühendislik Vizyonu",
      "abt.pill2": "Eğitim &amp; Dereceler",
      "abt.pill3": "İdari Görevler",
      "abt.pill4": "Uluslararası Ağlar",
      "abt.ch1Tag": "01 · AKADEMİK VİZYON VE UZMANLIK EKSENLERİ",
      "abt.ch1Title": "Saha Operasyonu, Veri Analitiği ve Kurumsal Yönetim Sentezi",
      "abt.v1Tag": "EKSEN A · RAYLI SİSTEMLER",
      "abt.v1Title": "Üstyapı Bakımı &amp; Hat Güvenliği",
      "abt.v1Desc": "1435 mm standart hat açıklığına sahip hafif raylı sistemlerde makas geometrisi, dar yarıçaplı kurplarda ray-tekerlek sürtünmesi ve yağlama sistemlerinin yaşam döngüsü maliyet-fayda optimizasyonu.",
      "abt.v1Ref": "Temel Referans: SAMULAŞ A.Ş. (2014–2019)",
      "abt.v2Tag": "EKSEN B · ULAŞIM &amp; YAPAY ZEKÂ",
      "abt.v2Title": "YSA Tabanlı Trafik Modellemesi",
      "abt.v2Desc": "Sinyalize olmayan hemzemin kavşaklarda saha verileriyle kalibre edilmiş Yapay Sinir Ağları (YSA/MLP) gecikme tahmin modelleri ve kent ölçekli ulaşım ana planı koridor tasarımları.",
      "abt.v2Ref": "Temel Referans: OMÜ Tezi &amp; Samsun Büyükşehir",
      "abt.v3Tag": "EKSEN C · SANAYİ &amp; TTO",
      "abt.v3Title": "Teknoloji Transferi &amp; Yeşil Dönüşüm",
      "abt.v3Desc": "Samsun Üniversitesi TTO bünyesinde bölge sanayicilerine proje ilerleyiş takibi, üretim kapasitesi büyütme, TÜBİTAK 1831 karbonsuzlaşma ve ileri malzeme (Ti-6Al-4V PEP) Ar-Ge liderliği.",
      "abt.v3Ref": "Temel Referans: TTO &amp; TÜBİTAK 1831 Mentörlüğü",
      "abt.ch4Tag": "04 · ULUSLARARASI ARAŞTIRMA AĞLARI",
      "abt.ch4Title": "Avrupa COST Aksiyonu &amp; Ulusal Yeşil İnovasyon",
      "abt.costDesc": "<em>Building Opportunities for Participation and Accessibility through lifelong community Mobility</em> çerçevesinde yaşam boyu kapsayıcı kentsel erişilebilirlik ve sürdürülebilir topluluk hareketliliği alanında çok uluslu Avrupa araştırma iş birliği.",
      "abt.tubitakDesc": "ÜSİMP ve TÜBİTAK 1831 kapsamında KOBİ ölçekli sanayi işletmelerinde karbon ayak izi azaltımı ve süreç dönüşümü mentörlüğü; Çekya (Brno) METAL 2026 uluslararası kongresinde Ti-6Al-4V plazma elektrolitik parlatma bildirisi.",
      "abt.nextTag": "SONRAKİ ADIM",
      "abt.nextTitle": "2006–2026 Kariyer Kronolojisi &amp; Üniversite-Sanayi Danışmanlığı",
      "abt.nextDesc": "Saha mühendisliğinden üniversite yönetimine tüm istasyonları inceleyin veya kurumsal iş birliği başlatın.",
      "abt.nextBtn1": "Kariyeri İncele",
      "abt.nextBtn2": "Danışmanlık",
      "abt.ctaCv": "Tam Özgeçmiş",
      "abt.uniSamsun": "Samsun Üniversitesi",
      "abt.gov1Time": "2026 – GÜNCEL",
      "abt.gov2Time": "2021 – GÜNCEL",
      "abt.portraitAlt": "Öğr. Gör. Ali Samet Ayvaz Portre",

      "about.edu1Time": "2018 – 2019 · DOKTORA ÇALIŞMALARI",
      "about.edu1Inst": "Ondokuz Mayıs Üniversitesi",
      "about.edu1Desc": "İnşaat Mühendisliği / Ulaştırma",
      "about.edu2Time": "2018 · YÜKSEK LİSANS (M.Sc.)",
      "about.edu2Inst": "Ondokuz Mayıs Üniversitesi",
      "about.edu2Desc": "Tez: Sinyalize olmayan kavşaklardaki trafik gecikmelerinin yapay sinir ağları ile modellenmesi",
      "about.edu3Time": "2006 – 2014 · LİSANS (B.Sc.)",
      "about.edu3Inst": "Karadeniz Teknik Üniversitesi (KTÜ)",
      "about.edu3Desc": "Mühendislik Fakültesi, İnşaat Mühendisliği",
      "about.intl1Title": "BOPALiM Çalışma Grubu Üyesi (2024 – 2026)",
      "about.intl2Title": "Yeşil İnovasyon Teknoloji Mentörlüğü",

      "cv.crumb": "Özgeçmiş &amp; Biyografi",
      "cv.kicker": "AKADEMİK MONOGRAFİ · ÖZGEÇMİŞ",
      "cv.title": 'Öğr. Gör. <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Ali Samet Ayvaz</span>',
      "cv.lead": "Samsun Üniversitesi Teknik Bilimler MYO Müdür Yardımcısı, Makine ve Metal Teknolojileri Bölüm Başkanı ve Teknoloji Transfer Ofisi araştırmacısı. Raylı sistem işletmeciliği, kentsel ulaşım ana planlaması ve yapay sinir ağları alanlarında saha ve akademiyi birleştiren kariyer dosyası.",
      "cv.print": "Yazdır / PDF Özgeçmiş",
      "cv.kvBirthLabel": "Doğum",
      "cv.kvInstLabel": "Kurum",
      "cv.kvUnitLabel": "Birim",
      "cv.kvRoleLabel": "Görev",
      "cv.kvRoleVal": "Müdür Yrd. &amp; Bölüm Bşk.",
      "cv.kvSpecLabel": "Uzmanlık",
      "cv.kvSpecVal": "Raylı Sistemler &amp; Ulaşım",
      "cv.ch1Tag": "02 · AKADEMİK FORMASYON",
      "cv.ch1Title": "Eğitim Geçmişi ve Dereceler",
      "cv.edu1Note": "Ulaştırma sistemleri, trafik akım teorisi ve yapay zekâ temelli altyapı analitiği ileri düzey doktora ders ve araştırma dönemi.",
      "cv.edu2Note": "Gerçek saha gözlemleri üzerinden çok katmanlı algılayıcı (MLP) mimarisiyle gecikme tahmini geliştirilmiştir.",
      "cv.edu3Note": "Yapı statiği, geoteknik, hidrolik ve geometrik yol tasarımı odaklı kapsamlı inşaat mühendisliği formasyonu.",
      "cv.ch2Tag": "02 · EĞİTİM & UNVANLAR",
      "cv.ch2Title": "Akademik Eğitim ve İdari Görevler",
      "cv.ch3Tag": "03 · KURUMSAL YÖNETİM VE ÜYELİKLER",
      "cv.ch3Title": "Samsun Üniversitesi İdari Görevleri",
      "cv.ch4Tag": "04 · ULUSLARARASI AĞLAR & DERSLER",
      "cv.ch4Title": "COST Action, TÜBİTAK Mentörlüğü ve Verdiği Dersler",
      "cv.gov1Title": "Makine ve Metal Teknolojileri Bölüm Başkanı",
      "cv.gov1Desc": "Samsun Üniversitesi TBMYO bünyesinde akademik müfredat yönetimi, sanayi odaklı laboratuvar planlaması ve öğretim üyesi koordinasyonu.",
      "cv.gov2Title": "Teknik Bilimler Meslek Yüksekokulu Müdür Yardımcısı",
      "cv.gov2Desc": "Eğitim-öğretim kalitesi, program akreditasyon hazırlıkları, uygulamalı sanayi stajları ve kurumsal yönetim süreçleri.",
      "cv.gov3Title": "Teknoloji Transfer Ofisi (TTO) Merkez Müdür Yardımcısı",
      "cv.gov3Desc": "Üniversite-sanayi proje eşleştirmesi, akademik danışmanlık sözleşmeleri, fikri sınai mülkiyet hakları ve proje koordinasyonu.",
      "cv.gov4Title": "Rektörlük Kalite Komisyonu Üyesi &amp; Yapı İşleri Mühendisi",
      "cv.gov4Desc": "Kurumsal kalite güvence sistemi standartları ve üniversite kampüs altyapı mühendislik denetim süreçleri.",
      "cv.ctaNextConsult": "Danışmanlık Dosyası",
      "cv.ctaNextPubs": "Tüm Yayın Arşivi",
      "cv.metaUni": "Samsun Üniversitesi",
      "cv.metaField": "İnşaat &amp; Ulaştırma Müh.",
      "cv.metaBirth": "Doğum: 1987 · Samsun",
      "cv.kvTitleLabel": "UNVAN",
      "cv.kvTitleVal": "Öğretim Görevlisi",
      "cv.kvUniLabel": "KURUM",
      "cv.kvFieldLabel": "BÖLÜM",
      "cv.kvBirthCap": "DOĞUM",
      "cv.portraitAlt": "Öğr. Gör. Ali Samet Ayvaz",
      "cv.pill1": "Biyografi",
      "cv.pill2": "Eğitim &amp; Unvanlar",
      "cv.pill3": "Kariyer (2006–2026)",
      "cv.pill4": "Ağlar &amp; Dersler",
      "cv.bio1": "1987 yılında Samsun’da doğan <strong>Öğr. Gör. Ali Samet Ayvaz</strong>, Karadeniz Teknik Üniversitesi (KTÜ) Mühendislik Fakültesi İnşaat Mühendisliği lisans eğitiminin ardından meslek hayatına doğrudan kentsel ulaşım altyapısının saha operasyonlarında başladı.",
      "cv.bio2": "2014–2019 yılları arasında <strong>SAMULAŞ A.Ş.</strong> Hafif Raylı Sistem İşletmesi’nde <em>Hat ve Tesisler Bakım Şefi</em> olarak 1435 mm standart açıklıklı tramvay hattının geometrik sürekliliği, kurp yağlama ekonomisi, tekerlek-ray tribolojisi ve 7/24 üstyapı bakım mühendisliğini yönetti.",
      "cv.bio3": "2019–2021 yıllarında <strong>Samsun Büyükşehir Belediyesi Ulaşım Dairesi Başkanlığı</strong>’nda <em>Ulaşım Planlama ve Projelendirme Mühendisi</em> olarak görev yaptı; Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet ve Otopark Ana Planları ile Akıllı Şehir Trafik Güvenliği projelerinde görev aldı.",
      "cv.bio4": "2021 yılından bu yana <strong>Samsun Üniversitesi</strong> bünyesinde Öğretim Görevlisi ve Teknik Bilimler Meslek Yüksekokulu (TBMYO) Müdür Yardımcısı olarak görev yapmakta; 2023–2026 döneminde Teknoloji Transfer Ofisi (TTO) Merkez Müdür Yardımcılığı ve 2026 itibarıyla Makine ve Metal Teknolojileri Bölüm Başkanlığı görevlerini yürütmektedir.",
      "cv.role1Badge": "BÖLÜM BAŞKANI · 2026 – GÜNÜMÜZ",
      "cv.role1Unit": "Makine ve Metal Teknolojileri Bölümü",
      "cv.role1Org": "Samsun Üniversitesi Teknik Bilimler Meslek Yüksekokulu",
      "cv.role2Badge": "MÜDÜR YARDIMCISI · 2021 – GÜNÜMÜZ",
      "cv.role2Unit": "Teknik Bilimler Meslek Yüksekokulu",
      "cv.role2Org": "Yönetim, müfredat kalite güvencesi ve sektör entegrasyonu",
      "cv.role3Badge": "MERKEZ MÜDÜR YRD. · 2023 – 2026",
      "cv.role3Unit": "Teknoloji Transfer Ofisi (TTO)",
      "cv.role3Org": "Samsun Üniversitesi Ar-Ge, üniversite-sanayi iş birliği &amp; mentörlük",
      "cv.role4Badge": "KALİTE &amp; KOMİSYON",
      "cv.role4Unit": "Rektörlük Kalite Komisyonu Üyesi",
      "cv.role4Org": "Kurumsal akreditasyon ve kalite süreçleri (2022–2023+)",
      "cv.eduCardLabel": "AKADEMİK EĞİTİM",
      "cv.eduPhdTitle": "Doktora Çalışmaları · İnşaat Mühendisliği",
      "cv.eduPhdInst": "Ondokuz Mayıs Üniversitesi (OMÜ) · Ulaştırma Anabilim Dalı",
      "cv.eduMscTitle": "Yüksek Lisans · “Sinyalize Olmayan Kavşaklardaki Trafik Gecikmelerinin YSA ile Modellenmesi”",
      "cv.eduMscInst": "Ondokuz Mayıs Üniversitesi (OMÜ) Fen Bilimleri Enstitüsü",
      "cv.eduBscTitle": "Lisans · İnşaat Mühendisliği",
      "cv.eduBscInst": "Karadeniz Teknik Üniversitesi (KTÜ), Trabzon",
      "cv.tl1Time": "2026 – Günümüz",
      "cv.tl1Title": "Makine ve Metal Teknolojileri Bölüm Başkanı",
      "cv.tl1Desc": "Samsun Üniversitesi TBMYO · Bölüm yönetimi, Ar-Ge projeleri (METAL 2026 Brno bildirisi) ve endüstriyel iş birlikleri.",
      "cv.tl2Time": "2023 – 2026",
      "cv.tl2Title": "Teknoloji Transfer Ofisi (TTO) Müdür Yardımcısı",
      "cv.tl2Desc": "Samsun Üniversitesi · TÜBİTAK 1831 / ÜSİMP Yeşil İnovasyon Teknoloji Mentörlüğü, firma danışmanlığı ve proje koordinasyonu.",
      "cv.tl3Time": "2021 – Günümüz",
      "cv.tl3Title": "Öğretim Görevlisi &amp; TBMYO Müdür Yardımcısı",
      "cv.tl3Desc": "Samsun Üniversitesi · Motorlu Araçlar ve Ulaştırma Teknolojileri Bölümü öğretim görevliliği ve yüksekokul yöneticiliği.",
      "cv.tl4Time": "2019 – 2021",
      "cv.tl4Title": "Ulaşım Planlama ve Projelendirme Mühendisi",
      "cv.tl4Desc": "Samsun Büyükşehir Belediyesi Ulaşım Dairesi Başkanlığı · Samsun Ulaşım Ana Planı, Bisiklet/Otopark Ana Planları ve Akıllı Şehir Trafik Güvenliği.",
      "cv.tl5Time": "2014 – 2019",
      "cv.tl5Title": "Hat ve Tesisler Bakım Şefi",
      "cv.tl5Desc": "SAMULAŞ A.Ş. Hafif Raylı Sistem İşletmesi · 1435 mm tramvay üstyapı bakımı, makas ayarı ve kurp yağlama maliyet-fayda optimizasyonu.",
      "cv.intl1Desc": "Avrupa Bilim ve Teknolojide İş Birliği (COST) Aksiyonda uluslararası çalışma grubu üyeliği ve yeşil mobilite araştırmaları.",
      "cv.intl2Title": "Yeşil İnovasyon Teknoloji Mentörü",
      "cv.intl2Desc": "KOBİ ve sanayi işletmelerine karbonsuzlaşma, enerji verimliliği ve yeşil dönüşüm ticarileşme mentörlüğü.",
      "cv.coursesHeading": "ÖN LİSANS EĞİTİMİ · VERDİĞİ BAŞLICA DERSLER (SAMSUN ÜNİVERSİTESİ TBMYO)",
      "cv.course1": "• Ulaşım Planlama",
      "cv.course2": "• Toplu Taşıma Sistemleri",
      "cv.course3": "• Raylı Sistemlerde Bakım ve Güvenlik",
      "cv.course4": "• Üretim Planlama ve Kontrol",
      "cv.course5": "• Kalite Güvence ve Standartlar",
      "cv.course6": "• Girişimcilik ve Kariyer Planlama",
      "cv.nextTag": "İLETİŞİM &amp; İŞ BİRLİĞİ",
      "cv.nextTitle": "Akademik ve Kurumsal Projeler İçin Doğrudan İletişim",
      "cv.nextDesc": "Danışmanlık talepleri, TTO Ar-Ge ortaklıkları veya akademik davetler için resmi iletişim terminalini kullanabilirsiniz.",
      "cv.nextBtn1": "İletişime Geç",
      "cv.nextBtn2": "Danışmanlık Dosyası",

      "car.crumb": "Kariyer Kronolojisi",
      "car.kicker": "KARİYER GEÇMİŞİ · 2006 – 2026",
      "car.title": 'Akademik ve Mesleki <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Kariyer Yolculuğu</span>',
      "car.lead": "Karadeniz Teknik Üniversitesi lisans formasyonundan SAMULAŞ Hafif Raylı Sistem hat bakım şefliğine, Samsun Büyükşehir Belediyesi ulaşım ana planlarından Samsun Üniversitesi akademik liderliğine uzanan 20 yıllık teknik ve yönetsel gelişim.",
      "car.m1": "KESİNTİSİZ MÜHENDİSLİK",
      "car.m2": "STRATEJİK İSTASYON",
      "car.m3": "SAHA VE AKADEMİ",
      "car.m3Val": "12+ YIL",
      "car.factsTag": "BİR BAKIŞTA",
      "car.fact1Label": "Zaman Aralığı",
      "car.fact1Val": "2006 – 2026",
      "car.fact2Label": "Görev İstasyonu",
      "car.fact2Val": "06 İstasyon",
      "car.fact3Label": "Aktif Kurum",
      "car.fact3Val": "Samsun Üniversitesi",
      "car.fact4Label": "Odak Alanlar",
      "car.fact4Val": "Raylı Sistem · Ulaşım · TTO",
      "car.factsLink": "Tam Özgeçmişi Aç",
      "car.pill1": "Kronolojik İstasyonlar",
      "car.pill2": "Yetkinlik Matrisi",
      "car.t1Tag0": "KTÜ · Trabzon",
      "car.t3Tag0": "OMÜ · M.Sc. &amp; Ph.D.",
      "car.t4Tag0": "Samsun Büyükşehir",
      "car.t5Period": "05 · 2021 – GÜNCEL",
      "car.t5Tag0": "Samsun Üniversitesi",
      "car.t6Tag0": "TÜBİTAK 1831",
      "car.mCard1Tag": "01 · RAYLI SİSTEM OPERASYONU",
      "car.mCard2Tag": "02 · BÜYÜKŞEHİR PLANLAMA",
      "car.mCard3Tag": "03 · TTO &amp; YÖNETİCİLİK",
      "car.m4": "ÜST DÜZEY YÖNETİCİLİK",
      "car.ch1Tag": "01 · KRONOLOJİK İSTASYONLAR (01 – 06)",
      "car.ch1Title": "Kurumsal Görevler ve Mühendislik Dönemleri",
      "car.s1Title": "İnşaat Mühendisliği Lisans Formasyonu — Karadeniz Teknik Üniversitesi (KTÜ)",
      "car.s1Desc": "Trabzon KTÜ Mühendislik Fakültesi İnşaat Mühendisliği Bölümü’nde yapı statiği, mukavemet, geoteknik, hidrolik ve geometrik yol tasarımı temellerinin atılması; altyapı projelendirme disiplininin kazanılması.",
      "car.s1Tag1": "Geometrik Yol Tasarımı",
      "car.s1Tag2": "Yapı Mekaniği",
      "car.s2Title": "Hat ve Tesisler Bakım Şefi — SAMULAŞ A.Ş. (Hafif Raylı Sistem)",
      "car.s2Desc": "Samsun tramvay hattı boyunca 1435 mm standart hat geometrisi kontrolü, üstyapı ve katener destek tesisleri bakımı, makas tanzimi, dar yarıçaplı kurp yağlama sistemleri, ray taşlama programlaması ve 7/24 kesintisiz saha işletme güvenliği yönetimi.",
      "car.s2Tag1": "1435 mm Üstyapı",
      "car.s2Tag2": "Kurp Yağlama &amp; Triboloji",
      "car.s3Title": "Yüksek Lisans (M.Sc.) &amp; Doktora Çalışmaları — Ondokuz Mayıs Üniversitesi",
      "car.s3Desc": "<em>“Sinyalize olmayan kavşaklardaki trafik gecikmelerinin yapay sinir ağları ile modellenmesi”</em> başlıklı yüksek lisans tezinde gerçek saha gözlemlerinden veri güdümlü YSA tahmin modelinin geliştirilmesi ve takip eden Ulaştırma Ana Bilim Dalı doktora çalışmaları.",
      "car.s3Tag1": "Yapay Sinir Ağları",
      "car.s3Tag2": "Kavşak Gecikme Analizi",
      "car.s4Title": "Ulaşım Planlama ve Projelendirme Mühendisi — Samsun Büyükşehir Belediyesi",
      "car.s4Desc": "Ulaşım Dairesi Başkanlığı bünyesinde Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı, Otopark Ana Planı, Akıllı Şehir Trafik Güvenliği, Bafra caddeleri ve İsmet İnönü Bulvarı – OMÜ Rektörlük durağı kavşak projelerinin planlama ve tasarım koordinasyonu.",
      "car.s4Tag1": "Ulaşım Ana Planı",
      "car.s4Tag2": "Koridor Optimizasyonu",
      "car.s5Title": "Öğretim Görevlisi, TBMYO Müdür Yrd. &amp; Bölüm Başkanı — Samsun Üniversitesi",
      "car.s5Desc": "Motorlu Araçlar ve Ulaştırma Teknolojileri Bölümü öğretim görevliliği, 2021’den itibaren Teknik Bilimler MYO Müdür Yardımcılığı ve 2026 itibarıyla Makine ve Metal Teknolojileri Bölüm Başkanlığı; ön lisans öğrencilerine ulaşım planlama, üretim kalitesi ve girişimcilik dersleri.",
      "car.s5Tag1": "MYO Müdür Yardımcısı",
      "car.s5Tag2": "Bölüm Başkanı (2026+)",
      "car.s6Title": "TTO Merkez Müdür Yrd., TÜBİTAK 1831 Mentörü &amp; EU COST CA23101 Üyesi",
      "car.s6Desc": "Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) Müdür Yardımcılığı (2023–2026), Rektörlük Kalite Komisyonu üyeliği, TÜBİTAK 1831 sanayide yeşil dönüşüm mentörlüğü, Öz İnan Asansör projesi danışmanlığı ve EU COST Action CA23101 (BOPALiM) çalışma grubu araştırmaları.",
      "car.ch2Tag": "02 · SENTEZ VE YETKİNLİK MATRİSİ",
      "car.ch2Title": "Saha Tecrübesinin Akademi ve Sanayiye Dönüşümü",
      "car.mCard1Title": "Saha Güvenliği &amp; Yaşam Döngüsü Maliyeti",
      "car.mCard1Desc": "5 yıllık SAMULAŞ saha bakım yöneticiliğinden doğan pratik tecrübe, doğrudan bakım mühendisliği bildirilerine ve ön lisans eğitim müfredatına aktarılmıştır.",
      "car.mCard2Title": "Kent Ölçekli Strateji &amp; Trafik Geometrisi",
      "car.mCard2Desc": "Büyükşehir ulaşım ana planları ve bulvar kavşak düzenlemeleri deneyimi; bilimsel makaleler ile belediye karar destek çözümleri arasında köprü kurmaktadır.",
      "car.mCard3Title": "Üniversite-Sanayi Proje Yürütücülüğü",
      "car.mCard3Desc": "Akademik yöneticilik ve TTO merkez müdür yardımcılığı perspektifiyle bölge sanayisine ölçülebilir büyüme, kalite ve Ar-Ge proje ilerleyiş desteği sunulmaktadır.",
      "car.nextTag": "PROJE PORTFÖYÜ",
      "car.nextTitle": "Bu Kariyer İstasyonlarından Doğan 5 Ana Proje ve Girişim",
      "car.nextDesc": "Kentsel ulaşım ana planları, kurp yağlama çalışmaları, TÜBİTAK 1831 ve EU COST projelerini detaylarıyla inceleyin.",
      "car.nextBtn1": "Projeleri Gör",
      "car.nextBtn2": "Yayın Arşivi",

      "prj.crumb": "Girişimler ve Projeler",
      "prj.kicker": "AR-GE, MÜHENDİSLİK VE GİRİŞİM DOSYASI",
      "prj.title": 'Girişimler ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Amiral Projeler</span>',
      "prj.lead": "Büyükşehir ölçekli kentsel ulaşım ana planlarından hafif raylı sistem üstyapı optimizasyonuna, TÜBİTAK 1831 karbonsuzlaşma mentörlüğünden EU COST CA23101 Avrupa araştırma ağına kadar yürütülen 5 temel mühendislik ve Ar-Ge girişimi.",
      "prj.fAll": 'Tümü <span class="yazi-mono ms-1">[5]</span>',
      "prj.fUrban": 'Ulaşım &amp; Yapay Zekâ <span class="yazi-mono ms-1">[2]</span>',
      "prj.fRail": 'Raylı Sistemler <span class="yazi-mono ms-1">[1]</span>',
      "prj.fIndustry": 'Sanayi &amp; TTO Ar-Ge <span class="yazi-mono ms-1">[2]</span>',
      "prj.p1Cat": "KENTSEL PLANLAMA &amp; ULAŞIM MÜHENDİSLİĞİ",
      "prj.p1Title": "Samsun Ulaşım Ana Planı ve Toplu Taşıma Hat Optimizasyonu",
      "prj.p1Desc": "Kentin sürdürülebilir ulaşım vizyonunu şekillendiren Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı, Otopark Ana Planı ve Akıllı Şehir Trafik Güvenliği projelerinde mühendislik ve proje koordinasyonu.",
      "prj.p1H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Kentsel koridorlarda toplu taşıma ve kavşak kapasite dengesinin projelendirilmesi',
      "prj.p1H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>İsmet İnönü Bulvarı – OMÜ Rektörlük tramvay durağı yaya/karayolu entegrasyonu',
      "prj.p1H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Bafra ilçesi kritik arterlerinde tek yön sirkülasyon ve geometrik güvenlik tasarımı',
      "prj.p1Impact": "ETKİ: Kent ölçekli koridor akış hızı ve kavşak güvenliğinde ölçülebilir iyileşme",
      "prj.p2Cat": "RAYLI SİSTEMLER &amp; TRİBOLOJİ",
      "prj.p2Title": "Hafif Raylı Sistemlerde Kurp Yağlama ve Üstyapı Bakım Optimizasyonu",
      "prj.p2Desc": "1435 mm standart hat açıklığına sahip Samsun tramvay ağında dar yarıçaplı kurp yağlama sistemlerinin maliyet-fayda modellemesi, yolboyu ve araç üstü yağlama karşılaştırması ile periyodik hat bakım protokolleri.",
      "prj.p2H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Ray mantarı ve tekerlek flanşı yan aşınmasını minimize eden yağlama rejimi seçimi',
      "prj.p2H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Wayside (yol boyu) ve on-board sistemlerin yatırım-geri dönüş analizleri',
      "prj.p2H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Uluslararası hakemli dergi yayınları ve 11. Bakım Teknolojileri Kongresi çıktıları',
      "prj.p2Impact": "ETKİ: Uzatılmış ray servis ömrü, düşük akustik çığlık gürültüsü &amp; bakım ekonomisi",
      "prj.p3Cat": "YEŞİL İNOVASYON &amp; SANAYİ MENTÖRLÜĞÜ",
      "prj.p3Title": "TÜBİTAK 1831 Yeşil İnovasyon Teknoloji Mentörlüğü &amp; Karbonsuzlaşma",
      "prj.p3Desc": "ÜSİMP ve TÜBİTAK 1831 Yeşil İnovasyon Teknoloji Mentörlüğü çerçevesinde bölge sanayi işletmelerinde — özellikle Öz İnan Asansör “Karbonsuz Gelecek İçin İlk Adım” projesinde — süreç modernizasyonu ve teknik proje mentörlüğü.",
      "prj.p3H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>KOBİ üretim hatlarında enerji yoğunluğu, atık ve darboğaz tespiti',
      "prj.p3H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>TÜBİTAK 1831 teknik doğrulama ve proje ilerleyiş kilometre taşı yönetimi',
      "prj.p3H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Yeşil mutabakat uyumlu sürdürülebilir büyüme ve rekabetçi dönüşüm yol haritası',
      "prj.p3Impact": "ETKİ: Sanayi kuruluşlarında doğrulanmış karbonsuzlaşma ve kapasite verimliliği",
      "prj.p4Cat": "ULUSLARARASI ARAŞTIRMA &amp; YAPAY ZEKÂ",
      "prj.p4Title": "EU COST Action CA23101 (BOPALiM) &amp; YSA Kavşak Gecikme Analitiği",
      "prj.p4Desc": "Avrupa Birliği COST Aksiyonu CA23101 Çalışma Grubu Üyesi olarak yaşam boyu toplumsal hareketlilik araştırmalarına katkı ve Yapay Sinir Ağları (YSA) ile sinyalize olmayan kavşaklardaki trafik gecikmelerinin modellenmesi.",
      "prj.p4H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Kapsayıcı ve erişilebilir topluluk hareketliliği alanında Avrupa çok merkezli politika geliştirme',
      "prj.p4H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Saha hacim, boşluk kabul ve geometrik veri setleriyle eğitilen YSA tahmin modeli',
      "prj.p4H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Kentsel ulaştırma altyapısı için veri güdümlü (AI) karar destek metodolojisi',
      "prj.p4Impact": "ETKİ: Uluslararası Avrupa araştırma entegrasyonu ve yüksek doğruluklu gecikme tahmini",
      "prj.p5Cat": "ÜNİVERSİTE-SANAYİ İŞ BİRLİĞİ &amp; İLERİ MALZEME AR-GE",
      "prj.p5Title": "Teknoloji Transferi, Ti-6Al-4V Yüzey Ar-Ge ve Girişimcilik Ekosistemi",
      "prj.p5Desc": "Samsun Üniversitesi TTO Merkez Müdür Yardımcılığı ve Makine-Metal Teknolojileri Bölüm Başkanlığı koordinasyonunda sanayi Ar-Ge projeleri, Ti-6Al-4V alaşımlarında Plazma Elektrolitik Polisaj (METAL 2026) araştırmaları ve girişimcilik mentörlüğü.",
      "prj.p5H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Bölgesel üretim işletmeleriyle sözleşmeli Ar-Ge, fikri mülkiyet ve büyüme danışmanlığı',
      "prj.p5H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>METAL 2026 (Brno, Çekya) uluslararası Ti-6Al-4V yüzey evrimi Ar-Ge iş birliği',
      "prj.p5H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Ön lisans öğrenci ekiplerinin TÜBİTAK proje ve teknoloji girişimciliğine hazırlanması',
      "prj.p5Impact": "ETKİ: Bölge sanayisinde katma değerli Ar-Ge üretimi ve sürdürülebilir kapasite artışı",
      "prj.ctaConsult": "İş Birliği Talebi",
      "prj.ctaPubs": "İlgili Yayınları İncele",
      "prj.ctaBio": "Akademik Bağlam",
      "prj.nextTag": "ORTAK AR-GE VE DANIŞMANLIK",
      "prj.nextTitle": "İşletmeniz veya Kurumunuz İçin Ortak Proje Başlatın",
      "prj.nextDesc": "Samsun Üniversitesi TTO çerçevesinde proje ilerleyişi, verimlilik artışı veya Ar-Ge çalışması başlatmak için talep dosyanızı oluşturun.",
      "prj.nextBtn1": "Talep Oluştur",
      "prj.nextBtn2": "Danışmanlık",
      "prj.factsTag": "BİR BAKIŞTA",
      "prj.fact1Label": "Amiral Proje",
      "prj.fact1Val": "05 Girişim",
      "prj.fact2Label": "Kapsam Dönemi",
      "prj.fact2Val": "2014 – 2026",
      "prj.fact3Label": "Kategoriler",
      "prj.fact3Val": "Ulaşım · Raylı · TTO",
      "prj.fact4Label": "Uluslararası Ağ",
      "prj.fact4Val": "EU COST CA23101",
      "prj.factsLink": "Danışmanlık Dosyası",
      "prj.pill1": "Proje Portföyü (05)",
      "prj.pill2": "Ortak Ar-Ge Başlat",
      "prj.filterAria": "Proje Kategorileri",
      "prj.p1Alt": "Samsun Ulaşım Ana Planı ve Hat Optimizasyonu",
      "prj.p1Badge": "01 · SAMSUN BÜYÜKŞEHİR · 2019–2021",
      "prj.p2Alt": "Hafif Raylı Sistem Kurp Yağlama ve Hat Bakım Optimizasyonu",
      "prj.p2Badge": "02 · SAMULAŞ A.Ş. · 2014–2025",
      "prj.p3Alt": "TÜBİTAK 1831 Yeşil İnovasyon ve Sanayi Karbonsuzlaşma Mentörlüğü",
      "prj.p3Badge": "03 · TÜBİTAK 1831 · 2025",
      "prj.p4Alt": "EU COST Action CA23101 BOPALiM ve Yapay Sinir Ağları Trafik Modellemesi",
      "prj.p4Badge": "04 · EU COST CA23101 · 2024–2026",
      "prj.p5Alt": "Samsun Üniversitesi TTO ve Sanayi İş Birliği Projeleri",
      "prj.p5Badge": "05 · SAMSUN ÜNİV. TTO · 2023–2026",

      "crs.crumb": "Dersler &amp; Akademik Mentörlük",
      "crs.kicker": "SAMSUN ÜNİVERSİTESİ TEKNİK BİLİMLER MYO",
      "crs.title": 'Yürütülen Dersler ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Akademik Müfredat</span>',
      "crs.lead": "Motorlu Araçlar ve Ulaştırma Teknolojileri ile Makine ve Metal Teknolojileri ön lisans programlarında yürütülen, saha mühendisliği ve endüstri standartlarıyla doğrudan bağlantılı ders portföyü.",
      "crs.pill1": "Ders Portföyü (06)",
      "crs.pill2": "Öğretim Metodolojisi &amp; Mentörlük",
      "crs.ch1Tag": "01 · ÖN LİSANS DERS PORTFÖYÜ",
      "crs.ch1Title": "Ulaşım, Raylı Sistemler, Üretim Kalitesi ve Girişimcilik",
      "teach.c1Title": "Ulaşım Planlama",
      "teach.c1Desc": "Kentsel ulaşım talebi tahmini, toplu taşıma ağ optimizasyonu, kavşak geometrisi ve sürdürülebilir hareketlilik sistemlerinin planlama ilkeleri.",
      "teach.c1Focus": "ODAK: Raylı Sistemler &amp; Kent İçi Mobilite",
      "teach.c2Title": "Üretim Planlama ve Kalite Kontrol",
      "teach.c2Desc": "Endüstriyel süreç çizelgeleme, bakım-onarım yönetimi, istatistiksel kalite kontrol standartları ve verimlilik mühendisliği uygulamaları.",
      "teach.c2Focus": "ODAK: Kalite Güvence &amp; Bakım Mühendisliği",
      "teach.c3Title": "Girişimcilik ve Kariyer Planlama",
      "teach.c3Desc": "Teknoloji Transfer Ofisi (TTO) ve TÜBİTAK proje ekosistemi perspektifiyle Ar-Ge fikir geliştirme, iş modeli kurgusu ve teknik kariyer yol haritası.",
      "teach.c3Focus": "ODAK: İnovasyon, TTO &amp; Proje Kültürü",
      "crs.c1s1": "4 Aşamalı Kentsel Ulaşım Modeli ve Tür Seçimi",
      "crs.c1s2": "Toplu Taşıma Hat Tasarımı &amp; Aktarma Analizi",
      "crs.c1s3": "Samsun Ulaşım Ana Planı Vaka Analizleri",
      "crs.c2s1": "Hat Dengeleme, Darboğaz ve Kapasite Çizelgeleme",
      "crs.c2s2": "İstatistiksel Proses Kontrol (SPC) &amp; Hata Önleme",
      "crs.c2s3": "Periyodik &amp; Kestirimci Endüstriyel Bakım Planlama",
      "crs.c3s1": "TÜBİTAK 2209-A/B Üniversite Öğrenci Proje Yazımı",
      "crs.c3s2": "Kanvas İş Modeli &amp; Fikri Mülkiyet Farkındalığı",
      "crs.c3s3": "Sanayi Teknik Mülakat ve Kariyer Yol Haritası",
      "crs.c4Title": "Raylı Sistemler Üstyapı &amp; Bakım",
      "crs.c4Desc": "Demiryolu ve hafif raylı sistem hat geometrisi, makas tanzimi, ray-tekerlek sürtünmesi ve periyodik üstyapı bakım mühendisliği temelleri.",
      "crs.c4s1": "1435 mm Hat Açıklığı, Dever ve Kurp Geometrisi",
      "crs.c4s2": "Ray Yağlama, Taşlama ve Ultrasonik Ray Muayenesi",
      "crs.c4s3": "SAMULAŞ İşletme &amp; Saha Bakım Protokolleri",
      "crs.c4Focus": "ODAK: Üstyapı Güvenliği &amp; Triboloji",
      "crs.c5Title": "Trafik Güvenliği ve Kavşak Tasarımı",
      "crs.c5Desc": "Hemzemin kavşak kapasitesi, araç gecikme analizi, geometrik yol düzenlemeleri ve savunmasız yol kullanıcıları (yaya/bisiklet) güvenliği.",
      "crs.c5s1": "Sinyalize ve Sinyalize Olmayan Kavşak Kriterleri",
      "crs.c5s2": "Görüş Üçgeni, Dönüş Cebileri ve Şerit Kanalizasyonu",
      "crs.c5s3": "YSA ile Trafik Gecikme Tahmini Yaklaşımları",
      "crs.c5Focus": "ODAK: Kavşak Geometrisi &amp; Kapasite",
      "crs.c6Title": "Kalite Güvence Sistemleri ve Standartlar",
      "crs.c6Desc": "ISO 9001 kalite yönetim prensipleri, ölçüm belirsizliği, imalat tolerans doğrulaması ve yükseköğretim/sanayi kalite dokümantasyonu.",
      "crs.c6s1": "ISO 9001 Süreç Haritalama ve İç Tetkik Mantığı",
      "crs.c6s2": "Kalibrasyon, Tolerans Kontrolü ve PUKÖ Döngüsü",
      "crs.c6s3": "Kurumsal Akreditasyon ve Sürekli İyileştirme",
      "crs.c6Focus": "ODAK: Standartlaşma &amp; Süreç Kalitesi",
      "crs.ch2Tag": "02 · ÖĞRETİM METODOLOJİSİ",
      "crs.ch2Title": "Saha Örnekli Eğitim ve Öğrenci Ar-Ge Mentörlüğü",
      "crs.m1Title": "Gerçek İşletme Vakaları",
      "crs.m1Desc": "Teorik kavramlar; SAMULAŞ hafif raylı sistem hat bakımı, Büyükşehir ulaşım planları ve bölge OSB fabrikalarından anonimleştirilmiş gerçek saha problemleri üzerinden işlenmektedir.",
      "crs.m2Title": "TÜBİTAK 2209 &amp; TTO Odaklılık",
      "crs.m2Desc": "Öğrencilerin mezuniyet öncesi teknik raporlama, proje takvimi oluşturma, maliyet hesabı ve Ar-Ge fikrini projelendirme disiplini kazanması hedeflenir.",
      "crs.m3Title": "Uygulamalı Teknik Kariyer",
      "crs.m3Desc": "Samsun Üniversitesi Teknik Bilimler MYO mezunlarının raylı sistemler, otomotiv, makine imalat ve lojistik sektörlerinde aranan nitelikli teknik uzmanlar olarak yetiştirilmesi.",
      "crs.nextTag": "ÖĞRENCİ &amp; SEKTÖR İŞ BİRLİĞİ",
      "crs.nextTitle": "Ofis Saatleri, Staj &amp; Öğrenci Ar-Ge Danışmanlığı",
      "crs.nextDesc": "Ders materyalleri, TÜBİTAK 2209 proje fikirleri veya teknik gezi iş birlikleri için iletişim kanallarından ulaşabilirsiniz.",
      "crs.nextBtn1": "İletişime Geç",
      "crs.nextBtn2": "Yayınları Gör",
      "crs.factsTag": "BİR BAKIŞTA",
      "crs.fact1Label": "Aktif Ders",
      "crs.fact1Val": "06 Ders",
      "crs.fact2Label": "Düzey",
      "crs.fact2Val": "TBMYO · Ön Lisans",
      "crs.fact3Label": "Eğitim Yöntemi",
      "crs.fact3Val": "Teori + Saha Vaka",
      "crs.fact4Label": "Mentörlük",
      "crs.fact4Val": "TÜBİTAK 2209 &amp; TTO",
      "crs.factsLink": "Ofis &amp; İletişim",
      "crs.c1Tag": "DERS 01 · TBMYO",
      "crs.c2Tag": "DERS 02 · TBMYO",
      "crs.c3Tag": "DERS 03 · TBMYO",
      "crs.c4Tag": "DERS 04 · RAYLI SİSTEMLER",
      "crs.c5Tag": "DERS 05 · TRAFİK MÜHENDİSLİĞİ",
      "crs.c6Tag": "DERS 06 · KALİTE &amp; STANDART",
      "crs.m1Tag": "01 · SAHA ENTEGRASYONU",
      "crs.m2Tag": "02 · PROJE TABANLI ÖĞRENME",
      "crs.m3Tag": "03 · SEKTÖREL HAZIRLIK",

      "cnt.crumb": "İletişim &amp; Kurumsal Başvuru",
      "cnt.kicker": "DOĞRUDAN AKADEMİK VE TTO İLETİŞİM KANALLARI",
      "cnt.title": 'İletişim &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">İş Birliği Terminali</span>',
      "cnt.lead": "Raylı sistemler mühendisliği, büyükşehir ulaşım planlaması, kurumsal sanayi danışmanlığı ve bilimsel Ar-Ge ortaklıkları için resmi üniversite kanallarından iletişime geçin veya ön başvuru dosyanızı hazırlayın.",
      "cnt.labelTimeline": "HEDEF TAKVİM",
      "cnt.tl1": "Acil Ön Görüşme (1-2 Hafta)",
      "cnt.tl2": "Orta Vadeli Proje (1-3 Ay)",
      "cnt.tl3": "Uzun Vadeli TTO Ortaklığı (3-12 Ay)",
      "cnt.campus": "Ballıca Kampüsü, 19 Mayıs / Samsun, Türkiye",
      "cnt.protocolTag": "RESMİ SÜREÇ &amp; NDA",
      "cnt.protocolTitle": "Ticari Gizlilik &amp; Hızlı Ön Görüşme",
      "cnt.protocolDesc": "Sanayi kuruluşlarıyla yürütülen tüm ön teşhis ve sözleşmeli danışmanlık süreçleri Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) resmi prosedürleri ve gizlilik anlaşmaları (NDA) güvencesinde yürütülür.",
      "cnt.toConsult": "Danışmanlık Protokolü (4 Faz)",
      "cnt.factsTag": "BİR BAKIŞTA",
      "cnt.fact1Label": "Kurumsal E-Posta",
      "cnt.fact1Val": "alisamet.ayvaz@samsun.edu.tr",
      "cnt.fact2Label": "Telefon",
      "cnt.fact2Val": "+90 (362) 313 0055 / 2605",
      "cnt.fact3Label": "Kampüs",
      "cnt.fact3Val": "Ballıca · 19 Mayıs / Samsun",
      "cnt.fact4Label": "Süreç Güvencesi",
      "cnt.fact4Val": "Samsun Üniv. TTO &amp; NDA",
      "cnt.ttoPortal": "SAMSUN ÜNİVERSİTESİ TTO PORTALI",
      "cnt.socialShort": "Sosyal &amp; Akademik:",
      "cnt.socialFooter": "SOSYAL MEDYA &amp; AKADEMİK PROFİLLER",
      "cnt.nextTag": "DANIŞMANLIK DOSYASI",
      "cnt.nextTitle": "4 Fazlı Akademik Danışmanlık Protokolü ve Referanslar",
      "cnt.nextDesc": "Ön görüşme öncesinde 4 fazlı TTO çalışma modelini, danışmanlık eksenlerini ve doğrulanmış sanayi referanslarını inceleyin.",
      "cnt.nextBtn1": "Danışmanlığı İncele",
      "cnt.nextBtn2": "Projeler",

      "consult.formTag": "KURUMSAL BAŞVURU",
      "consult.formStatus": '<span class="nabiz-nokta"></span>YENİ ŞİRKET TALEPLERİNE AÇIK',
      "consult.formTitle": "Kurumsal Danışmanlık Dosyası Oluştur",
      "consult.formDesc": "Şirketinizde proje ilerleyişini hızlandırmak, Ar-Ge projesi başlatmak veya akademik danışmanlık talep etmek üzere özet başvuru dosyanızı hazırlayın.",
      "consult.labelCompany": "ŞİRKET / KURUM ADI",
      "consult.phCompany": "Örn: Karadeniz Makine Sanayi A.Ş.",
      "consult.labelContact": "YETKİLİ AD SOYAD &amp; İLETİŞİM",
      "consult.phContact": "Ad Soyad · E-posta / Telefon",
      "consult.labelDomain": "DANIŞMANLIK ALANI",
      "consult.opt1": "Proje İlerleyişi & Süreç Yönetimi Danışmanlığı",
      "consult.opt2": "Şirket Büyümesi & Ölçeklenme Stratejisi",
      "consult.opt3": "Üretim Verimliliği, Kalite & Bakım Sistemi",
      "consult.opt4": "Ar-Ge, Teknoloji Transferi & Kurumsallaşma",
      "consult.opt5": "Samsun Üniversitesi TTO Kurumsal İş Birliği",
      "consult.labelScope": "PROJE İLERLEYİŞİ / BÜYÜME HEDEFİ",
      "consult.phScope": "Çözmek istediğiniz proje darboğazını, kapasite büyümesi veya kalite/verimlilik hedefinizi kısaca özetleyin...",
      "consult.submitBtn": "E-Posta Taslağı Oluştur",
      "consult.copyBtn": "Özeti Kopyala",
      "consult.fbTitle": "TALEP DOSYASI HAZIRLANDI",
      "consult.fbDesc": "Masaüstü e-posta uygulamanız açılmadıysa Gmail Web üzerinden gönderebilirsiniz:",
      "consult.fbGmail": "Gmail ile Gönder ↗",
      "consult.recipientLine": "Alıcı: <strong>alisamet.ayvaz@samsun.edu.tr</strong> · Samsun Üniversitesi TBMYO &amp; TTO",

      "con.crumb": "Danışmanlık Dosyası",
      "con.kicker": "ÜNİVERSİTE-SANAYİ İŞ BİRLİĞİ · SAMSUN ÜNİVERSİTESİ TTO",
      "con.title": 'Akademik Danışmanlık &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Sanayi Çözümleri</span>',
      "con.lead": "Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) çerçevesinde sanayi kuruluşlarına sunulan proje ilerleyiş yönetimi, kapasite büyümesi, verimlilik mühendisliği ve yeşil dönüşüm Ar-Ge danışmanlığı kapsamı.",
      "con.ch1Tag": "01 · HİZMET KAPSAMI",
      "con.ch1Title": "Dört Temel Danışmanlık Ekseni",
      "con.ch2Tag": "02 · ÇALIŞMA PROTOKOLÜ",
      "con.ch2Title": "Kurumsal İş Birliği &amp; NDA Süreci (4 Faz)",
      "con.ch3Tag": "03 · DOĞRULANMIŞ REFERANSLAR",
      "con.ch3Title": "Kurumsal İş Birliği ve Proje Portföyü (01–06)",
      "con.ctaBrief": "Kurumsal Talep Formuna Git",
      "con.ctaCv": "Akademik Biyografiyi İncele",
      "con.factsTag": "BİR BAKIŞTA",
      "con.fact1Label": "Danışmanlık Ekseni",
      "con.fact1Val": "04 Ana Alan",
      "con.fact2Label": "İş Birliği Süreci",
      "con.fact2Val": "04 Faz · NDA Korumalı",
      "con.fact3Label": "Referans Portföyü",
      "con.fact3Val": "06 Doğrulanmış Kurum",
      "con.fact4Label": "Coğrafi Erişim",
      "con.fact4Val": "18 İl · 67+ Çalışma",
      "con.factsLink": "Talep Formuna Git",
      "con.pill1": "Hizmet Kapsamı",
      "con.pill2": "Çalışma Protokolü",
      "con.pill3": "Referanslar",
      "con.pill4": "Şehirler Haritası",
      "con.ax1Tag": "01 · PROJE YÖNETİMİ",
      "con.ax1Title": "Proje İlerleyişi &amp; Kilometre Taşı Yönetimi",
      "con.ax1Desc": "Şirket içi devam eden projelerin iş paketlerinin yapılandırılması, kritik darboğazların erken teşhisi ve saha kilometre taşlarının denetlenmesi.",
      "con.ax2Tag": "02 · KAPASİTE &amp; VERİMLİLİK",
      "con.ax2Title": "Şirket Büyümesi &amp; Üretim Mühendisliği",
      "con.ax2Desc": "Fabrika hat dengesi, bakım-onarım süreç optimizasyonu, birim maliyetlerin düşürülmesi ve istatistiksel kalite kontrol (SPC) sistemleri.",
      "con.ax3Tag": "03 · YEŞİL DÖNÜŞÜM &amp; AR-GE",
      "con.ax3Title": "TÜBİTAK 1831 &amp; EU COST Uyumlu Teknoloji Transferi",
      "con.ax3Desc": "Karbonsuzlaşma, enerji verimliliği ve üniversite-sanayi Ar-Ge projelerinin bilimsel fizibilite ve başvuru dosyalarının hazırlanması.",
      "con.ax4Tag": "04 · ULAŞTIRMA &amp; ALTYAPI",
      "con.ax4Title": "Raylı Sistemler &amp; Ulaşım Altyapısı Danışmanlığı",
      "con.ax4Desc": "Tramvay üstyapısı, kurp yağlama ekonomisi, kentsel koridor kapasite modellemesi ve YSA tabanlı trafik güvenliği etütleri.",
      "con.ph1Title": "Keşif &amp; NDA",
      "con.ph1Desc": "TTO güvencesiyle gizlilik protokolü imzalanır ve talep kapsamı teknik olarak çerçevelenir.",
      "con.ph2Title": "Saha Teşhisi &amp; KPI",
      "con.ph2Desc": "İşletme içi mevcut süreç verileri analiz edilerek ölçülebilir büyüme hedefleri ve takvim belirlenir.",
      "con.ph3Title": "Uygulama &amp; Denetim",
      "con.ph3Desc": "Mühendislik çözümleri firma ekibiyle sahada uygulanır, haftalık kilometre taşı raporlamasıyla izlenir.",
      "con.ph4Title": "Teslim &amp; Ölçeklenme",
      "con.ph4Desc": "Kapasite artışı ve maliyet kazanımları kurumsal yönetim dosyası olarak teslim edilir.",
      "con.ref1Alt": "Öz İnan Asansör Danışmanlık Projesi",
      "con.ref1Code": "REF · 01 / SANAYİ",
      "con.ref1Stat": "TAMAMLANDI",
      "con.ref1Title": "Öz İnan Asansör — Proje &amp; Kalite Danışmanlığı",
      "con.ref1Desc": "Samsun Üniversitesi akademik danışmanlığı kapsamında üretim planlama, imalat kalite güvencesi ve süreç standardizasyonu.",
      "con.ref2Alt": "Samsun Üniversitesi TTO Sanayi Projesi",
      "con.ref2Code": "REF · 02 / TTO AR-GE",
      "con.ref2Title": "Samsun Üniversitesi TTO — Kurumsal Ar-Ge",
      "con.ref2Desc": "Üniversite-sanayi proje eşleştirme, teknoloji transfer sözleşmeleri ve sanayi kuruluşları proje ilerleyiş koordinasyonu.",
      "con.ref3Alt": "TÜBİTAK 1831 ve ÜSİMP Yeşil İnovasyon Mentörlüğü",
      "con.ref3Code": "REF · 03 / TÜBİTAK 1831",
      "con.ref3Stat": "AKTİF MENTÖR",
      "con.ref3Title": "TÜBİTAK 1831 &amp; ÜSİMP Yeşil İnovasyon",
      "con.ref3Desc": "KOBİ ölçekli sanayi kuruluşlarında karbonsuzlaşma ve yeşil dönüşüm ticarileşme mentörlüğü.",
      "con.ref4Alt": "EU COST Action CA23101 BOPALiM",
      "con.ref4Code": "REF · 04 / EU COST",
      "con.ref4Stat": "ULUSLARARASI",
      "con.ref4Title": "EU COST Action CA23101 (BOPALiM)",
      "con.ref4Desc": "Avrupa Bilim ve Teknoloji İş Birliği Çalışma Grubu üyeliği ve sınır ötesi sürdürülebilir altyapı araştırmaları.",
      "con.ref5Alt": "SAMULAŞ Hafif Raylı Sistem Kurp Yağlama ve Bakım",
      "con.ref5Code": "REF · 05 / RAYLI SİSTEM",
      "con.ref5Title": "SAMULAŞ — Hat Bakım &amp; Kurp Yağlama",
      "con.ref5Desc": "Tramvay üstyapı bakımı, dar yarıçaplı kurp yağlama sistemleri ve maliyet-fayda optimizasyonu.",
      "con.ref6Alt": "Samsun Büyükşehir Belediyesi Ulaşım Ana Planı",
      "con.ref6Code": "REF · 06 / BELEDİYE",
      "con.ref6Title": "Samsun Büyükşehir — Ulaşım Ana Planları",
      "con.ref6Desc": "Kent ölçekli ulaşım ana planı, hat optimizasyonu, akıllı kavşak ve geometrik güvenlik mühendisliği.",
      "con.nextTag": "KURUMSAL TALEP TERMİNALİ",
      "con.nextTitle": "Kurumsal Danışmanlık Başvurusu ve NDA Ön Görüşmesi",
      "con.nextDesc": "İşletmenizin proje ilerleyişi, kapasite büyümesi veya Ar-Ge hedefleri için resmi TTO talep formunu doldurun.",
      "con.nextBtn1": "Talep Formunu Aç",
      "con.nextBtn2": "Projeler",

      "pub.crumb": "Yayın Arşivi",
      "pub.kicker": "BİLİMSEL KÜLLİYAT · 2018–2026",
      "pub.title": 'Bilimsel Yayınlar, Bildiriler ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Tez Arşivi</span>',
      "pub.lead": "Raylı sistemler tribolojisi, geometrik yol tasarımı, yapay sinir ağları trafik modellemesi ve ileri malzeme yüzeyi (PEP Ti-6Al-4V) çalışmalarının tam listesi ve APA 7 atıf dizini.",
      "pub.searchPh": "Başlık, yazar, dergi veya yıl ara...",
      "pub.fAll": 'Tümü <span class="yazi-mono ms-1">[8]</span>',
      "pub.fRail": 'Raylı Sistemler <span class="yazi-mono ms-1">[3]</span>',
      "pub.fGeo": 'Trafik &amp; Geometri <span class="yazi-mono ms-1">[3]</span>',
      "pub.fMat": 'Malzeme <span class="yazi-mono ms-1">[1]</span>',
      "pub.fThesis": 'YSA Tezi <span class="yazi-mono ms-1">[1]</span>',
      "pub.countLabel": "Kayıtlı Çalışma",
      "pub.copyApa": "APA Atıf Kopyala",
      "pub.detailsToggle": "Metodoloji ve Temel Bulgular",
      "pub.emptyMsg": "Aramanızla eşleşen bilimsel çalışma bulunamadı.",
      "pub.factsTag": "BİR BAKIŞTA · GOOGLE SCHOLAR",
      "pub.citationsLabel": "Atıf",
      "pub.worksLabel": "Kayıtlı Çalışma",
      "pub.worksVal": "08 Yayın",
      "pub.periodLabel": "Yayın Dönemi",
      "pub.periodVal": "2018 – 2026",
      "pub.scholarBtn": "Profili Aç",
      "pub.filterAria": "Yayın Kategorileri",
      "pub.pill1": "Yayın Arşivi (08)",
      "pub.pill2": "Öğretim &amp; Dersler",
      "pub.p1Tag": "N°01 · MALZEME &amp; YÜZEY · METAL 2026",
      "pub.p1Date": "2026 · BRNO, CZECHIA",
      "pub.p1Authors": "Yazarlar: A. Önder, İ. H. Karakılıç, <strong>A. S. Ayvaz</strong> · METAL 2026 Congress",
      "pub.p1Abstract": "Ti-6Al-4V titanyum alaşımının Plazma Elektrolitik Parlatma (PEP) işlemi sonrası yüzey pürüzlülüğü, mikroyapı morfolojisi ve ıslanabilirlik performansını inceleyen uluslararası bildiri.",
      "pub.p1Detail": "Deneysel PEP parametreleri altında pürüzlülük azalması, yüzey ıslanabilirliği artışı ve havacılık/medikal yüksek hassasiyetli imalat toleranslarına katkısı karakterize edilmiştir.",
      "pub.p2Tag": "N°02 · RAYLI SİSTEMLER · JOURNALNX",
      "pub.p2Date": "2023 · CİLT 9, SAYI 4",
      "pub.p2Authors": "Yazarlar: <strong>Ali Samet Ayvaz</strong>, Nermin Köksal · JournalNX (Vol. 9, Issue 4)",
      "pub.p2Abstract": "Tramvay işletmelerinde makas ve kruvazman noktalarının aşınma dinamikleri, göbek bileşenlerinin periyodik bakım stratejileri ve hat emniyeti optimizasyonu.",
      "pub.p2Detail": "Aktif tramvay koridorlarındaki makas-kruvazman arızaları saha kayıtlarıyla incelenerek önleyici taşlama ve bağlantı sıkılığı bakım periyotları geliştirilmiştir.",
      "pub.p3Tag": "N°03 · RAYLI SİSTEMLER · IJIERT",
      "pub.p3Date": "2022 · ULUSLARARASI",
      "pub.p3Authors": "Yazarlar: <strong>Ali Samet Ayvaz</strong>, Mohammad Alalou · IJIERT",
      "pub.p3Abstract": "Demiryolu ve hafif raylı sistem işletmeciliğinde ekartman ayarının seyir güvenliği, ray-tekerlek teması ve yaşam döngüsü maliyetleri üzerindeki belirleyici rolü.",
      "pub.p3Detail": "1435 mm standart hat ekartmanı sapmalarının dinamik yanal kuvvetlere ve ray mantarı yorulmasına etkisi sistematik bakım matrisiyle değerlendirilmiştir.",
      "pub.p4Tag": "N°04 · TRAFİK &amp; GEOMETRİ · IJIERT",
      "pub.p4Date": "2022 · SAMSUN KORİDORU",
      "pub.p4Authors": "Yazar: <strong>Ali Samet Ayvaz</strong> · IJIERT",
      "pub.p4Abstract": "Samsun İsmet İnönü Bulvarı karayolu aksı ile Ondokuz Mayıs Üniversitesi Rektörlük tramvay durağı arasındaki yaya-taşıt çakışmalarını çözen geometrik yol düzenleme çalışması.",
      "pub.p4Detail": "Zirve saat yaya geçişleri ve tramvay istasyonu açıklığı saha ölçümleriyle incelenerek güvenli şerit sürekliliği ve durak cebi geometrisi önerilmiştir.",
      "pub.p5Tag": "N°05 · TRAFİK &amp; GEOMETRİ · JOURNALNX",
      "pub.p5Date": "2022 · BAFRA",
      "pub.p5Authors": "Yazar: <strong>Ali Samet Ayvaz</strong> · JournalNX",
      "pub.p5Abstract": "Samsun Bafra ilçesindeki üç ana kent içi caddede trafik akış güvenliği, parklanma disiplini ve geometrik kapasite artışı sağlayan ulaştırma planlama modeli.",
      "pub.p5Detail": "Kontrolsüz çift sıra parklanmanın yol kapasitesini %40'a varan oranlarda düşürdüğü gösterilerek tek yön sirkülasyon ve yaya öncelikli şablon sunulmuştur.",
      "pub.p6Tag": "N°06 · RAYLI SİSTEMLER · MALİYET-FAYDA",
      "pub.p6Date": "2021 · JOURNALNX",
      "pub.p6Authors": "Yazarlar: Mohammad Alalou, <strong>Ali Samet Ayvaz</strong> · JournalNX",
      "pub.p6Abstract": "Dar yarıçaplı raylı sistem kurplarında uygulanan yol kenarı yağlama sistemlerinin tekerlek-ray ömrünü uzatma ve işletme giderlerini düşürme yönündeki ekonomik analizi.",
      "pub.p6Detail": "Kurp yağlama ünitelerinin yatırım maliyeti ile ray yenileme ertelenmesi ve çekiş enerjisi tasarrufu arasındaki pozitif maliyet-fayda dengesi ortaya konmuştur.",
      "pub.p7Tag": "N°07 · TRAFİK &amp; GEOMETRİ · BİLİMSEL BİLDİRİ",
      "pub.p7Date": "2019 · KONGRE BİLDİRİSİ",
      "pub.p7Authors": "Yazar: <strong>Ali Samet Ayvaz</strong>",
      "pub.p7Abstract": "Karayolu geometrik standartlarındaki yatay kurp, düşey eğim ve görüş mesafesi yetersizliklerinin trafik kazalarıyla ilişkisini inceleyen mühendislik araştırması.",
      "pub.p7Detail": "Kaza kara noktaları geometrik tasarım kriterleriyle eşleştirilerek karayolu geometrik iyileştirme önerileri formüle edilmiştir.",
      "pub.p8Tag": "N°08 · YAPAY SİNİR AĞLARI · YÜKSEK LİSANS TEZİ",
      "pub.p8Date": "2018 · OMÜ FEN BİLİMLERİ",
      "pub.p8Title": "Sinyalize Olmayan Kavşaklardaki Trafik Gecikmelerinin Yapay Sinir Ağları İle Modellenmesi",
      "pub.p8Authors": "Yazar: <strong>Ali Samet Ayvaz</strong> · Ondokuz Mayıs Üniversitesi Fen Bilimleri Enstitüsü",
      "pub.p8Abstract": "Sinyalize olmayan eşdüzey kavşaklarda gerçek saha gözlemlerinden elde edilen trafik akım parametreleriyle Yapay Sinir Ağları (YSA) tabanlı araç gecikme tahmin modeli.",
      "pub.p8Detail": "Giriş akım hacimleri ve boşluk kabul süreleri kullanılarak eğitilen çok katmanlı YSA ağının kavşak gecikmelerini klasik analitik modellere kıyasla yüksek R² ile öngördüğü doğrulanmıştır.",
      "pub.p8Ref": "Ayvaz, A. S. (2018). Yüksek Lisans Tezi, OMÜ.",
      "pub.nextTag": "AKADEMİK ÖĞRETİM",
      "pub.nextTitle": "Ders Portföyü, Saha Vakaları &amp; Öğrenci Ar-Ge Mentörlüğü",
      "pub.nextDesc": "Bu yayınlarda geliştirilen raylı sistem bakımı, kavşak tasarımı ve kalite güvence modellerinin aktarıldığı ön lisans derslerini inceleyin.",
      "pub.nextBtn1": "Dersleri İncele",
      "pub.nextBtn2": "Danışmanlık",

      "footer.indexLabel": "MONOGRAFİ DİZİNİ · 9 SAYFA",
      "footer.navHome": "Ana Sayfa",
      "footer.navConsult": "Danışmanlık",
      "footer.navAbout": "Hakkında",
      "footer.navCareer": "Kariyer",
      "footer.navProjects": "Projeler",
      "footer.navPubs": "Yayınlar",
      "footer.navCourses": "Dersler",
      "footer.navCv": "Özgeçmiş",
      "footer.navContact": "İletişim",
      "contact.tag": "İLETİŞİM",
      "contact.title": "Akademik ve Kurumsal İş Birliği İçin İletişim",
      "contact.copyBadge": "Kopyala",
      "contact.openPage": "İletişim &amp; Başvuru Sayfası",
      "contact.printBtn": "Yazdır / PDF Profil",
      "contact.cardTag": "KURUMSAL ADRES VE PROFİLLER",
      "contact.uniName": "Samsun Üniversitesi",
      "contact.schoolName": "Teknik Bilimler Meslek Yüksekokulu",
      "contact.deptName": "Motorlu Araçlar ve Ulaştırma Teknolojileri Bölümü",
      "contact.avesis": "AVESİS AKADEMİK PROFİLİ",
      "contact.scholar": "GOOGLE AKADEMİK (SCHOLAR)",
      "contact.copyright": "© 2026 Öğr. Gör. Ali Samet Ayvaz · Samsun Üniversitesi",
      "contact.colophon": "Samsun Üniversitesi Front-End Yazılım Geliştirme · <strong>İleri CSS Final Projesi</strong> (Öğr. Gör. <strong>Ferhat Perçin</strong>)",

      "toast.default": "Panoya kopyalandı!",
      "toast.emailCopied": "E-posta adresi kopyalandı: alisamet.ayvaz@samsun.edu.tr",
      "toast.apaCopied": "APA atıf künyesi panoya kopyalandı.",
      "toast.briefCopied": "Danışmanlık talep özeti panoya kopyalandı!",
      "ui.bttAria": "Yukarı Çık",
      "ui.closeAria": "Kapat",
      "ui.socialAria": "Sosyal Medya ve Akademik Hesaplar",
      "ui.subpagesAria": "Alt Sayfalar"
    },
    en: {
      "a11y.skip": "Skip to content",
      "nav.toggleAria": "Toggle navigation menu",
      "nav.brandSub": "SAMSUN UNIVERSITY",
      "nav.folio1": "Home",
      "nav.folio2": "Consultancy",
      "nav.folio3": "About",
      "nav.folio4": "Career",
      "nav.folio5": "Projects",
      "nav.folio6": "Publications",
      "nav.folio7": "Courses",
      "nav.folio8": "Contact",
      "btn.theme": "Light Theme",
      "btn.themeObsidian": "Dark Theme",
      "btn.themeAria": "Switch visual theme",
      "btn.langAria": "Switch language",

      "doc.title.about": "About & Academic Biography — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.career": "Career Chronology (2006–2026) — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.projects": "Initiatives & Flagship Projects — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.courses": "Courses & Academic Mentorship — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.contact": "Contact & Corporate Application — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.cv": "Biography & CV — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.consultancy": "University-Industry Consultancy Dossier — Lecturer Ali Samet Ayvaz | Samsun University",
      "doc.title.publications": "Scientific Publications Archive — Lecturer Ali Samet Ayvaz | Samsun University",

      "sub.backHome": "Back to Home",
      "sub.printPdf": "Print / PDF",
      "sub.crumbHome": "Home",

      "abt.crumb": "About &amp; Academic Profile",
      "abt.kicker": "ACADEMIC MONOGRAPH · LECTURER ALİ SAMET AYVAZ",
      "abt.title": 'From Field Engineering to <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Academic Leadership</span>',
      "abt.lead": "Born in Samsun in 1987, Civil & Transportation Engineer Lecturer Ali Samet Ayvaz unites hands-on light-rail operations at SAMULAŞ and metropolitan transportation master planning with academic leadership, technology transfer, and R&D governance at Samsun University.",
      "abt.ctaCareer": "Explore Career Chronology",
      "abt.pill1": "Engineering Vision",
      "abt.pill2": "Education &amp; Degrees",
      "abt.pill3": "Leadership Roles",
      "abt.pill4": "Global Networks",
      "abt.ch1Tag": "01 · ACADEMIC VISION & EXPERTISE AXES",
      "abt.ch1Title": "Synthesis of Field Operations, Analytics & Institutional Governance",
      "abt.v1Tag": "AXIS A · RAIL SYSTEMS",
      "abt.v1Title": "Superstructure Maintenance &amp; Track Safety",
      "abt.v1Desc": "Switch alignment, wheel-rail friction control on tight-radius 1435 mm standard-gauge tram curves, and lifecycle cost-benefit optimization of lubrication strategies.",
      "abt.v1Ref": "Primary Benchmark: SAMULAŞ Inc. (2014–2019)",
      "abt.v2Tag": "AXIS B · MOBILITY &amp; AI",
      "abt.v2Title": "ANN-Based Traffic Delay Modeling",
      "abt.v2Desc": "Field-calibrated Artificial Neural Network (ANN/MLP) vehicle delay predictors for unsignalized at-grade junctions and city-scale urban transportation master planning.",
      "abt.v2Ref": "Primary Benchmark: OMU M.Sc. Thesis &amp; Municipality",
      "abt.v3Tag": "AXIS C · INDUSTRY &amp; TTO",
      "abt.v3Title": "Technology Transfer &amp; Green Transition",
      "abt.v3Desc": "Guiding regional industry on milestone governance, factory capacity scaling, TÜBİTAK 1831 decarbonization, and advanced Ti-6Al-4V surface engineering via Samsun University TTO.",
      "abt.v3Ref": "Primary Benchmark: TTO &amp; TÜBİTAK 1831 Mentorship",
      "abt.ch4Tag": "04 · INTERNATIONAL RESEARCH NETWORKS",
      "abt.ch4Title": "European COST Action &amp; National Green Innovation",
      "abt.costDesc": "Multinational European research collaboration on lifelong inclusive urban accessibility and sustainable community mobility within <em>Building Opportunities for Participation and Accessibility through lifelong community Mobility</em>.",
      "abt.tubitakDesc": "SME carbon-reduction and industrial process mentorship under ÜSİMP and TÜBİTAK 1831 alongside international Ti-6Al-4V plasma electrolytic polishing research presented at METAL 2026 in Brno, Czechia.",
      "abt.nextTag": "NEXT STEP",
      "abt.nextTitle": "2006–2026 Career Chronology &amp; Corporate Consultancy",
      "abt.nextDesc": "Review every engineering milestone from field operations to academic administration, or initiate a partnership.",
      "abt.nextBtn1": "Explore Career",
      "abt.nextBtn2": "Consultancy",
      "abt.ctaCv": "Full CV",
      "abt.uniSamsun": "Samsun University",
      "abt.gov1Time": "2026 – PRESENT",
      "abt.gov2Time": "2021 – PRESENT",
      "abt.portraitAlt": "Lecturer Ali Samet Ayvaz Portrait",

      "about.edu1Time": "2018 – 2019 · DOCTORAL STUDIES",
      "about.edu1Inst": "Ondokuz Mayıs University",
      "about.edu1Desc": "Civil Engineering / Transportation",
      "about.edu2Time": "2018 · MASTER OF SCIENCE (M.Sc.)",
      "about.edu2Inst": "Ondokuz Mayıs University",
      "about.edu2Desc": "Thesis: Modeling traffic delays at unsignalized intersections with artificial neural networks",
      "about.edu3Time": "2006 – 2014 · BACHELOR OF SCIENCE (B.Sc.)",
      "about.edu3Inst": "Karadeniz Technical University (KTU)",
      "about.edu3Desc": "Faculty of Engineering, Civil Engineering",
      "about.intl1Title": "BOPALiM Working Group Member (2024 – 2026)",
      "about.intl2Title": "Green Innovation Technology Mentorship",

      "cv.crumb": "Biography &amp; CV",
      "cv.kicker": "ACADEMIC MONOGRAPH · CURRICULUM VITAE",
      "cv.title": 'Lecturer <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Ali Samet Ayvaz</span>',
      "cv.lead": "Vice Director at Samsun University Technical Sciences Vocational School, Head of Machinery & Metal Technologies, and TTO investigator bridging light-rail field engineering, urban mobility master planning, and neural-network research.",
      "cv.print": "Print / PDF Resume",
      "cv.kvBirthLabel": "Born",
      "cv.kvInstLabel": "Institution",
      "cv.kvUnitLabel": "School",
      "cv.kvRoleLabel": "Role",
      "cv.kvRoleVal": "Vice Director &amp; Dept. Chair",
      "cv.kvSpecLabel": "Focus",
      "cv.kvSpecVal": "Railways &amp; Transportation",
      "cv.ch1Tag": "02 · ACADEMIC FORMATION",
      "cv.ch1Title": "Education &amp; Academic Degrees",
      "cv.edu1Note": "Advanced doctoral coursework and research in transportation systems, traffic flow theory, and AI-assisted infrastructure analytics.",
      "cv.edu2Note": "Developed a Multi-Layer Perceptron (MLP) artificial neural network delay forecasting model calibrated with real field traffic observations.",
      "cv.edu3Note": "Comprehensive civil engineering training spanning structural mechanics, geotechnics, hydraulics, and geometric road design.",
      "cv.ch2Tag": "02 · EDUCATION & APPOINTMENTS",
      "cv.ch2Title": "Academic Degrees & Institutional Leadership",
      "cv.ch3Tag": "03 · INSTITUTIONAL GOVERNANCE",
      "cv.ch3Title": "Samsun University Administrative Appointments",
      "cv.ch4Tag": "04 · GLOBAL NETWORKS & COURSES",
      "cv.ch4Title": "EU COST Action, TÜBİTAK Mentorship & Courses Taught",
      "cv.gov1Title": "Chair of Machinery and Metal Technologies",
      "cv.gov1Desc": "Academic curriculum governance, industry-aligned laboratory planning, and faculty coordination within Samsun University TSVS.",
      "cv.gov2Title": "Vice Director of Technical Sciences Vocational School",
      "cv.gov2Desc": "Educational quality assurance, program accreditation readiness, industrial internship alignment, and executive school administration.",
      "cv.gov3Title": "Vice Director of Technology Transfer Office (TTO)",
      "cv.gov3Desc": "University-industry project matchmaking, contracted consultancy governance, intellectual property stewardship, and R&D coordination.",
      "cv.gov4Title": "Rectorate Quality Commission &amp; Civil Infrastructure Engineer",
      "cv.gov4Desc": "Institutional quality assurance standards and technical engineering oversight across university campus infrastructure.",
      "cv.ctaNextConsult": "Consultancy Dossier",
      "cv.ctaNextPubs": "Full Publication Archive",
      "cv.metaUni": "Samsun University",
      "cv.metaField": "Civil &amp; Transportation Eng.",
      "cv.metaBirth": "Born: 1987 · Samsun",
      "cv.kvTitleLabel": "TITLE",
      "cv.kvTitleVal": "Lecturer",
      "cv.kvUniLabel": "INSTITUTION",
      "cv.kvFieldLabel": "DEPARTMENT",
      "cv.kvBirthCap": "BIRTH",
      "cv.portraitAlt": "Lecturer Ali Samet Ayvaz",
      "cv.pill1": "Biography",
      "cv.pill2": "Education &amp; Roles",
      "cv.pill3": "Career (2006–2026)",
      "cv.pill4": "Networks &amp; Courses",
      "cv.bio1": "Born in Samsun in 1987, <strong>Lecturer Ali Samet Ayvaz</strong> began his engineering career directly in urban transportation field operations after completing his B.Sc. in Civil Engineering at Karadeniz Technical University (KTU).",
      "cv.bio2": "Between 2014 and 2019, he served as <em>Line and Facilities Maintenance Chief</em> at <strong>SAMULAŞ Inc.</strong> Light Rail Operations, directing 1435 mm standard-gauge track geometry continuity, curve lubrication economics, wheel-rail tribology, and 24/7 superstructure maintenance engineering.",
      "cv.bio3": "From 2019 to 2021, he served as a <em>Transportation Planning and Design Engineer</em> at the <strong>Samsun Metropolitan Municipality Department of Transportation</strong>, contributing to the Samsun Transportation Master Plan, Public Transit Route Optimization, Cycling and Parking Master Plans, and Smart City Traffic Safety projects.",
      "cv.bio4": "Since 2021, he has served at <strong>Samsun University</strong> as Lecturer and Vice Director of Technical Sciences Vocational School (TSVS), alongside serving as Vice Director of the Technology Transfer Office (TTO, 2023–2026) and Chair of Machinery and Metal Technologies (2026–present).",
      "cv.role1Badge": "DEPARTMENT CHAIR · 2026 – PRESENT",
      "cv.role1Unit": "Machinery and Metal Technologies Dept.",
      "cv.role1Org": "Samsun University Technical Sciences Vocational School",
      "cv.role2Badge": "VICE DIRECTOR · 2021 – PRESENT",
      "cv.role2Unit": "Technical Sciences Vocational School",
      "cv.role2Org": "Governance, curriculum quality assurance &amp; industry alignment",
      "cv.role3Badge": "CENTER VICE DIRECTOR · 2023 – 2026",
      "cv.role3Unit": "Technology Transfer Office (TTO)",
      "cv.role3Org": "Samsun University R&amp;D, university-industry partnerships &amp; mentorship",
      "cv.role4Badge": "QUALITY &amp; COMMISSION",
      "cv.role4Unit": "Rectorate Quality Commission Member",
      "cv.role4Org": "Institutional accreditation &amp; quality processes (2022–2023+)",
      "cv.eduCardLabel": "ACADEMIC EDUCATION",
      "cv.eduPhdTitle": "Doctoral Studies · Civil Engineering",
      "cv.eduPhdInst": "Ondokuz Mayıs University (OMU) · Dept. of Transportation",
      "cv.eduMscTitle": "M.Sc. · “Modeling Traffic Delays at Unsignalized Intersections with Artificial Neural Networks”",
      "cv.eduMscInst": "Ondokuz Mayıs University (OMU) Graduate School of Sciences",
      "cv.eduBscTitle": "B.Sc. · Civil Engineering",
      "cv.eduBscInst": "Karadeniz Technical University (KTU), Trabzon",
      "cv.tl1Time": "2026 – Present",
      "cv.tl1Title": "Chair of Machinery and Metal Technologies",
      "cv.tl1Desc": "Samsun University TSVS · Departmental governance, R&amp;D projects (METAL 2026 Brno paper), and industrial collaborations.",
      "cv.tl2Time": "2023 – 2026",
      "cv.tl2Title": "Vice Director of Technology Transfer Office (TTO)",
      "cv.tl2Desc": "Samsun University · TÜBİTAK 1831 / ÜSİMP Green Innovation Technology Mentorship, corporate consultancy, and R&amp;D coordination.",
      "cv.tl3Time": "2021 – Present",
      "cv.tl3Title": "Lecturer &amp; TSVS Vice Director",
      "cv.tl3Desc": "Samsun University · Teaching in Motor Vehicles and Transportation Technologies and executive school administration.",
      "cv.tl4Time": "2019 – 2021",
      "cv.tl4Title": "Transportation Planning &amp; Design Engineer",
      "cv.tl4Desc": "Samsun Metropolitan Municipality Dept. of Transportation · Samsun Transportation Master Plan, Cycling/Parking Master Plans, and Smart Traffic Safety.",
      "cv.tl5Time": "2014 – 2019",
      "cv.tl5Title": "Line &amp; Facilities Maintenance Chief",
      "cv.tl5Desc": "SAMULAŞ Inc. Light Rail Operations · 1435 mm tramway superstructure maintenance, turnout alignment, and curve lubrication cost-benefit optimization.",
      "cv.intl1Desc": "International working group membership and sustainable urban mobility research within the European Cooperation in Science and Technology (COST) framework.",
      "cv.intl2Title": "Green Innovation Technology Mentor",
      "cv.intl2Desc": "Decarbonization, energy efficiency, and green transition commercialization mentorship for SMEs and industrial enterprises.",
      "cv.coursesHeading": "ASSOCIATE EDUCATION · CORE COURSES TAUGHT (SAMSUN UNIVERSITY TSVS)",
      "cv.course1": "• Transportation Planning",
      "cv.course2": "• Public Transit Systems",
      "cv.course3": "• Rail Systems Maintenance &amp; Safety",
      "cv.course4": "• Production Planning &amp; Control",
      "cv.course5": "• Quality Assurance &amp; Standards",
      "cv.course6": "• Entrepreneurship &amp; Career Planning",
      "cv.nextTag": "CONTACT &amp; COLLABORATION",
      "cv.nextTitle": "Direct Contact for Academic &amp; Corporate Initiatives",
      "cv.nextDesc": "Use the official contact terminal to initiate consultancy requests, TTO R&amp;D partnerships, or academic invitations.",
      "cv.nextBtn1": "Get in Touch",
      "cv.nextBtn2": "Consultancy Dossier",

      "car.crumb": "Career Chronology",
      "car.kicker": "CAREER RECORD · 2006 – 2026",
      "car.title": 'Academic &amp; Professional <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Career Journey</span>',
      "car.lead": "Twenty years of progressive engineering and leadership spanning B.Sc. Civil Engineering formation at KTU, light-rail maintenance command at SAMULAŞ, metropolitan master planning, and senior academic governance at Samsun University.",
      "car.m1": "YEARS ENGINEERING ARC",
      "car.m2": "STRATEGIC STATIONS",
      "car.m3": "FIELD &amp; ACADEMIA",
      "car.m3Val": "12+ YRS",
      "car.factsTag": "AT A GLANCE",
      "car.fact1Label": "Time Span",
      "car.fact1Val": "2006 – 2026",
      "car.fact2Label": "Stations",
      "car.fact2Val": "06 Stations",
      "car.fact3Label": "Current Affiliation",
      "car.fact3Val": "Samsun University",
      "car.fact4Label": "Core Pillars",
      "car.fact4Val": "Rail · Mobility · TTO",
      "car.factsLink": "Open Full CV",
      "car.pill1": "Chronological Stations",
      "car.pill2": "Competency Matrix",
      "car.t1Tag0": "KTU · Trabzon",
      "car.t3Tag0": "OMU · M.Sc. &amp; Ph.D.",
      "car.t4Tag0": "Samsun Metropolitan",
      "car.t5Period": "05 · 2021 – PRESENT",
      "car.t5Tag0": "Samsun University",
      "car.t6Tag0": "TÜBİTAK 1831",
      "car.mCard1Tag": "01 · RAIL TRANSIT OPERATIONS",
      "car.mCard2Tag": "02 · METROPOLITAN PLANNING",
      "car.mCard3Tag": "03 · TTO &amp; GOVERNANCE",
      "car.m4": "EXECUTIVE GOVERNANCE",
      "car.ch1Tag": "01 · CHRONOLOGICAL STATIONS (01 – 06)",
      "car.ch1Title": "Institutional Appointments &amp; Field Milestones",
      "car.s1Title": "B.Sc. Civil Engineering Formation — Karadeniz Technical University (KTU)",
      "car.s1Desc": "Analytical engineering training in structural mechanics, strength of materials, geotechnics, hydraulics, and geometric road design at KTU Faculty of Engineering in Trabzon.",
      "car.s1Tag1": "Geometric Road Design",
      "car.s1Tag2": "Structural Mechanics",
      "car.s2Title": "Line &amp; Facilities Maintenance Chief — SAMULAŞ Inc. (Light Rail)",
      "car.s2Desc": "Technical supervision of 1435 mm standard track geometry, superstructure and catenary support facilities, turnout alignment, tight-radius curve lubrication, rail grinding schedules, and 24/7 fleet operational safety.",
      "car.s2Tag1": "1435 mm Track Infrastructure",
      "car.s2Tag2": "Curve Lubrication &amp; Tribology",
      "car.s3Title": "M.Sc. Thesis &amp; Doctoral Research — Ondokuz Mayıs University",
      "car.s3Desc": "Formulated data-driven Artificial Neural Network (ANN) traffic delay prediction models calibrated against field data in his thesis <em>“Modeling traffic delays at unsignalized intersections with artificial neural networks”</em>, followed by doctoral transportation studies.",
      "car.s3Tag1": "Artificial Neural Networks",
      "car.s3Tag2": "Delay Prediction",
      "car.s4Title": "Transportation Planning &amp; Design Engineer — Samsun Metropolitan Municipality",
      "car.s4Desc": "City-wide planning and engineering coordination across the Samsun Transportation Master Plan, Public Transit Route Optimization, Cycling Master Plan, Parking Master Plan, Smart Traffic Safety, Bafra arterials, and Ismet Inonu Boulevard – OMU Tram Stop upgrades.",
      "car.s4Tag1": "Transportation Masterplan",
      "car.s4Tag2": "Corridor Optimization",
      "car.s5Title": "Lecturer, TSVS Vice Director &amp; Dept. Chair — Samsun University",
      "car.s5Desc": "Serving in the Dept. of Motor Vehicles & Transportation Technologies, Vice Director of TSVS since 2021, and Chair of Machinery & Metal Technologies from 2026 onward, mentoring associate-degree engineers.",
      "car.s5Tag1": "TSVS Vice Director",
      "car.s5Tag2": "Dept. Chair (2026+)",
      "car.s6Title": "TTO Vice Director, TÜBİTAK 1831 Mentor &amp; EU COST CA23101 Member",
      "car.s6Desc": "TTO Center Vice Director (2023–2026), Rectorate Quality Commission member, TÜBİTAK 1831 industrial green-transition mentor, corporate industrial consultancy (Oz Inan Elevator), and EU COST Action CA23101 (BOPALiM) investigator.",
      "car.ch2Tag": "02 · COMPETENCY SYNTHESIS",
      "car.ch2Title": "Translating Field Operations into Academic &amp; Industrial Impact",
      "car.mCard1Title": "Track Safety &amp; Lifecycle Costing",
      "car.mCard1Desc": "Five years leading SAMULAŞ maintenance operations directly inform peer-reviewed tribology papers and hands-on associate-degree training.",
      "car.mCard2Title": "Urban Mobility Strategy &amp; Geometry",
      "car.mCard2Desc": "Metropolitan master planning and corridor redesign experience bridges academic modeling with municipal engineering practice.",
      "car.mCard3Title": "TTO Project &amp; Industry Scaling",
      "car.mCard3Desc": "Academic leadership and TTO governance deliver measurable capacity expansion, quality gains, and R&D discipline for regional enterprises.",
      "car.nextTag": "PROJECT PORTFOLIO",
      "car.nextTitle": "Five Flagship Projects &amp; Ventures Forged Across These Stations",
      "car.nextDesc": "Inspect urban masterplans, railway lubrication research, TÜBİTAK 1831 mentorship, and EU COST initiatives in full detail.",
      "car.nextBtn1": "View Projects",
      "car.nextBtn2": "Publication Archive",

      "prj.crumb": "Initiatives &amp; Projects",
      "prj.kicker": "R&amp;D, ENGINEERING &amp; VENTURES DOSSIER",
      "prj.title": 'Initiatives &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Flagship Projects</span>',
      "prj.lead": "Five core engineering and research initiatives spanning metropolitan mobility master planning, light-rail superstructure optimization, TÜBİTAK 1831 industrial decarbonization mentorship, EU COST CA23101 research, and Samsun University TTO collaborations.",
      "prj.fAll": 'All <span class="yazi-mono ms-1">[5]</span>',
      "prj.fUrban": 'Urban Mobility &amp; AI <span class="yazi-mono ms-1">[2]</span>',
      "prj.fRail": 'Rail Systems <span class="yazi-mono ms-1">[1]</span>',
      "prj.fIndustry": 'Industry &amp; TTO R&amp;D <span class="yazi-mono ms-1">[2]</span>',
      "prj.p1Cat": "URBAN PLANNING &amp; TRANSPORTATION ENGINEERING",
      "prj.p1Title": "Samsun Transportation Master Plan &amp; Transit Route Optimization",
      "prj.p1Desc": "Engineering coordination shaping urban mobility across the Samsun Transportation Master Plan, Public Transit Route Optimization, Cycling Master Plan, Parking Master Plan, and Smart City Traffic Safety initiatives.",
      "prj.p1H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Balancing public transit headways and urban arterial intersection capacity',
      "prj.p1H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Pedestrian-highway integration between Ismet Inonu Boulevard and OMU Tram Stop',
      "prj.p1H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>One-way geometric circulation and street safety redesign in Bafra district center',
      "prj.p1Impact": "IMPACT: Measurable corridor throughput and multimodal intersection safety improvements",
      "prj.p2Cat": "RAIL SYSTEMS &amp; TRIBOLOGY",
      "prj.p2Title": "Light-Rail Curve Lubrication &amp; Track Superstructure Optimization",
      "prj.p2Desc": "Cost-benefit evaluation of tight-radius curve lubrication on the 1435 mm Samsun tramway network, comparing wayside versus on-board lubrication systems and periodic maintenance matrices.",
      "prj.p2H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Lubrication regime tuning to minimize railhead and wheel-flange lateral wear',
      "prj.p2H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Capex-opex ROI evaluation comparing wayside and on-board lubrication equipment',
      "prj.p2H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Peer-reviewed journal articles and 11th Maintenance Technologies Congress findings',
      "prj.p2Impact": "IMPACT: Extended rail service life, reduced curve squeal noise &amp; lower lifecycle cost",
      "prj.p3Cat": "GREEN INNOVATION &amp; INDUSTRY MENTORSHIP",
      "prj.p3Title": "TÜBİTAK 1831 Green Innovation Mentorship &amp; Decarbonization",
      "prj.p3Desc": "Mentoring regional manufacturers on production modernization and project progress planning under ÜSİMP and TÜBİTAK 1831—highlighted by the “First Step Toward a Carbon-Free Future” project with Oz Inan Elevator.",
      "prj.p3H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Diagnostic audits of SME production energy intensity, waste, and line bottlenecks',
      "prj.p3H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>TÜBİTAK 1831 technical validation and milestone progress governance',
      "prj.p3H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Green Deal-aligned sustainable industrial scaling and commercialization roadmaps',
      "prj.p3Impact": "IMPACT: Verified industrial carbon reduction and manufacturing efficiency gains",
      "prj.p4Cat": "INTERNATIONAL RESEARCH &amp; ARTIFICIAL INTELLIGENCE",
      "prj.p4Title": "EU COST Action CA23101 (BOPALiM) &amp; ANN Intersection Delay Analytics",
      "prj.p4Desc": "Contributing to lifelong inclusive community mobility research as a Working Group Member of EU COST Action CA23101 alongside Artificial Neural Network (ANN) traffic delay modeling for unsignalized intersections.",
      "prj.p4H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Multinational European scientific policy research on accessible lifelong mobility',
      "prj.p4H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Data-driven ANN delay prediction calibrated on field traffic volumes and headways',
      "prj.p4H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>AI-supported geometric decision-making framework for municipal traffic engineers',
      "prj.p4Impact": "IMPACT: Pan-European academic integration and high-accuracy field delay forecasting",
      "prj.p5Cat": "UNIVERSITY-INDUSTRY R&amp;D &amp; MATERIALS ENGINEERING",
      "prj.p5Title": "Technology Transfer, Ti-6Al-4V Surface R&amp;D &amp; Entrepreneurship Ecosystem",
      "prj.p5Desc": "Coordinating contracted industrial R&D, Ti-6Al-4V Plasma Electrolytic Polishing studies (METAL 2026, Brno), and student entrepreneurship across Samsun University TTO and Machinery & Metal Technologies.",
      "prj.p5H1": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Contracted R&D, IP stewardship, and growth consultancy for regional manufacturers',
      "prj.p5H2": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>METAL 2026 international conference research on Ti-6Al-4V alloy surface evolution',
      "prj.p5H3": '<i class="bi bi-check2-circle zumrut-yazi me-2"></i>Guiding associate-degree student teams into TÜBİTAK R&D and venture creation',
      "prj.p5Impact": "IMPACT: Value-added industrial R&D output and sustainable regional scaling",
      "prj.ctaConsult": "Request Collaboration",
      "prj.ctaPubs": "View Related Papers",
      "prj.ctaBio": "Academic Context",
      "prj.nextTag": "JOINT R&amp;D &amp; ADVISORY",
      "prj.nextTitle": "Initiate a Joint Engineering or Consultancy Project",
      "prj.nextDesc": "Prepare your project brief to explore contracted R&D, milestone tracking, or operational scaling under Samsun University TTO.",
      "prj.nextBtn1": "Submit Inquiry",
      "prj.nextBtn2": "Consultancy",
      "prj.factsTag": "AT A GLANCE",
      "prj.fact1Label": "Flagship Ventures",
      "prj.fact1Val": "05 Projects",
      "prj.fact2Label": "Timeline",
      "prj.fact2Val": "2014 – 2026",
      "prj.fact3Label": "Domains",
      "prj.fact3Val": "Mobility · Rail · TTO",
      "prj.fact4Label": "EU Network",
      "prj.fact4Val": "EU COST CA23101",
      "prj.factsLink": "Consultancy Dossier",
      "prj.pill1": "Project Portfolio (05)",
      "prj.pill2": "Joint R&amp;D Inquiry",
      "prj.filterAria": "Project Categories",
      "prj.p1Alt": "Samsun Transportation Master Plan and Route Optimization",
      "prj.p1Badge": "01 · SAMSUN METROPOLITAN · 2019–2021",
      "prj.p2Alt": "Light Rail Curve Lubrication and Track Maintenance Optimization",
      "prj.p2Badge": "02 · SAMULAŞ INC. · 2014–2025",
      "prj.p3Alt": "TÜBİTAK 1831 Green Innovation and Industrial Decarbonization Mentorship",
      "prj.p3Badge": "03 · TÜBİTAK 1831 · 2025",
      "prj.p4Alt": "EU COST Action CA23101 BOPALiM and Neural Network Traffic Modeling",
      "prj.p4Badge": "04 · EU COST CA23101 · 2024–2026",
      "prj.p5Alt": "Samsun University TTO and Industry Collaboration Projects",
      "prj.p5Badge": "05 · SAMSUN UNIV. TTO · 2023–2026",

      "crs.crumb": "Courses &amp; Mentorship",
      "crs.kicker": "SAMSUN UNIVERSITY TECHNICAL SCIENCES VOCATIONAL SCHOOL",
      "crs.title": 'Courses Taught &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Academic Curriculum</span>',
      "crs.lead": "Associate-degree engineering courses in Motor Vehicles & Transportation Technologies and Machinery & Metal Technologies bridging classroom theory with real field engineering.",
      "crs.pill1": "Course Portfolio (06)",
      "crs.pill2": "Pedagogy &amp; Mentorship",
      "crs.ch1Tag": "01 · ASSOCIATE DEGREE COURSE PORTFOLIO",
      "crs.ch1Title": "Transportation, Rail Systems, Production Quality &amp; Entrepreneurship",
      "teach.c1Title": "Transportation Planning",
      "teach.c1Desc": "Urban travel demand forecasting, public transit network optimization, intersection geometry, and sustainable mobility planning principles.",
      "teach.c1Focus": "FOCUS: Rail Systems &amp; Urban Mobility",
      "teach.c2Title": "Production Planning &amp; Quality Control",
      "teach.c2Desc": "Industrial process scheduling, maintenance management, statistical quality control (SPC) standards, and productivity engineering.",
      "teach.c2Focus": "FOCUS: Quality Assurance &amp; Maintenance Eng.",
      "teach.c3Title": "Entrepreneurship &amp; Career Planning",
      "teach.c3Desc": "R&amp;D ideation, business model design, and technical career roadmaps grounded in Samsun University TTO and TÜBİTAK ecosystems.",
      "teach.c3Focus": "FOCUS: Innovation, TTO &amp; Project Culture",
      "crs.c1s1": "Four-Step Urban Travel Modeling &amp; Mode Choice",
      "crs.c1s2": "Public Transit Line Design &amp; Transfer Analytics",
      "crs.c1s3": "Samsun Transportation Masterplan Case Studies",
      "crs.c2s1": "Line Balancing, Bottlenecks &amp; Capacity Scheduling",
      "crs.c2s2": "Statistical Process Control (SPC) &amp; Defect Reduction",
      "crs.c2s3": "Preventive &amp; Predictive Industrial Maintenance",
      "crs.c3s1": "TÜBİTAK 2209-A/B Student R&amp;D Proposal Writing",
      "crs.c3s2": "Business Model Canvas &amp; IP Awareness",
      "crs.c3s3": "Technical Industry Interviews &amp; Career Architecture",
      "crs.c4Title": "Rail Systems Superstructure &amp; Maintenance",
      "crs.c4Desc": "Railway and light-rail track geometry, turnout alignment, wheel-rail friction, and periodic superstructure maintenance standards.",
      "crs.c4s1": "1435 mm Gauge, Superelevation &amp; Curve Geometry",
      "crs.c4s2": "Rail Lubrication, Grinding &amp; Ultrasonic Inspection",
      "crs.c4s3": "SAMULAŞ Operational &amp; Field Maintenance Protocols",
      "crs.c4Focus": "FOCUS: Track Safety &amp; Tribology",
      "crs.c5Title": "Traffic Safety &amp; Intersection Design",
      "crs.c5Desc": "At-grade junction capacity, vehicle delay analysis, geometric street rearrangements, and vulnerable road-user safety.",
      "crs.c5s1": "Signalized vs. Unsignalized Intersection Criteria",
      "crs.c5s2": "Sight Triangles, Turning Bays &amp; Lane Channelization",
      "crs.c5s3": "ANN Approaches to Traffic Delay Estimation",
      "crs.c5Focus": "FOCUS: Junction Geometry &amp; Capacity",
      "crs.c6Title": "Quality Assurance Systems &amp; Standards",
      "crs.c6Desc": "ISO 9001 quality management principles, measurement uncertainty, manufacturing tolerance verification, and institutional accreditation.",
      "crs.c6s1": "ISO 9001 Process Mapping &amp; Internal Auditing",
      "crs.c6s2": "Calibration, Tolerance Verification &amp; PDCA Cycle",
      "crs.c6s3": "Institutional Accreditation &amp; Continuous Improvement",
      "crs.c6Focus": "FOCUS: Standardization &amp; Process Quality",
      "crs.ch2Tag": "02 · TEACHING METHODOLOGY",
      "crs.ch2Title": "Field-Integrated Instruction &amp; Student R&amp;D Mentorship",
      "crs.m1Title": "Real Industry Case Studies",
      "crs.m1Desc": "Core principles are taught through real field scenarios drawn from SAMULAŞ tram maintenance, metropolitan traffic corridors, and organized industrial plants.",
      "crs.m2Title": "TÜBİTAK 2209 &amp; TTO Orientation",
      "crs.m2Desc": "Students build structured project planning, technical reporting, cost modeling, and R&D grant-writing discipline prior to graduation.",
      "crs.m3Title": "Workforce-Ready Technical Careers",
      "crs.m3Desc": "Preparing Samsun University TSVS graduates for high-demand engineering technician roles in railways, automotive, manufacturing, and logistics.",
      "crs.nextTag": "STUDENT &amp; INDUSTRY MENTORSHIP",
      "crs.nextTitle": "Office Hours, Internships &amp; Student R&amp;D Advisory",
      "crs.nextDesc": "Reach out via official university channels regarding course syllabi, TÜBİTAK 2209 proposals, or industrial site visits.",
      "crs.nextBtn1": "Get in Touch",
      "crs.nextBtn2": "View Publications",
      "crs.factsTag": "AT A GLANCE",
      "crs.fact1Label": "Active Courses",
      "crs.fact1Val": "06 Courses",
      "crs.fact2Label": "Level",
      "crs.fact2Val": "TSVS · Associate",
      "crs.fact3Label": "Approach",
      "crs.fact3Val": "Theory + Field Cases",
      "crs.fact4Label": "Mentorship",
      "crs.fact4Val": "TÜBİTAK 2209 &amp; TTO",
      "crs.factsLink": "Office &amp; Contact",
      "crs.c1Tag": "COURSE 01 · TSVS",
      "crs.c2Tag": "COURSE 02 · TSVS",
      "crs.c3Tag": "COURSE 03 · TSVS",
      "crs.c4Tag": "COURSE 04 · RAIL SYSTEMS",
      "crs.c5Tag": "COURSE 05 · TRAFFIC ENG.",
      "crs.c6Tag": "COURSE 06 · QUALITY &amp; STANDARDS",
      "crs.m1Tag": "01 · FIELD INTEGRATION",
      "crs.m2Tag": "02 · PROJECT-BASED LEARNING",
      "crs.m3Tag": "03 · INDUSTRY READINESS",

      "cnt.crumb": "Contact &amp; Application",
      "cnt.kicker": "OFFICIAL ACADEMIC &amp; TTO COMMUNICATION CHANNELS",
      "cnt.title": 'Contact &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Collaboration Terminal</span>',
      "cnt.lead": "Connect via official Samsun University channels or prepare a structured corporate consultancy brief for light-rail engineering, transportation research, and industrial R&D.",
      "cnt.labelTimeline": "TARGET TIMELINE",
      "cnt.tl1": "Immediate Discovery (1–2 Weeks)",
      "cnt.tl2": "Medium-Term Project (1–3 Months)",
      "cnt.tl3": "Strategic TTO Partnership (3–12 Months)",
      "cnt.campus": "Ballıca Campus, 19 Mayıs / Samsun, Türkiye",
      "cnt.protocolTag": "OFFICIAL PROTOCOL &amp; NDA",
      "cnt.protocolTitle": "Confidentiality &amp; Rapid Preliminary Review",
      "cnt.protocolDesc": "All industrial diagnostics and contracted advisory engagements are governed under official Samsun University Technology Transfer Office (TTO) agreements and NDA protection.",
      "cnt.toConsult": "Consultancy Protocol (4 Phases)",
      "cnt.factsTag": "AT A GLANCE",
      "cnt.fact1Label": "Official Email",
      "cnt.fact1Val": "alisamet.ayvaz@samsun.edu.tr",
      "cnt.fact2Label": "Phone",
      "cnt.fact2Val": "+90 (362) 313 0055 / 2605",
      "cnt.fact3Label": "Campus",
      "cnt.fact3Val": "Ballıca · 19 Mayıs / Samsun",
      "cnt.fact4Label": "Governance",
      "cnt.fact4Val": "Samsun Univ. TTO &amp; NDA",
      "cnt.ttoPortal": "SAMSUN UNIVERSITY TTO PORTAL",
      "cnt.socialShort": "Social &amp; Academic:",
      "cnt.socialFooter": "SOCIAL MEDIA &amp; ACADEMIC PROFILES",
      "cnt.nextTag": "CONSULTANCY DOSSIER",
      "cnt.nextTitle": "4-Phase Academic Consultancy Protocol &amp; References",
      "cnt.nextDesc": "Review the 4-phase TTO engagement model, advisory pillars, and verified industry references prior to your discovery call.",
      "cnt.nextBtn1": "View Consultancy",
      "cnt.nextBtn2": "Projects",

      "consult.formTag": "CORPORATE INQUIRY",
      "consult.formStatus": '<span class="nabiz-nokta"></span>OPEN TO NEW INDUSTRY INQUIRIES',
      "consult.formTitle": "Prepare Corporate Consultancy Brief",
      "consult.formDesc": "Outline your company's project bottleneck, R&D initiative, or capacity growth objective to initiate an official university-industry consultation.",
      "consult.labelCompany": "COMPANY / ORGANIZATION",
      "consult.phCompany": "e.g. Karadeniz Machinery Inc.",
      "consult.labelContact": "CONTACT PERSON &amp; EMAIL / PHONE",
      "consult.phContact": "Full Name · Email / Phone",
      "consult.labelDomain": "CONSULTANCY DOMAIN",
      "consult.opt1": "Project Progress & Process Management Consultancy",
      "consult.opt2": "Company Growth & Scaling Strategy",
      "consult.opt3": "Production Efficiency, Quality & Maintenance System",
      "consult.opt4": "R&D, Technology Transfer & Institutionalization",
      "consult.opt5": "Samsun University TTO Corporate Collaboration",
      "consult.labelScope": "PROJECT PROGRESSION / GROWTH OBJECTIVE",
      "consult.phScope": "Briefly summarize the bottleneck, capacity expansion, or quality/efficiency goal you wish to address...",
      "consult.submitBtn": "Draft Email Inquiry",
      "consult.copyBtn": "Copy Summary",
      "consult.fbTitle": "INQUIRY BRIEF READY",
      "consult.fbDesc": "If your desktop mail client did not open automatically, you can send via Gmail Web:",
      "consult.fbGmail": "Send via Gmail ↗",
      "consult.recipientLine": "Recipient: <strong>alisamet.ayvaz@samsun.edu.tr</strong> · Samsun University TSVS &amp; TTO",

      "con.crumb": "Consultancy Dossier",
      "con.kicker": "UNIVERSITY-INDUSTRY COLLABORATION · SAMSUN UNIVERSITY TTO",
      "con.title": 'Academic Consultancy &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Industrial Growth</span>',
      "con.lead": "Structured engineering advisory delivered through Samsun University Technology Transfer Office (TTO) covering milestone governance, factory capacity scaling, quality systems, and industrial green transition.",
      "con.ch1Tag": "01 · ADVISORY PILLARS",
      "con.ch1Title": "Four Core Consultancy Domains",
      "con.ch2Tag": "02 · ENGAGEMENT PROTOCOL",
      "con.ch2Title": "Official TTO &amp; NDA Collaboration Workflow",
      "con.ch3Tag": "03 · VERIFIED REFERENCES",
      "con.ch3Title": "Institutional Partnerships &amp; Project Portfolio (01–06)",
      "con.ctaBrief": "Open Corporate Inquiry Form",
      "con.ctaCv": "View Academic Biography",
      "con.factsTag": "AT A GLANCE",
      "con.fact1Label": "Advisory Pillars",
      "con.fact1Val": "04 Core Domains",
      "con.fact2Label": "Workflow",
      "con.fact2Val": "04 Phases · NDA Protected",
      "con.fact3Label": "References",
      "con.fact3Val": "06 Verified Partners",
      "con.fact4Label": "Footprint",
      "con.fact4Val": "18 Provinces · 67+ Projects",
      "con.factsLink": "Go to Inquiry Form",
      "con.pill1": "Service Scope",
      "con.pill2": "Engagement Protocol",
      "con.pill3": "Verified References",
      "con.pill4": "Cities Map",
      "con.ax1Tag": "01 · PROJECT MANAGEMENT",
      "con.ax1Title": "Project Progress &amp; Milestone Governance",
      "con.ax1Desc": "Structuring work breakdown packages for ongoing corporate projects, early bottleneck diagnostics, and on-site milestone auditing.",
      "con.ax2Tag": "02 · CAPACITY &amp; EFFICIENCY",
      "con.ax2Title": "Company Growth &amp; Production Engineering",
      "con.ax2Desc": "Factory line balancing, preventive maintenance optimization, unit-cost reduction, and Statistical Process Control (SPC) deployment.",
      "con.ax3Tag": "03 · GREEN TRANSITION &amp; R&amp;D",
      "con.ax3Title": "TÜBİTAK 1831 &amp; EU COST Aligned Technology Transfer",
      "con.ax3Desc": "Decarbonization, energy efficiency, and scientific feasibility dossiers for university-industry R&amp;D grant applications.",
      "con.ax4Tag": "04 · TRANSPORTATION &amp; INFRASTRUCTURE",
      "con.ax4Title": "Rail Systems &amp; Mobility Infrastructure Advisory",
      "con.ax4Desc": "Tramway superstructure, curve lubrication economics, urban corridor capacity modeling, and ANN-based traffic safety studies.",
      "con.ph1Title": "Discovery &amp; NDA",
      "con.ph1Desc": "A confidentiality protocol is executed under Samsun University TTO and the technical scope is defined.",
      "con.ph2Title": "Field Audit &amp; KPIs",
      "con.ph2Desc": "Existing operational and shop-floor data are analyzed to set measurable growth targets and timelines.",
      "con.ph3Title": "Execution &amp; Review",
      "con.ph3Desc": "Engineering solutions are deployed on site with the partner team and tracked via weekly milestone reports.",
      "con.ph4Title": "Handover &amp; Scaling",
      "con.ph4Desc": "Capacity expansions and cost improvements are delivered as an institutional management playbook.",
      "con.ref1Alt": "Öz İnan Asansör Consultancy Project",
      "con.ref1Code": "REF · 01 / INDUSTRY",
      "con.ref1Stat": "COMPLETED",
      "con.ref1Title": "Öz İnan Asansör — Project &amp; Quality Consultancy",
      "con.ref1Desc": "Production planning, manufacturing quality assurance, and process standardization under Samsun University academic consultancy.",
      "con.ref2Alt": "Samsun University TTO Industrial Project",
      "con.ref2Code": "REF · 02 / TTO R&amp;D",
      "con.ref2Title": "Samsun University TTO — Corporate R&amp;D",
      "con.ref2Desc": "University-industry project matchmaking, technology transfer contracts, and industrial milestone coordination.",
      "con.ref3Alt": "TÜBİTAK 1831 and ÜSİMP Green Innovation Mentorship",
      "con.ref3Code": "REF · 03 / TÜBİTAK 1831",
      "con.ref3Stat": "ACTIVE MENTOR",
      "con.ref3Title": "TÜBİTAK 1831 &amp; ÜSİMP Green Innovation",
      "con.ref3Desc": "Decarbonization and green transition commercialization mentorship for SMEs and regional manufacturers.",
      "con.ref4Alt": "EU COST Action CA23101 BOPALiM",
      "con.ref4Code": "REF · 04 / EU COST",
      "con.ref4Stat": "INTERNATIONAL",
      "con.ref4Title": "EU COST Action CA23101 (BOPALiM)",
      "con.ref4Desc": "European Cooperation in Science and Technology working group membership and cross-border sustainable mobility research.",
      "con.ref5Alt": "SAMULAŞ Light Rail Curve Lubrication and Maintenance",
      "con.ref5Code": "REF · 05 / RAIL TRANSIT",
      "con.ref5Title": "SAMULAŞ — Track Care &amp; Curve Lubrication",
      "con.ref5Desc": "Tramway superstructure maintenance, tight-radius curve lubrication systems, and cost-benefit optimization.",
      "con.ref6Alt": "Samsun Metropolitan Municipality Transportation Master Plan",
      "con.ref6Code": "REF · 06 / MUNICIPALITY",
      "con.ref6Title": "Samsun Metropolitan — Mobility Master Plans",
      "con.ref6Desc": "City-scale transportation master planning, transit route optimization, smart junctions, and geometric safety engineering.",
      "con.nextTag": "CORPORATE INQUIRY TERMINAL",
      "con.nextTitle": "Initiate a Corporate Consultancy Application &amp; NDA Review",
      "con.nextDesc": "Complete the official TTO inquiry builder for project milestone governance, capacity scaling, or joint R&amp;D.",
      "con.nextBtn1": "Open Inquiry Form",
      "con.nextBtn2": "Projects",

      "pub.crumb": "Publication Archive",
      "pub.kicker": "SCIENTIFIC CORPUS · 2018–2026",
      "pub.title": 'Scientific Publications, Papers &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">M.Sc. Thesis</span>',
      "pub.lead": "Complete indexed archive spanning railway curve tribology, geometric corridor optimization, ANN intersection modeling, and PEP Ti-6Al-4V surface engineering with 1-click APA 7 citations.",
      "pub.searchPh": "Search title, author, journal, or year...",
      "pub.fAll": 'All <span class="yazi-mono ms-1">[8]</span>',
      "pub.fRail": 'Rail Systems <span class="yazi-mono ms-1">[3]</span>',
      "pub.fGeo": 'Traffic &amp; Geometry <span class="yazi-mono ms-1">[3]</span>',
      "pub.fMat": 'Materials <span class="yazi-mono ms-1">[1]</span>',
      "pub.fThesis": 'ANN Thesis <span class="yazi-mono ms-1">[1]</span>',
      "pub.countLabel": "Indexed Works",
      "pub.copyApa": "Copy APA Citation",
      "pub.detailsToggle": "Methodology & Key Findings",
      "pub.emptyMsg": "No scientific works match your current query.",
      "pub.factsTag": "AT A GLANCE · GOOGLE SCHOLAR",
      "pub.citationsLabel": "Citations",
      "pub.worksLabel": "Indexed Works",
      "pub.worksVal": "08 Works",
      "pub.periodLabel": "Period",
      "pub.periodVal": "2018 – 2026",
      "pub.scholarBtn": "Open Profile",
      "pub.filterAria": "Publication Categories",
      "pub.pill1": "Publications Archive (08)",
      "pub.pill2": "Courses &amp; Mentorship",
      "pub.p1Tag": "N°01 · MATERIALS &amp; SURFACE · METAL 2026",
      "pub.p1Date": "2026 · BRNO, CZECHIA",
      "pub.p1Authors": "Authors: A. Önder, İ. H. Karakılıç, <strong>A. S. Ayvaz</strong> · METAL 2026 Congress",
      "pub.p1Abstract": "International congress paper examining surface roughness evolution, microstructure morphology, and wettability enhancement of Ti-6Al-4V titanium alloy after Plasma Electrolytic Polishing (PEP).",
      "pub.p1Detail": "Characterizes surface roughness reduction, increased wettability under experimental PEP parameters, and contributions to aerospace and medical precision manufacturing tolerances.",
      "pub.p2Tag": "N°02 · RAIL SYSTEMS · JOURNALNX",
      "pub.p2Date": "2023 · VOL. 9, ISSUE 4",
      "pub.p2Authors": "Authors: <strong>Ali Samet Ayvaz</strong>, Nermin Köksal · JournalNX (Vol. 9, Issue 4)",
      "pub.p2Abstract": "Wear dynamics of switches and crossings in tramway operations, periodic maintenance strategies for frog components, and track safety optimization.",
      "pub.p2Detail": "Analyzes switch-crossing failures across active tramway corridors using field records to establish preventive grinding and fastening torque maintenance intervals.",
      "pub.p3Tag": "N°03 · RAIL SYSTEMS · IJIERT",
      "pub.p3Date": "2022 · INTERNATIONAL",
      "pub.p3Authors": "Authors: <strong>Ali Samet Ayvaz</strong>, Mohammad Alalou · IJIERT",
      "pub.p3Abstract": "Critical role of track gauge adjustment in ride safety, wheel-rail contact mechanics, and lifecycle maintenance costs across railway and light-rail operations.",
      "pub.p3Detail": "Evaluates the impact of 1435 mm standard track gauge deviations on dynamic lateral forces and railhead fatigue through a systematic maintenance matrix.",
      "pub.p4Tag": "N°04 · TRAFFIC &amp; GEOMETRY · IJIERT",
      "pub.p4Date": "2022 · SAMSUN CORRIDOR",
      "pub.p4Authors": "Author: <strong>Ali Samet Ayvaz</strong> · IJIERT",
      "pub.p4Abstract": "Geometric roadway arrangement study resolving pedestrian-vehicle conflicts between Samsun's Ismet Inonu Boulevard arterial and the OMU Rectorate tramway stop.",
      "pub.p4Detail": "Examines peak-hour pedestrian crossings and tram station clearances via field measurements to propose safe lane continuity and stop-bay geometry.",
      "pub.p5Tag": "N°05 · TRAFFIC &amp; GEOMETRY · JOURNALNX",
      "pub.p5Date": "2022 · BAFRA",
      "pub.p5Authors": "Author: <strong>Ali Samet Ayvaz</strong> · JournalNX",
      "pub.p5Abstract": "Urban transportation planning model improving traffic flow safety, parking discipline, and geometric street capacity across three arterial streets in Bafra, Samsun.",
      "pub.p5Detail": "Demonstrates that uncontrolled double-parking reduces road capacity by up to 40%, proposing one-way circulation and pedestrian-prioritized street templates.",
      "pub.p6Tag": "N°06 · RAIL SYSTEMS · COST-BENEFIT",
      "pub.p6Date": "2021 · JOURNALNX",
      "pub.p6Authors": "Authors: Mohammad Alalou, <strong>Ali Samet Ayvaz</strong> · JournalNX",
      "pub.p6Abstract": "Economic assessment of wayside curve lubrication systems on tight-radius rail curves for extending wheel-rail service life and reducing operating costs.",
      "pub.p6Detail": "Establishes the positive cost-benefit balance between curve lubrication unit capital outlay, deferred rail renewal, and traction energy savings.",
      "pub.p7Tag": "N°07 · TRAFFIC &amp; GEOMETRY · CONFERENCE PAPER",
      "pub.p7Date": "2019 · PROCEEDINGS",
      "pub.p7Authors": "Author: <strong>Ali Samet Ayvaz</strong>",
      "pub.p7Abstract": "Engineering investigation into how horizontal curve, vertical grade, and sight-distance deficiencies in highway geometric standards correlate with traffic accidents.",
      "pub.p7Detail": "Maps accident blackspots against geometric design criteria to formulate targeted roadway geometry remediation recommendations.",
      "pub.p8Tag": "N°08 · NEURAL NETWORKS · M.SC. THESIS",
      "pub.p8Date": "2018 · OMU GRADUATE SCHOOL",
      "pub.p8Title": "Modeling Traffic Delays at Unsignalized Intersections Using Artificial Neural Networks",
      "pub.p8Authors": "Author: <strong>Ali Samet Ayvaz</strong> · Ondokuz Mayıs University Graduate School of Sciences",
      "pub.p8Abstract": "Artificial Neural Network (ANN) vehicle delay prediction model built from field-observed traffic flow parameters at unsignalized at-grade intersections.",
      "pub.p8Detail": "Validates that a Multi-Layer Perceptron (MLP) trained on approach traffic volumes and gap acceptance intervals forecasts junction delays with higher R² than classical analytical models.",
      "pub.p8Ref": "Ayvaz, A. S. (2018). M.Sc. Thesis, Ondokuz Mayıs University.",
      "pub.nextTag": "ACADEMIC TEACHING",
      "pub.nextTitle": "Course Portfolio, Field Cases &amp; Student R&amp;D Mentorship",
      "pub.nextDesc": "Explore the associate-degree courses translating railway maintenance, intersection geometry, and quality assurance research into practice.",
      "pub.nextBtn1": "Explore Courses",
      "pub.nextBtn2": "Consultancy",

      "footer.indexLabel": "MONOGRAPH INDEX · 9 PAGES",
      "footer.navHome": "Home",
      "footer.navConsult": "Consultancy",
      "footer.navAbout": "About",
      "footer.navCareer": "Career",
      "footer.navProjects": "Projects",
      "footer.navPubs": "Publications",
      "footer.navCourses": "Courses",
      "footer.navCv": "CV",
      "footer.navContact": "Contact",
      "contact.tag": "CONTACT",
      "contact.title": "Direct Channels for Academic &amp; Corporate Inquiries",
      "contact.copyBadge": "Copy",
      "contact.openPage": "Contact &amp; Application Page",
      "contact.printBtn": "Print / PDF Profile",
      "contact.cardTag": "INSTITUTIONAL ADDRESS &amp; PROFILES",
      "contact.uniName": "Samsun University",
      "contact.schoolName": "Technical Sciences Vocational School",
      "contact.deptName": "Dept. of Motor Vehicles &amp; Transportation Technologies",
      "contact.avesis": "AVESİS ACADEMIC PROFILE",
      "contact.scholar": "GOOGLE SCHOLAR PROFILE",
      "contact.copyright": "© 2026 Lecturer Ali Samet Ayvaz · Samsun University",
      "contact.colophon": "Samsun University Front-End Software Development · <strong>Advanced CSS Final Project</strong> (Lecturer <strong>Ferhat Perçin</strong>)",

      "toast.default": "Copied to clipboard!",
      "toast.emailCopied": "Copied email: alisamet.ayvaz@samsun.edu.tr",
      "toast.apaCopied": "APA citation copied to clipboard.",
      "toast.briefCopied": "Consultancy brief copied to clipboard!",
      "ui.bttAria": "Back to Top",
      "ui.closeAria": "Close",
      "ui.socialAria": "Social Media & Academic Profiles",
      "ui.subpagesAria": "Subpages"
    }
  };

  const SUPPORTED_LANGS = ["en", "tr", "de", "ru", "ar", "fr", "es"];

  const SUBPAGE_RUNTIME = {
    tr: {
      defaultCompany: "Kurumsal Başvuru",
      defaultDomain: "Akademik Danışmanlık",
      phCompany: "[Şirket / Kurum Adı]",
      phContact: "[Yetkili Ad Soyad & İletişim]",
      phTimeline: "Ön görüşmede belirlenecek",
      phScope: "[Proje kapsamı ve teknik ihtiyaç özeti]",
      briefGreeting: "Sayın Öğr. Gör. Ali Samet Ayvaz,",
      briefIntro: "Samsun Üniversitesi üniversite-sanayi iş birliği / akademik danışmanlık kapsamında şirketimiz için ön görüşme talep ediyoruz.",
      briefLabelCompany: "Şirket / Kurum",
      briefLabelContact: "Yetkili & İletişim",
      briefLabelDomain: "Danışmanlık Alanı",
      briefLabelTimeline: "Hedef Takvim",
      briefLabelScope: "Proje Kapsamı & Hedef",
      briefClosing: "Saygılarımızla.",
      briefSubjectPrefix: "Akademik Danışmanlık Talebi"
    },
    en: {
      defaultCompany: "Corporate Partner",
      defaultDomain: "Academic Consultancy",
      phCompany: "[Company / Organization]",
      phContact: "[Contact Person & Phone/Email]",
      phTimeline: "To be discussed",
      phScope: "[Project scope & engineering objective]",
      briefGreeting: "Dear Lecturer Ali Samet Ayvaz,",
      briefIntro: "We would like to request a preliminary consultation regarding academic consultancy / university-industry collaboration at Samsun University.",
      briefLabelCompany: "Company / Organization",
      briefLabelContact: "Contact Person",
      briefLabelDomain: "Consultancy Domain",
      briefLabelTimeline: "Target Timeline",
      briefLabelScope: "Project Scope & Target",
      briefClosing: "Best regards.",
      briefSubjectPrefix: "Academic Consultancy Request"
    }
  };

  function getPack(lang) {
    return (window.CODEX_I18N_PACKS && window.CODEX_I18N_PACKS[lang]) || null;
  }

  function getDict(lang) {
    const base = SUBPAGE_I18N.en;
    if (lang === "tr") return Object.assign({}, base, SUBPAGE_I18N.tr);
    if (lang === "en") return base;
    const pack = getPack(lang);
    return pack && pack.subpage ? Object.assign({}, base, pack.subpage) : base;
  }

  function getRuntime(lang) {
    const base = SUBPAGE_RUNTIME.en;
    if (lang === "tr") return Object.assign({}, base, SUBPAGE_RUNTIME.tr);
    if (lang === "en") return base;
    const pack = getPack(lang);
    return pack && pack.runtime ? Object.assign({}, base, pack.runtime) : base;
  }

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("codex-lang-v3");
    if (SUPPORTED_LANGS.includes(saved)) currentLang = saved;
  } catch {
    currentLang = "en";
  }

  function showToast(msg) {
    const toastEl = document.getElementById("codexToast");
    const msgEl = document.getElementById("codexToastMsg");
    if (!toastEl || !msgEl) return;
    msgEl.textContent = msg;
    if (window.bootstrap?.Toast) {
      window.bootstrap.Toast.getOrCreateInstance(toastEl).show();
    }
  }

  async function copyTextReliable(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {

    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function initThemeAndLanguage() {
    const themeToggle = document.getElementById("themeToggle");
    const themeLabel = document.getElementById("theme-label");
    const iconObsidian = document.getElementById("icon-obsidian");
    const iconParchment = document.getElementById("icon-parchment");
    const langToggle = document.getElementById("langToggle");
    const langLabel = document.getElementById("lang-label");
    const pageKey = document.body.getAttribute("data-page") || "about";

    function syncThemeUI() {
      const theme = document.documentElement.getAttribute("data-codex-theme") || "parchment";
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", theme === "obsidian" ? "#14110f" : "#f3ead6");

      const dict = getDict(currentLang);
      if (theme === "parchment") {
        iconObsidian?.classList.remove("d-none");
        iconParchment?.classList.add("d-none");
        if (themeLabel) themeLabel.textContent = dict["btn.themeObsidian"];
      } else {
        iconObsidian?.classList.add("d-none");
        iconParchment?.classList.remove("d-none");
        if (themeLabel) themeLabel.textContent = dict["btn.theme"];
      }
    }

    function applyLanguage(lang) {
      currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
      try {
        localStorage.setItem("codex-lang-v3", currentLang);
      } catch {

      }

      const dict = getDict(currentLang);
      const titleKey = `doc.title.${pageKey}`;
      if (dict[titleKey]) document.title = dict[titleKey];
      if (langLabel) langLabel.textContent = currentLang.toUpperCase();

      document.querySelectorAll(".dil-secenek[data-lang-select]").forEach((opt) => {
        const isAct = opt.getAttribute("data-lang-select") === currentLang;
        opt.classList.toggle("active", isAct);
        opt.setAttribute("aria-current", isAct ? "true" : "false");
      });

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
      });

      document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        const key = el.getAttribute("data-i18n-alt");
        if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
      });

      document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const key = el.getAttribute("data-i18n-title");
        if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
      });

      syncThemeUI();
    }

    applyLanguage(currentLang);
    document.documentElement.classList.remove("i18n-bekliyor");

    themeToggle?.addEventListener("click", () => {
      const html = document.documentElement;
      const nextTheme = (html.getAttribute("data-codex-theme") || "parchment") === "parchment" ? "obsidian" : "parchment";
      html.setAttribute("data-codex-theme", nextTheme);
      try {
        localStorage.setItem("codex-theme-v3", nextTheme);
      } catch {

      }
      syncThemeUI();
    });

    const langOptions = document.querySelectorAll(".dil-secenek[data-lang-select]");
    if (langOptions.length) {
      langOptions.forEach((opt) => {
        opt.addEventListener("click", () => {
          applyLanguage(opt.getAttribute("data-lang-select") || "en");
        });
      });
    } else {
      langToggle?.addEventListener("click", () => {
        applyLanguage(currentLang === "tr" ? "en" : "tr");
      });
    }
  }

  function initCursor() {
    const dot = document.getElementById("cursor-dot");
    const compass = document.getElementById("cursor-compass");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || !dot || !compass) return;

    let mx = -100, my = -100, cx = -100, cy = -100, rafId = null;

    function tick() {
      cx += (mx - cx) * 0.20;
      cy += (my - cy) * 0.20;
      compass.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mx - cx) > 0.25 || Math.abs(my - cy) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!document.body.classList.contains("imlec-gorunur")) {
        cx = mx;
        cy = my;
        document.body.classList.add("imlec-gorunur");
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });

    window.addEventListener("mousedown", () => document.body.classList.add("imlec-basili"));
    window.addEventListener("mouseup", () => document.body.classList.remove("imlec-basili"));
    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("imlec-gorunur", "imlec-uzerinde", "imlec-basili", "imlec-yazi");
    });

    const interactiveSel = "a, button, summary, .monografi-kart, .referans-kart, .alt-sayfa-proje-kart, .ders-modul-karti, .kariyer-matris-kart";
    const textSel = "input, textarea, select";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest?.(textSel)) document.body.classList.add("imlec-yazi");
      else if (e.target.closest?.(interactiveSel)) document.body.classList.add("imlec-uzerinde");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest?.(textSel)) document.body.classList.remove("imlec-yazi");
      else if (e.target.closest?.(interactiveSel)) document.body.classList.remove("imlec-uzerinde");
    });
  }

  function initScrollAndUtilities() {
    const progressBar = document.getElementById("scrollProgressBar");
    const nav = document.getElementById("mainNav");
    const navCollapse = document.getElementById("codexNavMenu");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const bttCircle = document.getElementById("bttProgressCircle");
    const bttCircumference = 2 * Math.PI * 20;

    if (bttCircle) {
      bttCircle.style.strokeDasharray = `${bttCircumference}`;
      bttCircle.style.strokeDashoffset = `${bttCircumference}`;
    }

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      if (progressBar) progressBar.style.width = `${(pct * 100).toFixed(2)}%`;
      if (nav) nav.classList.toggle("kaydirildi", scrollY > 40);
      if (backToTopBtn) backToTopBtn.classList.toggle("gorunur", scrollY > 360);
      if (bttCircle) bttCircle.style.strokeDashoffset = `${(bttCircumference * (1 - pct)).toFixed(2)}`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll(".ust-menu .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
          const inst = window.bootstrap.Collapse.getInstance(navCollapse) || new window.bootstrap.Collapse(navCollapse, { toggle: false });
          inst.hide();
        }
      });
    });

    document.body.classList.add("js-belirme-hazir");
    const reveals = Array.from(document.querySelectorAll(".yukari-belir"));
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gorunur");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("gorunur"));
    }

    document.getElementById("printProfileBtn")?.addEventListener("click", () => window.print());

    const copyEmailBtn = document.getElementById("copyEmailBtn");
    copyEmailBtn?.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "alisamet.ayvaz@samsun.edu.tr";
      await copyTextReliable(email);
      showToast(getDict(currentLang)["toast.emailCopied"]);
    });
  }

  function initPublicationArchive() {
    const cards = Array.from(document.querySelectorAll(".monografi-yayin-kart"));
    if (!cards.length) return;

    const filterBtns = Array.from(document.querySelectorAll("#pubArchiveFilter .filtre-buton"));
    const searchInput = document.getElementById("pubArchiveSearch");
    const countEl = document.getElementById("pubArchiveCount");
    const emptyEl = document.getElementById("pubArchiveEmpty");
    let activeFilter = "all";

    function applyFilterAndSearch() {
      const q = (searchInput?.value || "").trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const cat = card.getAttribute("data-category") || "";
        const text = card.textContent.toLowerCase();
        const matchesCat = activeFilter === "all" || cat === activeFilter;
        const matchesSearch = !q || text.includes(q);
        const show = matchesCat && matchesSearch;
        card.classList.toggle("d-none", !show);
        if (show) visibleCount++;
      });

      if (countEl) countEl.textContent = String(visibleCount);
      if (emptyEl) emptyEl.classList.toggle("d-none", visibleCount > 0);
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter") || "all";
        applyFilterAndSearch();
      });
    });

    searchInput?.addEventListener("input", applyFilterAndSearch);

    document.querySelectorAll(".apa-kopyala-buton").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const apa = btn.getAttribute("data-apa") || "";
        if (!apa) return;
        await copyTextReliable(apa);
        showToast(getDict(currentLang)["toast.apaCopied"]);
      });
    });

    applyFilterAndSearch();
  }

  function initProjectFilter() {
    const filterGroup = document.getElementById("projFilterGroup");
    const items = Array.from(document.querySelectorAll("#subpageProjectsList [data-proj-cat]"));
    if (!filterGroup || !items.length) return;

    const buttons = Array.from(filterGroup.querySelectorAll("[data-proj-filter]"));
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-proj-filter") || "all";
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        items.forEach((card) => {
          const cat = card.getAttribute("data-proj-cat") || "";
          card.classList.toggle("d-none", filter !== "all" && cat !== filter);
        });
      });
    });
  }

  function initConsultancyBriefForm() {
    const form = document.getElementById("consultancyBriefForm");
    if (!form) return;

    const companyInput = document.getElementById("consultCompany");
    const contactInput = document.getElementById("consultContact");
    const domainSelect = document.getElementById("consultDomain");
    const timelineSelect = document.getElementById("consultTimeline");
    const scopeInput = document.getElementById("consultScope");
    const copyBriefBtn = document.getElementById("copyConsultBriefBtn");
    const feedbackBox = document.getElementById("consultFormFeedback");
    const gmailBtn = document.getElementById("openGmailBriefBtn");

    try {
      const params = new URLSearchParams(window.location.search);
      const requestedDomain = params.get("domain");
      if (requestedDomain && domainSelect) {
        const matched = Array.from(domainSelect.options).find((opt) => opt.value === requestedDomain);
        if (matched) domainSelect.value = matched.value;
      }
    } catch {

    }

    function buildBriefText() {
      const rt = getRuntime(currentLang);
      const company = companyInput?.value.trim() || rt.phCompany;
      const contact = contactInput?.value.trim() || rt.phContact;
      const domain = domainSelect?.options?.[domainSelect.selectedIndex]?.textContent?.trim() || domainSelect?.value || rt.defaultDomain;
      const timeline = timelineSelect?.options?.[timelineSelect.selectedIndex]?.textContent?.trim() || timelineSelect?.value || rt.phTimeline;
      const scope = scopeInput?.value.trim() || rt.phScope;

      return [
        rt.briefGreeting,
        "",
        rt.briefIntro,
        "",
        `${rt.briefLabelCompany}: ${company}`,
        `${rt.briefLabelContact}: ${contact}`,
        `${rt.briefLabelDomain}: ${domain}`,
        `${rt.briefLabelTimeline}: ${timeline}`,
        `${rt.briefLabelScope}: ${scope}`,
        "",
        rt.briefClosing
      ].join("\n");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rt = getRuntime(currentLang);
      const company = companyInput?.value.trim() || rt.defaultCompany;
      const domain = domainSelect?.options?.[domainSelect.selectedIndex]?.textContent?.trim() || domainSelect?.value || rt.defaultDomain;
      const subjectText = `${rt.briefSubjectPrefix} — ${company} (${domain})`;
      const subject = encodeURIComponent(subjectText);
      const bodyRaw = buildBriefText();
      const body = encodeURIComponent(bodyRaw);

      await copyTextReliable(bodyRaw);
      showToast(getDict(currentLang)["toast.briefCopied"]);

      if (gmailBtn) {
        gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=alisamet.ayvaz@samsun.edu.tr&su=${subject}&body=${body}`;
      }
      feedbackBox?.classList.remove("d-none");

      const mailtoUri = `mailto:alisamet.ayvaz@samsun.edu.tr?subject=${subject}&body=${body}`;
      window.location.href = mailtoUri;
    });

    copyBriefBtn?.addEventListener("click", async () => {
      await copyTextReliable(buildBriefText());
      showToast(getDict(currentLang)["toast.briefCopied"]);
    });
  }

  function initSectionSpy() {
    const links = Array.from(document.querySelectorAll('.alt-sayfa-hap-link[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) return;

    const targets = links
      .map((link) => {
        const id = link.getAttribute("href").slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    if (!targets.length) return;

    const setActive = (id) => {
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    targets.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndLanguage();
    initCursor();
    initScrollAndUtilities();
    initSectionSpy();
    initPublicationArchive();
    initProjectFilter();
    initConsultancyBriefForm();
  });
})();
