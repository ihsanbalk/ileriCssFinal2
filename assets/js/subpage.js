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

      "car.crumb": "Kariyer Kronolojisi",
      "car.kicker": "KARİYER GEÇMİŞİ · 2006 – 2026",
      "car.title": 'Akademik ve Mesleki <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Kariyer Yolculuğu</span>',
      "car.lead": "Karadeniz Teknik Üniversitesi lisans formasyonundan SAMULAŞ Hafif Raylı Sistem hat bakım şefliğine, Samsun Büyükşehir Belediyesi ulaşım ana planlarından Samsun Üniversitesi akademik liderliğine uzanan 20 yıllık teknik ve yönetsel gelişim.",
      "car.m1": "KESİNTİSİZ MÜHENDİSLİK",
      "car.m2": "STRATEJİK İSTASYON",
      "car.m3": "SAHA VE AKADEMİ",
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

      "footer.navHome": "Ana Sayfa",
      "footer.navConsult": "Danışmanlık",
      "footer.navAbout": "Hakkında",
      "footer.navCareer": "Kariyer",
      "footer.navProjects": "Projeler",
      "footer.navPubs": "Yayınlar",
      "footer.navCourses": "Dersler",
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

      "toast.emailCopied": "E-posta adresi kopyalandı: alisamet.ayvaz@samsun.edu.tr",
      "toast.apaCopied": "APA atıf künyesi panoya kopyalandı.",
      "toast.briefCopied": "Danışmanlık talep özeti panoya kopyalandı!"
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

      "car.crumb": "Career Chronology",
      "car.kicker": "CAREER RECORD · 2006 – 2026",
      "car.title": 'Academic &amp; Professional <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Career Journey</span>',
      "car.lead": "Twenty years of progressive engineering and leadership spanning B.Sc. Civil Engineering formation at KTU, light-rail maintenance command at SAMULAŞ, metropolitan master planning, and senior academic governance at Samsun University.",
      "car.m1": "YEARS ENGINEERING ARC",
      "car.m2": "STRATEGIC STATIONS",
      "car.m3": "FIELD &amp; ACADEMIA",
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

      "consult.formTag": "CORPORATE INQUIRY",
      "consult.formStatus": '<span class="nabiz-nokta"></span>OPEN TO NEW INDUSTRY INQUIRIES',
      "consult.formTitle": "Prepare Corporate Consultancy Brief",
      "consult.formDesc": "Outline your company's project bottleneck, R&D initiative, or capacity growth objective to initiate an official university-industry consultation.",
      "consult.labelCompany": "COMPANY / ORGANIZATION",
      "consult.phCompany": "e.g. Karadeniz Machinery Inc.",
      "consult.labelContact": "CONTACT PERSON &amp; EMAIL / PHONE",
      "consult.phContact": "Full Name · Email / Phone",
      "consult.labelDomain": "CONSULTANCY DOMAIN",
      "consult.opt1": "Proje İlerleyişi & Süreç Yönetimi Danışmanlığı",
      "consult.opt2": "Şirket Büyümesi & Ölçeklenme Stratejisi",
      "consult.opt3": "Üretim Verimliliği, Kalite & Bakım Sistemi",
      "consult.opt4": "Ar-Ge, Teknoloji Transferi & Kurumsallaşma",
      "consult.opt5": "Samsun Üniversitesi TTO Kurumsal İş Birliği",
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

      "footer.navHome": "Home",
      "footer.navConsult": "Consultancy",
      "footer.navAbout": "About",
      "footer.navCareer": "Career",
      "footer.navProjects": "Projects",
      "footer.navPubs": "Publications",
      "footer.navCourses": "Courses",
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

      "toast.emailCopied": "Copied email: alisamet.ayvaz@samsun.edu.tr",
      "toast.apaCopied": "APA citation copied to clipboard.",
      "toast.briefCopied": "Consultancy brief copied to clipboard!"
    }
  };

  let currentLang = "tr";
  try {
    currentLang = localStorage.getItem("codex-lang") === "en" ? "en" : "tr";
  } catch {
    currentLang = "tr";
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

      if (theme === "parchment") {
        iconObsidian?.classList.remove("d-none");
        iconParchment?.classList.add("d-none");
        if (themeLabel) themeLabel.textContent = SUBPAGE_I18N[currentLang]["btn.themeObsidian"];
      } else {
        iconObsidian?.classList.add("d-none");
        iconParchment?.classList.remove("d-none");
        if (themeLabel) themeLabel.textContent = SUBPAGE_I18N[currentLang]["btn.theme"];
      }
    }

    function applyLanguage(lang) {
      currentLang = lang === "en" ? "en" : "tr";
      document.documentElement.lang = currentLang;
      try {
        localStorage.setItem("codex-lang", currentLang);
      } catch {

      }

      const dict = SUBPAGE_I18N[currentLang];
      const titleKey = `doc.title.${pageKey}`;
      if (dict[titleKey]) document.title = dict[titleKey];
      if (langLabel) langLabel.textContent = currentLang === "tr" ? "EN" : "TR";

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

      syncThemeUI();
    }

    syncThemeUI();
    if (currentLang !== "tr") applyLanguage(currentLang);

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

    langToggle?.addEventListener("click", () => {
      applyLanguage(currentLang === "tr" ? "en" : "tr");
    });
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
      showToast(SUBPAGE_I18N[currentLang]["toast.emailCopied"]);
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
        showToast(SUBPAGE_I18N[currentLang]["toast.apaCopied"]);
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
      const isEn = currentLang === "en";
      const company = companyInput?.value.trim() || (isEn ? "[Company / Organization]" : "[Şirket / Kurum Adı]");
      const contact = contactInput?.value.trim() || (isEn ? "[Contact Person & Phone/Email]" : "[Yetkili Ad Soyad & İletişim]");
      const domain = domainSelect?.value || "Akademik Danışmanlık";
      const timeline = timelineSelect?.value || (isEn ? "To be discussed" : "Ön görüşmede belirlenecek");
      const scope = scopeInput?.value.trim() || (isEn ? "[Project scope & engineering objective]" : "[Proje kapsamı ve teknik ihtiyaç özeti]");

      if (isEn) {
        return [
          "Dear Lecturer Ali Samet Ayvaz,",
          "",
          "We would like to request a preliminary consultation regarding academic consultancy / university-industry collaboration at Samsun University.",
          "",
          `Company / Organization: ${company}`,
          `Contact Person: ${contact}`,
          `Consultancy Domain: ${domain}`,
          `Target Timeline: ${timeline}`,
          `Project Scope & Target: ${scope}`,
          "",
          "Best regards."
        ].join("\n");
      }

      return [
        "Sayın Öğr. Gör. Ali Samet Ayvaz,",
        "",
        "Samsun Üniversitesi üniversite-sanayi iş birliği / akademik danışmanlık kapsamında şirketimiz için ön görüşme talep ediyoruz.",
        "",
        `Şirket / Kurum: ${company}`,
        `Yetkili & İletişim: ${contact}`,
        `Danışmanlık Alanı: ${domain}`,
        `Hedef Takvim: ${timeline}`,
        `Proje Kapsamı ve Hedef: ${scope}`,
        "",
        "Saygılarımızla."
      ].join("\n");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const company = companyInput?.value.trim() || "Kurumsal Başvuru";
      const domain = domainSelect?.value || "Danışmanlık";
      const subjectText = currentLang === "en"
        ? `Academic Consultancy Request — ${company} (${domain})`
        : `Akademik Danışmanlık Talebi — ${company} (${domain})`;
      const subject = encodeURIComponent(subjectText);
      const bodyRaw = buildBriefText();
      const body = encodeURIComponent(bodyRaw);

      await copyTextReliable(bodyRaw);
      showToast(SUBPAGE_I18N[currentLang]["toast.briefCopied"]);

      if (gmailBtn) {
        gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=alisamet.ayvaz@samsun.edu.tr&su=${subject}&body=${body}`;
      }
      feedbackBox?.classList.remove("d-none");

      const mailtoUri = `mailto:alisamet.ayvaz@samsun.edu.tr?subject=${subject}&body=${body}`;
      window.location.href = mailtoUri;
    });

    copyBriefBtn?.addEventListener("click", async () => {
      await copyTextReliable(buildBriefText());
      showToast(SUBPAGE_I18N[currentLang]["toast.briefCopied"]);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndLanguage();
    initCursor();
    initScrollAndUtilities();
    initPublicationArchive();
    initProjectFilter();
    initConsultancyBriefForm();
  });
})();
