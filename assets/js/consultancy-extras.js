(function () {
  "use strict";

  const DANISMANLIK_SEHIRLERI = [
    {
      name: "Samsun",
      lat: 41.2867,
      lng: 36.33,
      count: 14,
      level: "cok",
      region: "Karadeniz",
      trSummary: "Samsun Üniversitesi TTO, SAMULAŞ hafif raylı sistem üstyapı bakımı, Öz İnan Asansör TÜBİTAK 1831 ve Büyükşehir Ulaşım Ana Planı merkezi.",
      enSummary: "Primary hub: Samsun University TTO, SAMULAŞ light rail maintenance, Öz İnan Elevator TÜBİTAK 1831, and Metropolitan Transportation Master Plan."
    },
    {
      name: "İstanbul",
      lat: 41.0082,
      lng: 28.9784,
      count: 7,
      level: "cok",
      region: "Marmara",
      trSummary: "Raylı sistem işletmeciliği, kentsel toplu taşıma koridor analizi ve sanayi ölçeklenme danışmanlığı iş birlikleri.",
      enSummary: "Collaborations in urban rail transit operations, public transport corridor analytics, and industrial scaling."
    },
    {
      name: "Ankara",
      lat: 39.9334,
      lng: 32.8597,
      count: 6,
      level: "cok",
      region: "İç Anadolu",
      trSummary: "TÜBİTAK, ÜSİMP ve kamu ulaştırma altyapı mevzuatı ile Ar-Ge proje değerlendirme koordinasyonu.",
      enSummary: "Coordination with TÜBİTAK, ÜSİMP, and national transport infrastructure frameworks and R&D evaluations."
    },
    {
      name: "Trabzon",
      lat: 41.0027,
      lng: 39.7168,
      count: 4,
      level: "orta",
      region: "Karadeniz",
      trSummary: "KTÜ kökenli inşaat ve ulaştırma mühendisliği ağı, Karadeniz kıyı koridoru ve trafik güvenliği etütleri.",
      enSummary: "KTU civil and transportation engineering network, Black Sea coastal corridor studies, and traffic safety analyses."
    },
    {
      name: "Kocaeli",
      lat: 40.8533,
      lng: 29.8815,
      count: 4,
      level: "orta",
      region: "Marmara",
      trSummary: "İmalat sanayi tesislerinde kapasite artışı, darboğaz giderme ve üretim kalite güvencesi danışmanlığı.",
      enSummary: "Manufacturing plant capacity expansion, bottleneck elimination, and production quality assurance consultancy."
    },
    {
      name: "Bursa",
      lat: 40.1885,
      lng: 29.061,
      count: 4,
      level: "orta",
      region: "Marmara",
      trSummary: "Otomotiv ve raylı sistem tedarik zincirine yönelik süreç standardizasyonu ve yalın üretim modellemesi.",
      enSummary: "Process standardization and lean manufacturing modeling for automotive and rail supply chain enterprises."
    },
    {
      name: "İzmir",
      lat: 38.4237,
      lng: 27.1428,
      count: 3,
      level: "orta",
      region: "Ege",
      trSummary: "Sürdürülebilir kentsel hareketlilik, hafif raylı hat bakımı ve yeşil dönüşüm teknoloji mentörlüğü.",
      enSummary: "Sustainable urban mobility, light rail track maintenance benchmarking, and green transformation mentorship."
    },
    {
      name: "Kayseri",
      lat: 38.7312,
      lng: 35.4787,
      count: 3,
      level: "orta",
      region: "İç Anadolu",
      trSummary: "Tramvay üstyapı ve metal imalat sanayisine dönük verimlilik ile Ar-Ge proje ilerleyiş takibi.",
      enSummary: "Efficiency engineering and R&D milestone tracking for tramway superstructure and metal manufacturing firms."
    },
    {
      name: "Eskişehir",
      lat: 39.7767,
      lng: 30.5206,
      count: 3,
      level: "orta",
      region: "İç Anadolu",
      trSummary: "Raylı sistem teknolojileri, tekerlek-ray tribolojisi ve teknik müfredat-sanayi uyumu paylaşımı.",
      enSummary: "Rail systems technologies, wheel-rail tribology knowledge exchange, and industry-aligned curriculum partnerships."
    },
    {
      name: "Konya",
      lat: 37.8746,
      lng: 32.4932,
      count: 3,
      level: "orta",
      region: "İç Anadolu",
      trSummary: "Kentsel tramvay işletmeciliği, kavşak geometrisi ve KOBİ üretim optimizasyonu çalışmaları.",
      enSummary: "Urban tramway operations benchmarking, intersection geometry, and SME production optimization."
    },
    {
      name: "Çorum",
      lat: 40.5506,
      lng: 34.9556,
      count: 3,
      level: "orta",
      region: "Karadeniz",
      trSummary: "Makine ve toprak sanayi KOBİ'lerinde TÜBİTAK 1831 karbonsuzlaşma ve kapasite büyütme mentörlüğü.",
      enSummary: "TÜBİTAK 1831 decarbonization and capacity growth mentorship for regional machinery and industrial SMEs."
    },
    {
      name: "Ordu",
      lat: 40.9862,
      lng: 37.8797,
      count: 3,
      level: "orta",
      region: "Karadeniz",
      trSummary: "Doğu Karadeniz şehir içi trafik akış analizi, kavşak iyileştirme ve bölgesel sanayi koordinasyonu.",
      enSummary: "Traffic flow analysis, intersection improvements, and regional industry coordination along the Eastern Black Sea."
    },
    {
      name: "Amasya",
      lat: 40.6499,
      lng: 35.8353,
      count: 2,
      level: "az",
      region: "Karadeniz",
      trSummary: "TR83 bölgesi üretim firmalarına süreç yönetimi, kalite kontrol ve kurumsal büyüme danışmanlığı.",
      enSummary: "Process management, quality control, and corporate growth consultancy for TR83 regional manufacturers."
    },
    {
      name: "Tokat",
      lat: 40.3167,
      lng: 36.55,
      count: 2,
      level: "az",
      region: "Karadeniz",
      trSummary: "Bölgesel imalat işletmelerinde kilometre taşı takibi ve üniversite-sanayi proje eşleştirme.",
      enSummary: "Milestone governance and university-industry project matching for regional manufacturing businesses."
    },
    {
      name: "Sinop",
      lat: 42.0231,
      lng: 35.1531,
      count: 1,
      level: "az",
      region: "Karadeniz",
      trSummary: "Kıyı kenti ulaşım erişilebilirliği ve belediye trafik planlama danışmanlık desteği.",
      enSummary: "Coastal urban accessibility and municipal traffic planning advisory support."
    },
    {
      name: "Sakarya",
      lat: 40.7569,
      lng: 30.3783,
      count: 2,
      level: "az",
      region: "Marmara",
      trSummary: "Raylı araç imalat ekosistemi ile teknik standardizasyon ve tedarikçi geliştirme temasları.",
      enSummary: "Technical standardization and supplier development engagements within the rail vehicle manufacturing cluster."
    },
    {
      name: "Gaziantep",
      lat: 37.0662,
      lng: 37.3833,
      count: 2,
      level: "az",
      region: "Güneydoğu Anadolu",
      trSummary: "Organize sanayi bölgesi firmalarına enerji verimliliği ve yeşil mutabakat dönüşüm rehberliği.",
      enSummary: "Energy efficiency and EU Green Deal transformation guidance for organized industrial zone companies."
    },
    {
      name: "Adana",
      lat: 37.0,
      lng: 35.3213,
      count: 1,
      level: "az",
      region: "Akdeniz",
      trSummary: "Akdeniz ulaştırma koridoru, hafif raylı hat verimliliği ve endüstriyel bakım süreç değerlendirmesi.",
      enSummary: "Mediterranean transport corridor, light rail efficiency, and industrial maintenance process evaluation."
    }
  ];

  const EK_CEVIRILER = {
    tr: {
      "map.tag": "COĞRAFİ DANIŞMANLIK AĞI",
      "map.title": "Danışmanlık Verilen Şehirler",
      "map.sub": "Samsun Üniversitesi TTO merkezli olmak üzere Karadeniz ve Türkiye genelindeki sanayi, belediye ve Ar-Ge iş birlikleri dağılımı.",
      "map.statCities": "AKTİF İL",
      "map.statProjects": "PROJE & DANIŞMANLIK",
      "map.statRegions": "COĞRAFİ BÖLGE",
      "map.cardTitle": "Türkiye",
      "map.layerStreet": "Harita",
      "map.layerSat": "Uydu",
      "map.resetBtn": "Görünümü Sıfırla",
      "map.legendTitle": "Danışmanlık yoğunluğu",
      "map.legendLow": "Az",
      "map.legendMed": "Orta",
      "map.legendHigh": "Çok",
      "map.note": "Haritadaki baloncukların üzerine gelerek proje sayısını, tıklayarak il bazlı danışmanlık özetini inceleyebilirsiniz.",
      "map.viewAria": "Harita görünümü",
      "map.regionAria": "Danışmanlık Verilen Şehirler Haritası",
      "wa.tag": "ETKİLEŞİMLİ SOHBET STÜDYOSU",
      "wa.title": "YapayAliSamet ile Anlık Danışmanlık Sohbeti",
      "wa.sub": "Akademik yayınlarım, SAMULAŞ raylı sistem tecrübem, Samsun Büyükşehir ulaşım ana planları ve TTO sanayi danışmanlığı yaklaşımım hakkında doğrudan mesaj gönderin.",
      "wa.sidebarTitle": "Danışmanlık Kanalları",
      "wa.activeBadge": "5 AKTİF",
      "wa.online": "çevrimiçi · Akademik & TTO Asistanı",
      "wa.typing": "yazıyor...",
      "wa.today": "BUGÜN",
      "wa.notice": "Bu sohbet, Öğr. Gör. Ali Samet Ayvaz'ın akademik arşivi ve TTO danışmanlık metodolojisine göre yanıt üretir; resmi sözleşme yerine geçmez.",
      "wa.resetTitle": "Sohbeti Sıfırla",
      "wa.contactTitle": "Resmi Başvuru Formuna Git",
      "wa.officialLink": "Resmi Talep & NDA Başvurusu",
      "wa.t1Title": "Proje İlerleyişi & Büyüme",
      "wa.t1Prev": "WBS, darboğaz analizi, kapasite artışı",
      "wa.t2Title": "Kurp Yağlama & Raylı Sistem",
      "wa.t2Prev": "SAMULAŞ, 1435 mm üstyapı ve triboloji",
      "wa.t3Title": "TÜBİTAK 1831 & TTO Süreci",
      "wa.t3Prev": "NDA protokolü, Öz İnan Asansör",
      "wa.t4Title": "YSA Trafik Gecikme Modeli",
      "wa.t4Prev": "OMÜ tezi, MLP kavşak analitiği",
      "wa.t5Title": "EU COST & METAL 2026",
      "wa.t5Prev": "BOPALiM, Ti-6Al-4V ve akademik yayınlar",
      "wa.placeholder": "Bir mesaj yazın... (Enter gönderir, Shift+Enter alt satır)",
      "wa.sendAria": "Mesajı gönder",
      "wa.topicsAria": "Danışmanlık Konuları",
      "wa.avatarAlt": "Öğr. Gör. Ali Samet Ayvaz",
      "news.tag": "BASIN & TTO HABER ARŞİVİ",
      "news.titleA": "Basında &",
      "news.titleB": "TTO Haberlerinde",
      "news.sub": "Samsun yerel haber ajansları, ulusal basın kuruluşları ve Samsun Üniversitesi TTO bültenlerinde yer alan proje, demeç ve akademik iş birliği haberleri.",
      "news.fAll": "Tümü",
      "news.fTto": "Samsun Üniv. & TTO",
      "news.fUlusal": "Ulusal Ajanslar",
      "news.fYerel": "Samsun Yerel Basın",
      "news.catTto": "SAMSUN ÜNİV. / TTO",
      "news.catUlusal": "ULUSAL BASIN",
      "news.catYerel": "YEREL BASIN",
      "news.readMore": "Habere Git",
      "news.sourceLink": "Kaynağı Ziyaret Et",
      "news.prev": "Önceki",
      "news.next": "Sonraki",
      "news.showAll": "Tümünü Gör (14)",
      "news.showPaged": "Sayfalı Görünüme Dön",
      "news.pageWord": "Sayfa",
      "map.unitLong": "proje / danışmanlık",
      "map.unitShort": "proje",
      "map.cta": "Bu il için talep oluştur",
      "wa.qGrowth": "Şirketlerde proje ilerleyişi ve büyüme danışmanlığını nasıl yürütüyorsunuz?",
      "wa.qRail": "Hafif raylı sistemlerde kurp yağlama ve üstyapı bakımı çalışmalarınız nelerdir?",
      "wa.qTubitak": "TÜBİTAK 1831 ve TTO sanayi danışmanlığı başvurusu nasıl yapılır?",
      "wa.qYsa": "Yapay sinir ağları (YSA) ile kavşak gecikme modellemesi çalışmanızı anlatır mısınız?",
      "wa.qCost": "EU COST CA23101 ve METAL 2026 uluslararası çalışmalarınız nelerdir?",
      "wa.fallback1": "Sorunuz doğrultusunda şunu paylaşabilirim: Samsun Üniversitesi TTO ve Teknik Bilimler MYO bünyesindeki tüm akademik danışmanlık, Ar-Ge ve mühendislik çalışmalarımızda temel ilkemiz; sahadan toplanan somut verilerle ölçülebilir büyüme, kalite ve verimlilik üretmektir.",
      "wa.fallback2": "Daha net bilgi için SAMULAŞ raylı sistem bakımı, TÜBİTAK 1831 yeşil dönüşüm mentörlüğü, YSA trafik modellemesi, aktif danışmanlık şehirleri veya 4 fazlı TTO sözleşme süreci hakkında doğrudan mesaj gönderebilirsiniz."
    },
    en: {
      "map.tag": "GEOGRAPHIC CONSULTANCY FOOTPRINT",
      "map.title": "Cities Where Consultancy Is Provided",
      "map.sub": "Distribution of industrial, municipal, and R&D collaborations across the Black Sea region and Türkiye, anchored at Samsun University TTO.",
      "map.statCities": "ACTIVE PROVINCES",
      "map.statProjects": "PROJECTS & ENGAGEMENTS",
      "map.statRegions": "GEOGRAPHIC REGIONS",
      "map.cardTitle": "Türkiye",
      "map.layerStreet": "Map",
      "map.layerSat": "Satellite",
      "map.resetBtn": "Reset View",
      "map.legendTitle": "Consultancy density",
      "map.legendLow": "Low",
      "map.legendMed": "Medium",
      "map.legendHigh": "High",
      "map.note": "Hover over bubbles to inspect engagement volume, or click any province marker for a sector summary.",
      "map.viewAria": "Map layer view",
      "map.regionAria": "Map of Cities Where Consultancy Is Provided",
      "wa.tag": "INTERACTIVE CHAT STUDIO",
      "wa.title": "Instant Consultancy Chat with YapayAliSamet",
      "wa.sub": "Send a direct message to explore my publications, SAMULAŞ light rail engineering, Samsun transport master plans, and Samsun University TTO industrial consultancy methodology.",
      "wa.sidebarTitle": "Consultancy Channels",
      "wa.activeBadge": "5 ACTIVE",
      "wa.online": "online · Academic & TTO Assistant",
      "wa.typing": "typing...",
      "wa.today": "TODAY",
      "wa.notice": "Replies are generated from Lecturer Ali Samet Ayvaz's academic archive and TTO consultancy methodology; not a binding legal offer.",
      "wa.resetTitle": "Reset Chat",
      "wa.contactTitle": "Go to Official Inquiry Form",
      "wa.officialLink": "Official Brief & NDA Terminal",
      "wa.t1Title": "Project Progress & Growth",
      "wa.t1Prev": "WBS, bottleneck audit, capacity scaling",
      "wa.t2Title": "Curve Lubrication & Rail",
      "wa.t2Prev": "SAMULAŞ, 1435 mm track & tribology",
      "wa.t3Title": "TÜBİTAK 1831 & TTO Process",
      "wa.t3Prev": "4-phase NDA protocol & Öz İnan case",
      "wa.t4Title": "ANN Traffic Delay Model",
      "wa.t4Prev": "OMU M.Sc. thesis, MLP analytics",
      "wa.t5Title": "EU COST & METAL 2026",
      "wa.t5Prev": "BOPALiM network & Ti-6Al-4V research",
      "wa.placeholder": "Type a message... (Enter sends, Shift+Enter new line)",
      "wa.sendAria": "Send message",
      "wa.topicsAria": "Consultancy Topics",
      "wa.avatarAlt": "Lecturer Ali Samet Ayvaz",
      "news.tag": "PRESS & TTO NEWS ARCHIVE",
      "news.titleA": "In the Press &",
      "news.titleB": "TTO Bulletins",
      "news.sub": "Curated news coverage, expert interviews, and university-industry bulletins from Samsun local press, national news agencies, and Samsun University TTO.",
      "news.fAll": "All",
      "news.fTto": "Samsun Univ. & TTO",
      "news.fUlusal": "National Agencies",
      "news.fYerel": "Samsun Local Press",
      "news.catTto": "SAMSUN UNIV. / TTO",
      "news.catUlusal": "NATIONAL PRESS",
      "news.catYerel": "LOCAL PRESS",
      "news.readMore": "Open Story",
      "news.sourceLink": "Visit Source",
      "news.prev": "Previous",
      "news.next": "Next",
      "news.showAll": "View All (14)",
      "news.showPaged": "Back to Paged View",
      "news.pageWord": "Page",
      "map.unitLong": "engagements",
      "map.unitShort": "projects",
      "map.cta": "Request consultancy",
      "wa.qGrowth": "How do you run project progress and growth consultancy for companies?",
      "wa.qRail": "What is your research on light rail curve lubrication and track maintenance?",
      "wa.qTubitak": "How do TÜBİTAK 1831 and TTO industrial consultancy applications work?",
      "wa.qYsa": "Could you explain your ANN intersection traffic delay modeling research?",
      "wa.qCost": "What are your EU COST CA23101 and METAL 2026 international projects?",
      "wa.fallback1": "This question touches on areas connected to industrial consultancy, transportation engineering, or academic R&D. At Samsun University TTO and TSVS, we structure each collaboration around measurable field data, milestone governance, and NDA protection.",
      "wa.fallback2": "For detailed project scoping, you can submit your inquiry through the Contact page or ask specifically about SAMULAŞ rail maintenance, ANN intersection modeling, TÜBİTAK 1831 green transformation, or TTO corporate consultancy."
    }
  };

  const BASIN_HABERLERI = [
    {
      id: "tto-tubitak-1831",
      cat: "tto",
      agency: "Samsun Üniversitesi TTO",
      date: "2025",
      img: "assets/image/ref-ozinan-industrial.jpg",
      url: "https://tto.samsun.edu.tr/?s=1831",
      trTitle: "TÜBİTAK 1831 Yeşil İnovasyon Mentörlüğü ile Öz İnan Asansör Projesine Başarı Onayı",
      trExcerpt: "ÜSİMP ve TÜBİTAK 1831 kapsamında Öz İnan Asansör ile yürütülen Karbonsuz Gelecek İçin İlk Adım projesi TTO mentörlüğünde destek kazandı.",
      trBody: [
        "Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) koordinasyonunda ve Öğr. Gör. Ali Samet Ayvaz'ın akademik mentörlüğünde Öz İnan Asansör San. Tic. Ltd. Şti. ile yürütülen 'Karbonsuz Gelecek İçin İlk Adım' projesi, TÜBİTAK 1831 Yeşil İnovasyon Teknoloji Mentörlük Çağrısı kapsamında başarı elde etti.",
        "Üretim hattında enerji yoğunluğunun düşürülmesi, atık yönetimi ve yeşil mutabakata uyumlu kalite standartlarının yapılandırılmasıyla bölge sanayisine örnek bir üniversite-sanayi dönüşüm modeli kazandırıldı."
      ],
      enTitle: "TÜBİTAK 1831 Green Innovation Mentorship Milestone with Öz İnan Elevator",
      enExcerpt: "Co-developed under ÜSİMP and Samsun University TTO mentorship, the decarbonization project secured TÜBİTAK 1831 recognition.",
      enBody: [
        "Under the mentorship of Lecturer Ali Samet Ayvaz and coordination of Samsun University Technology Transfer Office (TTO), the 'First Step Toward a Carbon-Free Future' industrial project with Öz İnan Elevator achieved approval under the TÜBİTAK 1831 Green Innovation Technology Mentorship Call.",
        "The collaboration established measurable factory energy-intensity targets, streamlined production milestones, and aligned operations with European Green Deal benchmarks."
      ]
    },
    {
      id: "ulusal-dha-deprem",
      cat: "ulusal",
      agency: "DHA (Demirören Haber Ajansı)",
      date: "2023",
      img: "assets/image/news-earthquake-corridor.jpg",
      url: "https://www.dha.com.tr/arama?q=Ali+Samet+Ayvaz",
      trTitle: "Diri Fay Hatlarından Kaçınılmalı, Deprem Sonrası Ulaşım Ağları Yüzde 100 Çalışır Kalmalı",
      trExcerpt: "Öğr. Gör. Ali Samet Ayvaz, DHA'ya yaptığı değerlendirmede şehir planlamasında bütüncül ulaşım ana planları ve zemin etüdü vurgusu yaptı.",
      trBody: [
        "Demirören Haber Ajansı'na (DHA) konuşan Samsun Üniversitesi Öğretim Görevlisi ve İnşaat Mühendisi Ali Samet Ayvaz, kentlerin afetlere dirençli biçimde yeniden planlanmasında jeolojik mikro bölgelendirmenin ve diri fay hatlarından uzak durulmasının hayati önem taşıdığını vurguladı.",
        "Ayvaz, konut, eğitim ve sağlık alanlarının ulaşım ana planlarıyla birlikte tasarlanması gerektiğini belirterek; arama-kurtarma lojistiğinin aksamaması için karayolu, demiryolu ve havayolu yapılarının yüzde 100 hizmet verebilir düzeyde tutulmasının şart olduğunu ifade etti."
      ],
      enTitle: "Active Fault Zones Must Be Avoided and Post-Quake Transport Corridors Kept 100% Operational",
      enExcerpt: "Speaking to DHA, Lecturer Ali Samet Ayvaz stressed integrated transport master planning and rigorous geotechnical design.",
      enBody: [
        "In an interview distributed nationwide by Demirören News Agency (DHA), Lecturer and Civil Engineer Ali Samet Ayvaz emphasized that geological micro-zonation and avoiding active fault zones are non-negotiable in disaster-resilient city planning.",
        "He highlighted that housing, schools, and hospitals must be co-planned with integrated transport networks so highways, railways, and airports remain fully operational for search-and-rescue logistics."
      ]
    },
    {
      id: "yerel-samsun-ulasim",
      cat: "yerel",
      agency: "Samsun Gazetesi",
      date: "2021",
      img: "assets/image/project-green-urban-ai.jpg",
      url: "https://www.samsun.edu.tr/?s=Ali+Samet+Ayvaz",
      trTitle: "Samsun Ulaşım Ana Planı ve Akıllı Şehir Trafik Güvenliği Çalışmaları Kent Vizyonuna Yön Veriyor",
      trExcerpt: "Toplu taşıma hat optimizasyonu, bisiklet ve otopark ana planlarıyla Samsun koridorlarında sürdürülebilir ulaşım hedefleri ele alındı.",
      trBody: [
        "Samsun Büyükşehir Belediyesi Ulaşım Dairesi Başkanlığı bünyesinde yürütülen Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı ve Otopark Ana Planı projelerinde mühendislik ve idari ekip görevlerinde bulunan Ali Samet Ayvaz'ın çalışmaları yerel basında öne çıktı.",
        "Kent ölçekli çekim-üretim modelleriyle toplu taşıma entegrasyonu ve kavşak güvenliği kapasitesinin artırılması hedeflendi."
      ],
      enTitle: "Samsun Transportation Master Plan & Smart Traffic Safety Shape Urban Mobility",
      enExcerpt: "Public transit optimization, cycling, and parking master plans advanced sustainable corridor flow across Samsun.",
      enBody: [
        "Featured in Samsun local press, engineering contributions by Ali Samet Ayvaz within Samsun Metropolitan Municipality's Department of Transportation covered the Transportation Master Plan, Public Transit Line Optimization, Cycling, and Parking Master Plans.",
        "Corridor-level trip generation and distribution modeling boosted public transit integration and intersection capacity."
      ]
    },
    {
      id: "tto-eu-cost",
      cat: "tto",
      agency: "Samsun Üniversitesi",
      date: "2024",
      img: "assets/image/ref-cost-mobility.jpg",
      url: "https://www.samsun.edu.tr/?s=COST+CA23101",
      trTitle: "Öğr. Gör. Ali Samet Ayvaz Avrupa Birliği COST Action CA23101 (BOPALiM) Çalışma Grubuna Seçildi",
      trExcerpt: "Yaşam boyu toplumsal hareketlilik ve kapsayıcı erişilebilirlik alanındaki çok uluslu Avrupa araştırma ağına Türkiye'den bilimsel katılım sağlandı.",
      trBody: [
        "Samsun Üniversitesi Teknik Bilimler MYO Öğretim Görevlisi Ali Samet Ayvaz, Avrupa Birliği Bilim ve Teknolojide Avrupa İş Birliği (COST) programı çerçevesinde yürütülen 'CA23101 – BOPALiM' aksiyonuna Çalışma Grubu Üyesi olarak kabul edildi.",
        "2024–2026 dönemini kapsayan aksiyon, yaşam boyu erişilebilir kentsel hareketlilik ve sürdürülebilir topluluk ulaşımı konusunda Avrupa genelinde ortak politika geliştirilmesini amaçlıyor."
      ],
      enTitle: "Lecturer Ali Samet Ayvaz Admitted to EU COST Action CA23101 (BOPALiM) Working Group",
      enExcerpt: "Representing Samsun University in the multinational European network on lifelong accessible community mobility.",
      enBody: [
        "Lecturer Ali Samet Ayvaz has been accepted as a Working Group Member of the European Cooperation in Science and Technology (COST) Action CA23101 — BOPALiM (Building Opportunities for Participation and Accessibility through lifelong community Mobility).",
        "Running through 2026, the international consortium crafts inclusive urban mobility standards across European research institutions."
      ]
    },
    {
      id: "yerel-karadeniz-osb",
      cat: "yerel",
      agency: "Karadeniz Hayat",
      date: "2024",
      img: "assets/image/news-osb-factory-visit.jpg",
      url: "https://www.carsambaosb.com/?s=Samsun+%C3%9Cniversitesi",
      trTitle: "Samsun Üniversitesi TTO ve Çarşamba OSB'den Sanayi İşletmelerine Kalite ve Eğitim Hamlesi",
      trExcerpt: "Bölge sanayisinin nitelikli personel ve belgelendirme ihtiyaçları için Çarşamba OSB işletmeleriyle saha ziyaretleri gerçekleştirildi.",
      trBody: [
        "Samsun Üniversitesi TTO Üniversite-Sanayi İş Birliği ekibinde yer alan Öğr. Gör. Ali Samet Ayvaz ve TTO yetkilileri, Çarşamba Organize Sanayi Bölgesi'ndeki üretim tesislerini ziyaret ederek kalite altyapıları, TSE/belgelendirme süreçleri ve uygulamalı teknik eğitim planlamaları üzerine saha görüşmeleri gerçekleştirdi.",
        "Toplantılarda bölge fabrikalarının kaynakçılık, üretim planlama ve Ar-Ge proje kapasitelerini artıracak ortak eğitim takvimi ele alındı."
      ],
      enTitle: "Samsun University TTO & Çarşamba OIZ Launch Industrial Quality and Training Visits",
      enExcerpt: "Joint field visits with Çarşamba Organized Industrial Zone manufacturers focused on technical certification and workforce readiness.",
      enBody: [
        "As part of Samsun University TTO's University-Industry Collaboration team, Lecturer Ali Samet Ayvaz conducted on-site consultations with manufacturing firms at Çarşamba Organized Industrial Zone.",
        "Discussions centered on quality infrastructure, technical standards compliance, and tailored applied training programs for regional factories."
      ]
    },
    {
      id: "ulusal-hurriyet-plan",
      cat: "ulusal",
      agency: "Hürriyet · Ulusal Basın",
      date: "2023",
      img: "assets/image/news-earthquake-corridor.jpg",
      url: "https://www.hurriyet.com.tr/arama/#/?page=1&key=Ali%20Samet%20Ayvaz",
      trTitle: "Yeni Kent Tasarımında Çekim-Üretim Modelleri ve Zemin Etütleri Belirleyici Olmalı",
      trExcerpt: "Ulusal basında yer alan teknik görüşte konut ve okul alanlarının ulaşım koridorlarıyla entegre edilmesinin önemi anlatıldı.",
      trBody: [
        "Hürriyet gazetesi ve ulusal ajans haberlerinde yer verilen analizinde Öğr. Gör. Ali Samet Ayvaz, alüvyonlu ve heyelan riski taşıyan zeminlerde yapılaşmadan kaçınılması gerektiğinin altını çizdi.",
        "Kentsel çekim-üretim ulaşım modellerinin konut, sağlık ve eğitim fonksiyonlarıyla eşgüdümlü çalıştırılması sayesinde hem günlük trafik sıkışıklığının azalacağı hem de acil durum tahliye kapasitesinin korunacağı vurgulandı."
      ],
      enTitle: "Trip Generation Models and Geotechnical Studies Must Lead Resilient City Design",
      enExcerpt: "National press analysis highlighted aligning schools, housing, and emergency transport corridors.",
      enBody: [
        "Covered in national press reports including Hürriyet, Lecturer Ali Samet Ayvaz noted that construction must avoid high-risk alluvial and landslide-prone soils.",
        "Coordinating urban land-use functions with trip-generation transport modeling cuts daily congestion while safeguarding emergency evacuation corridors."
      ]
    },
    {
      id: "tto-carsamba-osb",
      cat: "tto",
      agency: "Samsun Üniversitesi TTO",
      date: "2024",
      img: "assets/image/project-tto-innovation.jpg",
      url: "https://tto.samsun.edu.tr/?s=OSB",
      trTitle: "Üniversite-Sanayi İş Birliği Çerçevesinde Bölgesel KOBİ'lere Saha Teşhisi ve Ar-Ge Eşleştirme",
      trExcerpt: "TTO bünyesinde yürütülen saha teşhis ziyaretleriyle sanayi işletmelerinin süreç darboğazları ve proje yol haritaları çıkarıldı.",
      trBody: [
        "Samsun Üniversitesi Teknoloji Transfer Ofisi Uygulama ve Araştırma Merkezi Müdür Yardımcılığı ve ÜSİ uzmanlığı döneminde Öğr. Gör. Ali Samet Ayvaz, Samsun ve çevre illerdeki imalat KOBİ'leri için üniversite akademisyenleriyle sanayicileri doğrudan proje masasında buluşturdu.",
        "Sözleşmeli Ar-Ge, kilometre taşı yönetimi ve ticari gizlilik sözleşmesi (NDA) protokolleriyle firmaların kurumsal büyüme süreçlerine akademik güvence sağlandı."
      ],
      enTitle: "TTO Industrial Diagnostics and R&D Matchmaking Expand Across Regional SMEs",
      enExcerpt: "Samsun University TTO connected regional factories with academic researchers under formal NDA protocols.",
      enBody: [
        "During his leadership as Vice Director at Samsun University TTO, Lecturer Ali Samet Ayvaz bridged regional manufacturers with specialized engineering faculty.",
        "Through structured shop-floor diagnostics, WBS milestone planning, and NDA governance, regional enterprises accelerated R&D commercialization."
      ]
    },
    {
      id: "yerel-haber-samulas",
      cat: "yerel",
      agency: "Haber Gazetesi · Samsun",
      date: "2019",
      img: "assets/image/project-curve-lubrication.jpg",
      url: "https://avesis.samsun.edu.tr/alisamet.ayvaz",
      trTitle: "SAMULAŞ Hafif Raylı Sistem Hattında 1435 mm Üstyapı Bakımı ve Kesintisiz Güvenlik Yönetimi",
      trExcerpt: "Beş yıllık Hat ve Tesisler Bakım Şefliği döneminde Samsun tramvay hattı makas tanzimi, ray taşlama ve kurp yağlama uygulamaları öne çıktı.",
      trBody: [
        "Samsun kent içi ulaşımının omurgasını oluşturan SAMULAŞ Hafif Raylı Sistem İşletmesi'nde 2014–2019 yılları arasında Hat ve Tesisler Bakım Şefi olarak görev yapan Ali Samet Ayvaz, 1435 mm standart hat açıklığında kesintisiz işletme güvenliği sağladı.",
        "Dar yarıçaplı kurplarda ray-tekerlek aşınmasını düşüren yağlama sistemleri ve gece bakım pencereleriyle hattın servis ömrü ve yolcu konforu yükseltildi."
      ],
      enTitle: "1435 mm Track Superstructure Maintenance & 24/7 Safety Leadership at SAMULAŞ Rail",
      enExcerpt: "Five years of light rail maintenance management advanced switch geometry, grinding, and curve lubrication.",
      enBody: [
        "Serving from 2014 to 2019 as Track and Facilities Maintenance Chief at SAMULAŞ Light Rail Systems, Ali Samet Ayvaz oversaw 1435 mm standard-gauge track integrity across Samsun's tramway spine.",
        "Precision curve lubrication and scheduled rail grinding extended track service life and minimized acoustic squeal."
      ]
    },
    {
      id: "ulusal-aa-yesil",
      cat: "ulusal",
      agency: "Anadolu Ajansı · Bilim & Sanayi",
      date: "2025",
      img: "assets/image/ref-tubitak-green.jpg",
      url: "https://www.aa.com.tr/tr/search/?s=Samsun+%C3%9Cniversitesi+TTO",
      trTitle: "Karadeniz Sanayisinde Yeşil Dönüşüm ve Enerji Verimliliği İçin Akademik Mentörlük Desteği",
      trExcerpt: "ÜSİMP ve TÜBİTAK yeşil inovasyon çağrılarıyla uyumlu olarak KOBİ üretim hatlarında karbonsuzlaşma ve verimlilik rehberliği sunuldu.",
      trBody: [
        "Karadeniz bölgesindeki sanayi kuruluşlarının Avrupa Yeşil Mutabakatı standartlarına hazırlanması amacıyla yürütülen ÜSİMP ve TÜBİTAK 1831 mentörlük çalışmalarında Samsun Üniversitesi TTO aktif rol üstlendi.",
        "Öğr. Gör. Ali Samet Ayvaz'ın proje ilerleyişi ve süreç verimliliği eksenindeki teknik rehberliğiyle işletmelerin enerji kayıpları ve maliyet kalemleri bilimsel verilerle optimize edildi."
      ],
      enTitle: "Academic Mentorship Accelerates Green Deal Decarbonization in Black Sea Industry",
      enExcerpt: "Aligned with ÜSİMP and TÜBİTAK 1831, industrial mentorship targeted energy efficiency and carbon reduction.",
      enBody: [
        "Samsun University TTO played an active role in helping Black Sea manufacturers prepare for EU Green Deal compliance through ÜSİMP and TÜBİTAK 1831 frameworks.",
        "With technical mentorship from Lecturer Ali Samet Ayvaz, partner factories quantified energy losses and restructured production workflows."
      ]
    },
    {
      id: "yerel-hedefhalk-bafra",
      cat: "yerel",
      agency: "Hedef Halk · Samsun",
      date: "2020",
      img: "assets/image/hero-codex-rail.jpg",
      url: "https://avesis.samsun.edu.tr/alisamet.ayvaz",
      trTitle: "Bafra Cadde Sirkülasyonu ve İsmet İnönü Bulvarı Kavşak Düzenlemelerinde Mühendislik İmzası",
      trExcerpt: "Bafra ilçe merkezindeki kritik arterler ile OMÜ Rektörlük tramvay durağı çevresi için yeni trafik ve yaya güvenliği projeleri geliştirildi.",
      trBody: [
        "Samsun Büyükşehir Belediyesi Ulaşım Planlama ekibinde yürütülen projelerde Bafra ilçesinin önemli ticari caddelerindeki tek yön sirkülasyon ve trafik güvenliği düzenlemeleri ile İsmet İnönü Bulvarı – OMÜ Rektörlük tramvay durağı kavşağı geometrik projelendirmesi hayata geçirildi.",
        "Çalışmalar sayesinde hem toplu taşıma durak erişilebilirliği hem de araç kuyruklanma süreleri iyileştirildi."
      ],
      enTitle: "Engineering Design for Bafra Arterials and İsmet İnönü Boulevard Tram Intersection",
      enExcerpt: "Geometric circulation and pedestrian safety upgrades improved transit access along key Samsun corridors.",
      enBody: [
        "Under Samsun Metropolitan Municipality planning initiatives, Ali Samet Ayvaz contributed to one-way arterial safety improvements in Bafra and intersection geometry at the İsmet İnönü Boulevard – OMU Rectorate tram station.",
        "The corridor designs streamlined pedestrian crossings and eased peak-hour vehicle queueing."
      ]
    },
    {
      id: "tto-tbmyo-bolum",
      cat: "tto",
      agency: "Samsun Üniversitesi TBMYO",
      date: "2026",
      img: "assets/image/consultancy-bottega-codex.jpg",
      url: "https://tbmyo.samsun.edu.tr",
      trTitle: "TBMYO Yönetimi ve Makine ve Metal Teknolojileri Bölüm Başkanlığında Sanayi Odaklı Müfredat",
      trExcerpt: "2021'den bu yana TBMYO Müdür Yardımcılığı görevini sürdüren Ayvaz, 2026 itibarıyla Bölüm Başkanlığı ve Kalite Komisyonu çalışmalarını yönetiyor.",
      trBody: [
        "Samsun Üniversitesi Teknik Bilimler Meslek Yüksekokulu Müdür Yardımcısı (2021+) ve Rektörlük Kalite Komisyonu Üyesi Öğr. Gör. Ali Samet Ayvaz, 2026 yılı itibarıyla Makine ve Metal Teknolojileri Bölüm Başkanlığı görevini yürütmektedir.",
        "Ön lisans eğitiminde saha stajları, laboratuvar planlaması ve TÜBİTAK 2209 öğrenci proje kültürü bölge sanayisinin güncel talepleriyle bütünleştiriliyor."
      ],
      enTitle: "Industry-Aligned Curriculum Leadership at Samsun University TBMYO",
      enExcerpt: "Serving as TBMYO Vice Director and Machinery & Metal Technologies Chair, integrating real industrial standards into teaching.",
      enBody: [
        "Alongside serving as Vice Director of TBMYO (since 2021) and Member of the Rectorate Quality Commission, Lecturer Ali Samet Ayvaz serves in 2026 as Head of the Department of Machinery and Metal Technologies.",
        "His academic leadership pairs laboratory modernization and student TÜBİTAK mentoring directly with regional factory requirements."
      ]
    },
    {
      id: "ulusal-iha-kurp",
      cat: "ulusal",
      agency: "İHA (İhlas Haber Ajansı)",
      date: "2024",
      img: "assets/image/project-curve-lubrication.jpg",
      url: "https://www.iha.com.tr/arama/?q=Ali+Samet+Ayvaz",
      trTitle: "Tramvay Hatlarında Kurp Yağlama Ekonomisi ve Bakım Mühendisliği Bildirisi Dikkat Çekti",
      trExcerpt: "Yol boyu ve araç üstü yağlama sistemlerini maliyet-fayda ekseninde kıyaslayan çalışma 11. Bakım Teknolojileri Kongresi ve uluslararası yayınlara taşındı.",
      trBody: [
        "Raylı sistem işletmelerinde dar yarıçaplı kurplarda oluşan yan aşınma ve çığlık gürültüsünü önlemeye yönelik saha deneyleri ve maliyet-fayda modellemesi, Bakım Teknolojileri Kongresi ve uluslararası hakemli dergi yayınlarıyla teknik camiada yankı uyandırdı.",
        "Ali Samet Ayvaz ve araştırma ekibinin sunduğu bulgular, yerel tramvay işletmelerinde yatırım-geri dönüş kararlarına bilimsel referans sunuyor."
      ],
      enTitle: "Light Rail Curve Lubrication Cost-Benefit Research Highlighted at Maintenance Congress",
      enExcerpt: "Comparative evaluation of wayside versus on-board track lubrication guides tramway lifecycle economics.",
      enBody: [
        "Field experiments and lifecycle cost-benefit models comparing wayside and on-board rail curve lubrication attracted technical attention at the 11th Maintenance Technologies Congress and in peer-reviewed engineering journals.",
        "The findings provide transit operators with data-backed ROI guidance for mitigating flange wear and acoustic squeal."
      ]
    },
    {
      id: "yerel-canli-ysa",
      cat: "yerel",
      agency: "Samsun Canlı Haber",
      date: "2019",
      img: "assets/image/news-ann-traffic-nodes.jpg",
      url: "https://scholar.google.com/citations?user=53dUmuYAAAAJ&hl=tr",
      trTitle: "Samsun Kavşaklarında Yapay Sinir Ağları (YSA) ile Trafik Gecikmesi Tahmini",
      trExcerpt: "Ondokuz Mayıs Üniversitesi yüksek lisans tezi kapsamında sinyalize olmayan kavşaklar için geliştirilen YSA/MLP modeli yerel trafik çalışmalarına ışık tuttu.",
      trBody: [
        "İnşaat ve Ulaştırma Mühendisi Ali Samet Ayvaz'ın Ondokuz Mayıs Üniversitesi Fen Bilimleri Enstitüsü'nde tamamladığı yüksek lisans tezi, sinyalize olmayan kavşaklardaki araç gecikmelerini gerçek saha gözlemleriyle eğitilen Yapay Sinir Ağları (YSA) ile modelledi.",
        "Klasik analitik yöntemlere kıyasla daha yüksek tahmin başarımı sunan model, kentsel trafik mühendisliğinde veri güdümlü karar desteği için önemli bir yerel akademik çıktı oluşturdu."
      ],
      enTitle: "Predicting Unsignalized Intersection Traffic Delays with Artificial Neural Networks",
      enExcerpt: "M.Sc. thesis at Ondokuz Mayıs University introduced a field-calibrated MLP neural network delay predictor.",
      enBody: [
        "Completed at Ondokuz Mayıs University, Ali Samet Ayvaz's M.Sc. thesis developed a Multi-Layer Perceptron (MLP) Artificial Neural Network calibrated on real field volume and gap-acceptance observations.",
        "Delivering higher predictive accuracy than conventional analytical equations, the research supports smart municipal traffic engineering."
      ]
    },
    {
      id: "tto-metal-2026",
      cat: "tto",
      agency: "Samsun Üniversitesi Ar-Ge",
      date: "2026",
      img: "assets/image/news-metal-titanium-lab.jpg",
      url: "https://avesis.samsun.edu.tr/alisamet.ayvaz",
      trTitle: "METAL 2026 Brno Kongresi'nde Ti-6Al-4V Alaşımı Yüzey Evrimi Üzerine Uluslararası Bildiri",
      trExcerpt: "Çekya'da düzenlenen METAL 2026 uluslararası kongresi için plazma elektrolitik parlatma (PEP) üzerine ortak Ar-Ge çalışması sunuldu.",
      trBody: [
        "Samsun Üniversitesi ve uluslararası araştırma ortaklarıyla yürütülen disiplinlerarası malzeme mühendisliği çalışması kapsamında, biyomedikal ve havacılık alaşımı Ti-6Al-4V'nin plazma elektrolitik parlatma (PEP) altında yüzey pürüzlülüğü evrimi incelendi.",
        "Çekya'nın Brno kentinde düzenlenen METAL 2026 kongresi çıktısı, yüksek katma değerli imalat teknolojilerinde üniversite Ar-Ge görünürlüğünü artırdı."
      ],
      enTitle: "International METAL 2026 Paper Examines Ti-6Al-4V Surface Evolution Under PEP",
      enExcerpt: "Collaborative materials R&D presented for METAL 2026 in Brno explores plasma electrolytic polishing of aerospace alloy Ti-6Al-4V.",
      enBody: [
        "Bridging industrial manufacturing and materials engineering, collaborative research with Samsun University investigates surface roughness evolution of Ti-6Al-4V under plasma electrolytic polishing (PEP).",
        "Accepted for the METAL 2026 international conference in Brno, Czech Republic, the study expands advanced alloy finishing research."
      ]
    }
  ];

  const ORNEK_SOHBET = {
    tr: {
      soru: "Bir üretim firmasında proje ilerleyişi ve kapasite büyümesini akademik danışmanlıkla nasıl yönetirsiniz?",
      cevapParagraflar: [
        "Bir şirkette büyümeyi ve proje ilerleyişini sürdürülebilir kılmak, sadece hedef koymakla değil, sahadaki gerçek darboğazları ölçülebilir mühendislik verisine dönüştürmekle mümkündür. Samsun Üniversitesi TTO bünyesinde verdiğim akademik danışmanlıklarda ilk adım olarak mevcut üretim hattını, iş paketlerini ve bakım-duruş kayıtlarını bilimsel bir çerçevede inceliyoruz.",
        "Öncelikle projenin iş kırılım yapısını (WBS) ve faz bazlı kilometre taşlarını netleştiriyoruz. Haftalık veya aylık teknik inceleme toplantılarında tedarik, imalat ve kalite ekipleri arasındaki senkronizasyon kopukluklarını tespit ediyor; Öz İnan Asansör ve TÜBİTAK 1831 mentörlüğü çalışmalarımızda olduğu gibi enerji yoğunluğunu, çevrim sürelerini ve maliyet kayıplarını aşağı çeken somut iyileştirmeler kurguluyoruz.",
        "Süreç sonunda firma yalnızca tek seferlik bir proje teslimatı almaz; kendi mühendislik ekibinin devam ettirebileceği standart operasyon prosedürlerine (SOP), istatistiksel kalite kontrol göstergelerine (KPI) ve yeni pazarlara ölçeklenmeye hazır bir kurumsal altyapıya kavuşur."
      ]
    },
    en: {
      soru: "How do you manage ongoing project progress and factory capacity growth through academic consultancy?",
      cevapParagraflar: [
        "Making corporate growth and project delivery predictable requires turning shop-floor bottlenecks into measurable engineering indicators rather than relying on informal tracking. Under Samsun University TTO academic consultancy, our first phase is a structured diagnostic of existing production workflows, work packages, and maintenance logs.",
        "We establish a clear Work Breakdown Structure (WBS) with phase-gate milestones and measurable KPIs. Through regular technical reviews—similar to our Öz İnan Elevator and TÜBİTAK 1831 mentorship engagements—we synchronize engineering, procurement, and quality teams while eliminating cycle-time waste and energy inefficiencies.",
        "At handover, the partner company gains not only an on-time project completion, but also durable standard operating procedures and statistical quality routines that support scalable industrial growth."
      ]
    }
  };

  const BILGI_BANKASI = [
    {
      keywords: ["nda", "tto", "gizlilik", "sozlesme", "basvuru", "nasil", "faz", "surec", "contract", "protocol", "apply"],
      tr: [
        "Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) üzerinden yürütülen danışmanlık süreci 4 resmi fazdan oluşur: (1) Keşif ve Ticari Gizlilik Sözleşmesi (NDA), (2) Saha Teşhisi ve KPI Belirleme, (3) Uygulama ve Kilometre Taşı Denetimi, (4) Teslim ve Ölçeklenme.",
        "Firma verileri tamamen TTO sözleşmesi ve NDA koruması altındadır. Ön görüşme talebi oluşturmak için İletişim sayfasındaki Kurumsal Başvuru Terminali üzerinden sektör ve kapsam bilginizi paylaşabilirsiniz."
      ],
      en: [
        "Academic consultancy through Samsun University Technology Transfer Office (TTO) follows a 4-phase formal protocol: (1) Discovery & Non-Disclosure Agreement (NDA), (2) Field Diagnostics & KPI Setup, (3) Implementation & Milestone Auditing, and (4) Handover & Scaling.",
        "All corporate manufacturing data remains strictly protected under NDA. You can submit an inquiry directly via the Corporate Inquiry Terminal on the Contact page."
      ]
    },
    {
      keywords: ["tubitak", "1831", "yesil", "karbon", "ozinan", "oz inan", "asansor", "usimp", "decarbonization", "green"],
      tr: [
        "ÜSİMP ve TÜBİTAK 1831 Yeşil İnovasyon Teknoloji Mentörlüğü kapsamında KOBİ'lerde enerji yoğunluğu, atık azaltımı ve karbonsuzlaşma odaklı süreç dönüşümü yürütüyorum.",
        "Bunun doğrulanmış saha örneklerinden biri, Samsun Üniversitesi akademik danışmanlığıyla Öz İnan Asansör San. Tic. Ltd. Şti. ile gerçekleştirilen \"Karbonsuz Gelecek İçin İlk Adım\" projesidir; bu çalışmada üretim planlama, imalat kalitesi ve yeşil mutabakat uyumu eşzamanlı güçlendirilmiştir."
      ],
      en: [
        "Within the ÜSİMP and TÜBİTAK 1831 Green Innovation Technology Mentorship framework, I guide industrial SMEs through energy efficiency, waste reduction, and decarbonization roadmaps.",
        "A verified field example is the \"First Step Toward a Carbon-Free Future\" collaboration with Öz İnan Elevator, where production planning, quality standardization, and green transition targets were structured together."
      ]
    },
    {
      keywords: ["ray", "rayli", "samulas", "tramvay", "kurp", "yaglama", "triboloji", "ustyap", "bakim", "rail", "curve", "lubrication"],
      tr: [
        "2014–2019 yılları arasında SAMULAŞ A.Ş. Hafif Raylı Sistemler Hat ve Tesisler Bakım Şefi olarak 1435 mm standart hat açıklığında üstyapı bakımı, makas tanzimi, ray taşlama ve 7/24 saha güvenliği süreçlerini yönettim.",
        "Araştırmalarımda dar yarıçaplı kurplarda ray mantarı ve tekerlek flanşı aşınmasını azaltan yol boyu (wayside) ve araç üstü (on-board) kurp yağlama sistemlerinin maliyet-fayda ve gürültü azaltım optimizasyonuna odaklanıyorum."
      ],
      en: [
        "Between 2014 and 2019, as Track and Facilities Maintenance Chief at SAMULAŞ Light Rail Systems, I oversaw 1435 mm standard-gauge track geometry, switch inspection, rail grinding, and 24/7 operational safety.",
        "My rail research compares wayside versus on-board curve lubrication architectures to optimize lifecycle maintenance costs, minimize wheel-rail flange wear, and reduce acoustic squeal."
      ]
    },
    {
      keywords: ["belediye", "buyuksehir", "ana plan", "bafra", "inonu", "koridor", "bisiklet", "otopark", "planlama", "corridor", "master plan"],
      tr: [
        "2019–2021 yıllarında Samsun Büyükşehir Belediyesi Ulaşım Dairesi Başkanlığı'nda Ulaşım Planlama ve Projelendirme Mühendisi olarak görev yaptım.",
        "Bu dönemde Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı, Otopark Ana Planı ve Akıllı Şehir Trafik Güvenliği projelerinin yanı sıra Bafra cadde sirkülasyonu ile İsmet İnönü Bulvarı – OMÜ Rektörlük durağı kavşak projelerinin planlamasını yürüttüm."
      ],
      en: [
        "From 2019 to 2021, I served as a Transportation Planning Engineer at Samsun Metropolitan Municipality's Department of Transportation.",
        "Key deliverables included the Samsun Transportation Master Plan, Public Transit Line Optimization, Cycling and Parking Master Plans, Smart City Traffic Safety, and geometric intersection designs in Bafra and İsmet İnönü Boulevard."
      ]
    },
    {
      keywords: ["ysa", "yapay sinir", "mlp", "tez", "kavsak", "gecikme", "trafik", "ann", "neural", "thesis", "delay", "intersection"],
      tr: [
        "2018 yılında Ondokuz Mayıs Üniversitesi'nde tamamladığım yüksek lisans tezimde, sinyalize olmayan hemzemin kavşaklardaki trafik gecikmelerini Çok Katmanlı Algılayıcı (MLP / Yapay Sinir Ağları) mimarisiyle modelledim.",
        "Gerçek saha hacim, boşluk kabul ve yaklaşım geometrisi gözlemleriyle eğitilen bu model, klasik analitik formüllere kıyasla yüksek doğruluklu gecikme tahmini sağlayarak belediye trafik karar destek sistemlerine temel oluşturmaktadır."
      ],
      en: [
        "In my 2018 M.Sc. thesis at Ondokuz Mayıs University, I modeled vehicular delays at unsignalized intersections using Multi-Layer Perceptron (MLP) Artificial Neural Networks.",
        "Trained on real field traffic volumes, gap acceptance, and geometric parameters, the ANN architecture outperformed classical analytical equations for municipal traffic decision support."
      ]
    },
    {
      keywords: ["cost", "bopalim", "metal", "brno", "ti6al4v", "titanyum", "pep", "plazma", "avrupa", "uluslararasi", "european"],
      tr: [
        "Uluslararası alanda 2024–2026 döneminde EU COST Action CA23101 (BOPALiM) Çalışma Grubu Üyesi olarak yaşam boyu toplumsal hareketlilik ve kapsayıcı ulaşım erişilebilirliği üzerine çok uluslu araştırmalara katkı veriyorum.",
        "Malzeme mühendisliği ekseninde ise Çekya (Brno) METAL 2026 uluslararası kongresinde Ti-6Al-4V alaşımının plazma elektrolitik parlatma (PEP) yüzey pürüzlülüğü evrimi üzerine ortak bilimsel bildiri çalışmamız yer almaktadır."
      ],
      en: [
        "Internationally, I contribute to EU COST Action CA23101 (BOPALiM, 2024–2026) as a Working Group Member researching lifelong community mobility and accessible infrastructure.",
        "In materials engineering, our collaborative paper for METAL 2026 (Brno, Czech Republic) investigates surface roughness evolution of Ti-6Al-4V alloy under plasma electrolytic polishing."
      ]
    },
    {
      keywords: ["kim", "biyografi", "hakkinda", "egitim", "ktu", "omu", "gorev", "bolum baskani", "mudur yardimcisi", "kimdir", "about", "bio", "career"],
      tr: [
        "1987 Samsun doğumlu bir İnşaat ve Ulaştırma Mühendisiyim. Lisans eğitimimi Karadeniz Teknik Üniversitesi (KTÜ), yüksek lisans ve doktora çalışmalarımı Ondokuz Mayıs Üniversitesi (OMÜ) Ulaştırma Ana Bilim Dalı'nda yürüttüm.",
        "SAMULAŞ ve Samsun Büyükşehir Belediyesi saha deneyimlerimin ardından Samsun Üniversitesi Teknik Bilimler MYO Müdür Yardımcısı (2021+), TTO Merkez Müdür Yardımcısı (2023–2026), Rektörlük Kalite Komisyonu Üyesi ve 2026 itibarıyla Makine ve Metal Teknolojileri Bölüm Başkanı olarak görev yapıyorum."
      ],
      en: [
        "Born in Samsun in 1987, I earned my B.Sc. in Civil Engineering from Karadeniz Technical University (KTU) and completed M.Sc. and Ph.D. coursework in Transportation Engineering at Ondokuz Mayıs University (OMU).",
        "Following field leadership at SAMULAŞ and Samsun Metropolitan Municipality, I serve at Samsun University as Vice Director of TBMYO (2021+), Vice Director of TTO (2023–2026), Quality Commission Member, and Head of the Department of Machinery and Metal Technologies (2026+)."
      ]
    },
    {
      keywords: ["ders", "ogrenci", "mufredat", "mentör", "egitim", "course", "teaching", "student", "curriculum"],
      tr: [
        "Samsun Üniversitesi Teknik Bilimler MYO'da ön lisans öğrencilerine ulaşım planlaması, raylı sistem teknolojileri, imalat kalitesi ve teknoloji girişimciliği alanlarında uygulamalı dersler veriyorum.",
        "Ayrıca öğrenci ekiplerinin TÜBİTAK 2209 ve sanayi odaklı bitirme projelerini gerçek fabrika problemleriyle buluşturarak mezuniyet öncesi saha yetkinliği kazanmalarını sağlıyorum."
      ],
      en: [
        "At Samsun University TBMYO, I teach applied associate-degree modules covering transportation planning, rail systems technologies, production quality, and technology entrepreneurship.",
        "I also mentor student teams on TÜBİTAK research proposals and industry capstone projects connected directly to regional factories."
      ]
    },
    {
      keywords: ["yayin", "makale", "bildiri", "scholar", "avesis", "apa", "yayinlar", "paper", "publication", "article"],
      tr: [
        "Hafif raylı sistem kurp yağlama ekonomisi, YSA kavşak gecikme tahminleri, kentsel trafik analitiği ve Ti-6Al-4V yüzey işleme konularında uluslararası hakemli makalelerim, kongre bildirilerim ve yüksek lisans tezim bulunmaktadır.",
        "Tüm 8 temel eserin özetlerine ve tek tıkla kopyalanabilir APA atıf formatlarına sayfanın Yayınlar bölümünden veya Google Akademik / AVESİS profillerimden ulaşabilirsiniz."
      ],
      en: [
        "My portfolio includes peer-reviewed journal articles, conference proceedings, and an M.Sc. thesis spanning rail curve lubrication economics, ANN intersection modeling, urban mobility, and Ti-6Al-4V surface finishing.",
        "Full abstracts and one-click APA citations are available in the Publications section as well as on Google Scholar and AVESİS."
      ]
    },
    {
      keywords: ["sehir", "harita", "nerede", "il", "bolge", "turkiye", "karadeniz", "map", "city", "cities", "province"],
      tr: [
        "Danışmanlık ve Ar-Ge iş birliklerim Samsun Üniversitesi TTO merkezli olmak üzere Karadeniz Bölgesi (Samsun, Trabzon, Ordu, Çorum, Amasya, Tokat, Sinop) ile Marmara, İç Anadolu, Ege, Akdeniz ve Güneydoğu Anadolu'daki 18 ilde yürütülmektedir.",
        "Türkiye haritasında herhangi bir il baloncuğunun üzerine gelerek proje yoğunluğunu, tıklayarak o ile özel çalışma özetini inceleyebilirsiniz."
      ],
      en: [
        "Anchored in Samsun via Samsun University TTO, my consultancy and R&D engagements span 18 provinces across the Black Sea, Marmara, Central Anatolia, Aegean, Mediterranean, and Southeastern regions.",
        "You can hover over or click any province bubble on the interactive Türkiye map to review regional engagement volume and focus."
      ]
    },
    {
      keywords: ["iletisim", "telefon", "eposta", "mail", "adres", "ofis", "contact", "email", "phone"],
      tr: [
        "Kurumsal danışmanlık ve akademik iş birliği talepleriniz için doğrudan alisamet.ayvaz@samsun.edu.tr e-posta adresinden veya +90 (362) 313 0055 / 2605 dahili hattından ulaşabilirsiniz.",
        "Ayrıca İletişim sayfasındaki Kurumsal Başvuru Terminali üzerinden şirket adı, alan ve proje özetinizi girerek hazır bir talep metni oluşturabilirsiniz."
      ],
      en: [
        "For corporate consultancy or academic collaboration inquiries, you can reach me at alisamet.ayvaz@samsun.edu.tr or +90 (362) 313 0055 (ext. 2605).",
        "You can also use the Corporate Inquiry Terminal on the Contact page to generate a structured consultation brief."
      ]
    },
    {
      keywords: ["danismanlik", "buyume", "ilerleyis", "proje", "verimlilik", "kapasite", "darbogaz", "kalite", "sanayi", "consultancy", "growth", "efficiency"],
      tr: [
        "Şirketlere sunduğum akademik danışmanlık dört ana sütuna dayanır: (1) Proje İlerleyişi ve Kilometre Taşı Yönetimi, (2) Fabrika Kapasite Büyümesi ve Ölçeklenme, (3) Üretim Verimliliği ve İstatistiksel Kalite Kontrol, (4) TÜBİTAK / TTO Destekli Ar-Ge ve Kurumsallaşma.",
        "Hangi aşamada olursanız olun, önce sahadaki darboğazları ölçüyor, ardından mühendislik ve yönetim ekipleri için haftalık takip edilebilir net bir eylem planı oluşturuyoruz."
      ],
      en: [
        "My academic consultancy for companies is built on four pillars: (1) Project Progress & Milestone Governance, (2) Capacity Expansion & Scaling, (3) Production Efficiency & Quality Control, and (4) TÜBİTAK / TTO-Backed R&D.",
        "We begin by quantifying bottlenecks on the shop floor and then establish a clear, weekly auditable roadmap for your engineering and management teams."
      ]
    },
    {
      keywords: ["merhaba", "selam", "nasilsin", "hello", "hi", "hey"],
      tr: [
        "Merhaba! Ben YapayAliSamet. Öğr. Gör. Ali Samet Ayvaz'ın proje ilerleyiş takibi, şirket büyümesi danışmanlığı, raylı sistemler, YSA trafik modellemesi ve TÜBİTAK 1831 çalışmalarıyla ilgili sorularınızı yanıtlamak için buradayım.",
        "Sol listeden hazır bir danışmanlık konusu seçebilir veya kendi mesajınızı aşağıya yazıp gönderebilirsiniz."
      ],
      en: [
        "Hello! I am YapayAliSamet. I am here to answer your questions about Lecturer Ali Samet Ayvaz's academic consultancy, rail systems maintenance, ANN traffic modeling, and TÜBİTAK 1831 industrial mentorship.",
        "Pick a channel from the sidebar or type your own message below."
      ]
    }
  ];

  const SUPPORTED_LANGS = ["en", "tr", "de", "ru", "ar", "fr", "es"];

  function getPack(lang) {
    return (window.CODEX_I18N_PACKS && window.CODEX_I18N_PACKS[lang]) || null;
  }

  function getExtraDict(lang) {
    const base = EK_CEVIRILER.en;
    if (lang === "tr") return Object.assign({}, base, EK_CEVIRILER.tr);
    if (lang === "en") return base;
    const pack = getPack(lang);
    return pack && pack.extras ? Object.assign({}, base, pack.extras) : base;
  }

  function normalizeText(text) {
    let s = (text || "").normalize("NFKC").toLowerCase();
    s = s
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/[ıİ]/g, "i")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/ß/g, "ss")
      .replace(/ä/g, "a")
      .replace(/[éèêë]/g, "e")
      .replace(/[àâá]/g, "a")
      .replace(/[îïí]/g, "i")
      .replace(/[ôó]/g, "o")
      .replace(/[ûú]/g, "u")
      .replace(/ñ/g, "n");
    return s.replace(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff\s]/g, " ");
  }

  function findAssistantReply(question, lang) {
    const clean = normalizeText(question);
    let bestIndex = -1;
    let bestScore = 0;

    for (let i = 0; i < BILGI_BANKASI.length; i++) {
      const entry = BILGI_BANKASI[i];
      let score = 0;
      const allKeywords = entry.keywords.slice();
      SUPPORTED_LANGS.forEach(function (code) {
        const pk = getPack(code);
        const extraKws = pk && pk.chat && pk.chat.kb && pk.chat.kb[String(i)] && pk.chat.kb[String(i)].keywords;
        if (Array.isArray(extraKws)) {
          for (let k = 0; k < extraKws.length; k++) {
            allKeywords.push(extraKws[k]);
          }
        }
      });

      for (let j = 0; j < allKeywords.length; j++) {
        const kw = normalizeText(allKeywords[j]).trim();
        if (kw && clean.indexOf(kw) !== -1) {
          score += kw.length > 5 ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    if (bestIndex !== -1) {
      const pack = getPack(lang);
      const packReply = pack && pack.chat && pack.chat.kb && pack.chat.kb[String(bestIndex)] && pack.chat.kb[String(bestIndex)].reply;
      if (Array.isArray(packReply) && packReply.length) return packReply;
      return lang === "tr" ? BILGI_BANKASI[bestIndex].tr : BILGI_BANKASI[bestIndex].en;
    }

    const dict = getExtraDict(lang);
    return [dict["wa.fallback1"], dict["wa.fallback2"]];
  }

  function getCurrentLang() {
    const docLang = document.documentElement.getAttribute("lang");
    if (SUPPORTED_LANGS.indexOf(docLang) !== -1) return docLang;
    try {
      const stored = localStorage.getItem("codex-lang-v3");
      if (SUPPORTED_LANGS.indexOf(stored) !== -1) return stored;
    } catch (e) {}
    return "en";
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-codex-theme") === "obsidian"
      ? "obsidian"
      : "parchment";
  }

  function formatTime() {
    const d = new Date();
    const h = String(d.getHours()).padStart(2, "0");
    const m = String(d.getMinutes()).padStart(2, "0");
    return h + ":" + m;
  }

  function applyExtraTranslations(lang) {
    const dict = getExtraDict(lang);
    document.querySelectorAll("[data-ek-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-ek-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-ek-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-ek-placeholder");
      if (key && dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });
    document.querySelectorAll("[data-ek-title]").forEach(function (el) {
      const key = el.getAttribute("data-ek-title");
      if (key && dict[key] !== undefined) {
        el.setAttribute("title", dict[key]);
      }
    });
    document.querySelectorAll("[data-ek-aria]").forEach(function (el) {
      const key = el.getAttribute("data-ek-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });
    document.querySelectorAll("[data-ek-alt]").forEach(function (el) {
      const key = el.getAttribute("data-ek-alt");
      if (key && dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });
  }

  function computeMapKpis() {
    const citiesEl = document.getElementById("haritaSehirSayisi");
    const projectsEl = document.getElementById("haritaProjeSayisi");
    const regionsEl = document.getElementById("haritaBolgeSayisi");

    const uniqueRegions = {};
    let totalCount = 0;
    DANISMANLIK_SEHIRLERI.forEach(function (item) {
      totalCount += item.count;
      uniqueRegions[item.region] = true;
    });

    if (citiesEl) citiesEl.textContent = String(DANISMANLIK_SEHIRLERI.length);
    if (projectsEl) projectsEl.textContent = String(totalCount) + "+";
    if (regionsEl) regionsEl.textContent = String(Object.keys(uniqueRegions).length);
  }

  function initConsultancyMap() {
    const mapContainer = document.getElementById("danismanlikTurkiyeHaritasi");
    if (!mapContainer || typeof window.L === "undefined") return null;

    const L = window.L;
    const TURKEY_CENTER = [39.05, 35.25];
    const TURKEY_ZOOM = 6;

    const map = L.map(mapContainer, {
      center: TURKEY_CENTER,
      zoom: TURKEY_ZOOM,
      minZoom: 5,
      maxZoom: 10,
      scrollWheelZoom: false,
      zoomControl: true,
      maxBounds: [[34.5, 24.0], [43.5, 46.5]],
      maxBoundsViscosity: 0.7
    });

    let activeTileGroup = null;
    let activeLayerMode = "street";
    const markers = [];

    function applyMapLayer(mode) {
      activeLayerMode = mode === "satellite" ? "satellite" : "street";
      if (activeTileGroup) {
        map.removeLayer(activeTileGroup);
      }

      if (activeLayerMode === "satellite") {
        const satBase = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18,
          attribution: "&copy; Esri, Maxar, Earthstar Geographics, OpenStreetMap"
        });
        const satRef = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18
        });
        activeTileGroup = L.layerGroup([satBase, satRef]).addTo(map);
      } else {
        const streetLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18,
          attribution: "&copy; Esri, HERE, Garmin, OpenStreetMap"
        });
        activeTileGroup = L.layerGroup([streetLayer]).addTo(map);
      }
    }

    function getRadius(item) {
      if (item.level === "cok") return Math.min(22, 13 + Math.round(item.count * 0.55));
      if (item.level === "orta") return Math.min(15, 9 + item.count);
      return 7 + item.count;
    }

    function getMarkerStyle(level, hovered) {
      if (level === "cok") {
        return hovered
          ? { fillColor: "#b91c1c", color: "#ffffff", weight: 3, fillOpacity: 0.98, opacity: 1 }
          : { fillColor: "#d9381e", color: "#ffffff", weight: 2.6, fillOpacity: 0.88, opacity: 0.98 };
      }
      if (level === "orta") {
        return hovered
          ? { fillColor: "#c2410c", color: "#ffffff", weight: 2.8, fillOpacity: 0.98, opacity: 1 }
          : { fillColor: "#e07a16", color: "#ffffff", weight: 2.3, fillOpacity: 0.86, opacity: 0.96 };
      }
      return hovered
        ? { fillColor: "#0f766e", color: "#ffffff", weight: 2.5, fillOpacity: 0.98, opacity: 1 }
        : { fillColor: "#0d9488", color: "#ffffff", weight: 2, fillOpacity: 0.86, opacity: 0.96 };
    }

    function buildPopupHtml(item, lang) {
      const dict = getExtraDict(lang);
      const pack = getPack(lang);
      const unitLabel = dict["map.unitLong"];
      const summary = (pack && pack.cities && pack.cities[item.name]) || (lang === "tr" ? item.trSummary : item.enSummary);
      const ctaText = dict["map.cta"];

      const wrapper = document.createElement("div");
      const title = document.createElement("div");
      title.className = "harita-pencere-baslik";
      title.textContent = item.name + " · " + item.count + " " + unitLabel;

      const region = document.createElement("div");
      region.className = "harita-pencere-bolge";
      region.textContent = item.region;

      const desc = document.createElement("p");
      desc.className = "harita-pencere-ozet";
      desc.textContent = summary;

      const link = document.createElement("a");
      link.className = "harita-pencere-link";
      link.href = "iletisim.html#talep";
      link.textContent = ctaText + " →";

      wrapper.appendChild(title);
      wrapper.appendChild(region);
      wrapper.appendChild(desc);
      wrapper.appendChild(link);
      return wrapper;
    }

    function buildTooltipText(item, lang) {
      const unit = getExtraDict(lang)["map.unitShort"];
      return item.name + " · " + item.count + " " + unit;
    }

    const initialLang = getCurrentLang();
    applyMapLayer(activeLayerMode);

    L.marker([41.2867, 36.33], {
      icon: L.divIcon({
        className: "harita-merkez-nabiz",
        html: '<span class="harita-nabiz-halka"></span>',
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      }),
      interactive: false
    }).addTo(map);

    DANISMANLIK_SEHIRLERI.forEach(function (item) {
      const baseRadius = getRadius(item);
      const marker = L.circleMarker([item.lat, item.lng], Object.assign({
        radius: baseRadius
      }, getMarkerStyle(item.level, false))).addTo(map);

      marker.bindTooltip(buildTooltipText(item, initialLang), {
        direction: "top",
        offset: [0, -baseRadius + 2],
        className: "harita-balon-ipucu"
      });

      marker.bindPopup(buildPopupHtml(item, initialLang), {
        maxWidth: 270
      });

      marker.on("mouseover", function () {
        marker.setRadius(baseRadius + 3);
        marker.setStyle(getMarkerStyle(item.level, true));
      });

      marker.on("mouseout", function () {
        marker.setRadius(baseRadius);
        marker.setStyle(getMarkerStyle(item.level, false));
      });

      markers.push({ item: item, marker: marker, baseRadius: baseRadius });
    });

    const layerBtns = document.querySelectorAll(".harita-katman-buton[data-harita-katman]");
    layerBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextMode = btn.getAttribute("data-harita-katman") || "street";
        layerBtns.forEach(function (b) {
          b.classList.toggle("secili", b.getAttribute("data-harita-katman") === nextMode);
        });
        applyMapLayer(nextMode);
      });
    });

    const resetBtn = document.getElementById("haritaSifirlaButon");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        map.flyTo(TURKEY_CENTER, TURKEY_ZOOM, { duration: 0.65 });
      });
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              map.invalidateSize();
            }, 180);
          }
        });
      }, { threshold: 0.12 });
      io.observe(mapContainer);
    }

    window.addEventListener("resize", function () {
      map.invalidateSize();
    });

    setTimeout(function () {
      map.invalidateSize();
    }, 350);

    return {
      updateTheme: function () {
        markers.forEach(function (entry) {
          entry.marker.setRadius(entry.baseRadius);
          entry.marker.setStyle(getMarkerStyle(entry.item.level, false));
        });
      },
      updateLanguage: function (lang) {
        markers.forEach(function (entry) {
          entry.marker.setTooltipContent(buildTooltipText(entry.item, lang));
          entry.marker.setPopupContent(buildPopupHtml(entry.item, lang));
        });
      }
    };
  }

  function initYapayAliSamet() {
    const form = document.getElementById("yapaySohbetFormu");
    const input = document.getElementById("yapaySoruGirisi");
    const messagesBox = document.getElementById("yapayMesajAlani");
    const statusEl = document.getElementById("waDurumMetni");
    const resetBtn = document.getElementById("waSifirlaButon");
    const topicRows = document.querySelectorAll(".wa-konu-satir");
    const mobileTopicBtns = document.querySelectorAll(".wa-mobil-konu-buton");

    if (!form || !input || !messagesBox) return null;

    let hasUserInteraction = false;
    let isTyping = false;

    function scrollMessagesToBottom() {
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function setTypingStatus(active, lang) {
      const dict = getExtraDict(lang);
      if (statusEl) {
        statusEl.textContent = active ? dict["wa.typing"] : dict["wa.online"];
        statusEl.classList.toggle("yaziyor-durum", active);
      }
    }

    function appendNoticePills(lang) {
      const dict = getExtraDict(lang);

      const dateRow = document.createElement("div");
      dateRow.className = "wa-tarih-satir";
      const datePill = document.createElement("span");
      datePill.className = "wa-tarih-etiket";
      datePill.setAttribute("data-ek-i18n", "wa.today");
      datePill.textContent = dict["wa.today"];
      dateRow.appendChild(datePill);
      messagesBox.appendChild(dateRow);

      const noticeRow = document.createElement("div");
      noticeRow.className = "wa-bilgi-satir";
      const noticePill = document.createElement("div");
      noticePill.className = "wa-bilgi-serit";
      const lockIcon = document.createElement("i");
      lockIcon.className = "bi bi-shield-lock-fill me-1";
      lockIcon.setAttribute("aria-hidden", "true");
      const noticeText = document.createElement("span");
      noticeText.setAttribute("data-ek-i18n", "wa.notice");
      noticeText.textContent = dict["wa.notice"];
      noticePill.appendChild(lockIcon);
      noticePill.appendChild(noticeText);
      noticeRow.appendChild(noticePill);
      messagesBox.appendChild(noticeRow);
    }

    function appendUserBubble(text, timeStr) {
      const row = document.createElement("div");
      row.className = "wa-satir-kullanici";

      const bubble = document.createElement("div");
      bubble.className = "wa-balon-kullanici";

      const body = document.createElement("div");
      body.className = "wa-balon-metin";
      body.textContent = text;

      const meta = document.createElement("div");
      meta.className = "wa-balon-meta";

      const timeSpan = document.createElement("span");
      timeSpan.className = "wa-saat";
      timeSpan.textContent = timeStr || formatTime();

      const checkIcon = document.createElement("i");
      checkIcon.className = "bi bi-check2-all wa-okundu-ikon";
      checkIcon.setAttribute("aria-hidden", "true");

      meta.appendChild(timeSpan);
      meta.appendChild(checkIcon);
      bubble.appendChild(body);
      bubble.appendChild(meta);
      row.appendChild(bubble);
      messagesBox.appendChild(row);
      scrollMessagesToBottom();
    }

    function appendAssistantBubble(paragraphs, timeStr) {
      const row = document.createElement("div");
      row.className = "wa-satir-asistan";

      const bubble = document.createElement("div");
      bubble.className = "wa-balon-asistan";

      const sender = document.createElement("div");
      sender.className = "wa-balon-gonderen";
      sender.textContent = "YapayAliSamet";

      const content = document.createElement("div");
      content.className = "wa-balon-metin";
      paragraphs.forEach(function (pText) {
        const p = document.createElement("p");
        p.textContent = pText;
        content.appendChild(p);
      });

      const meta = document.createElement("div");
      meta.className = "wa-balon-meta";
      const timeSpan = document.createElement("span");
      timeSpan.className = "wa-saat";
      timeSpan.textContent = timeStr || formatTime();
      meta.appendChild(timeSpan);

      bubble.appendChild(sender);
      bubble.appendChild(content);
      bubble.appendChild(meta);
      row.appendChild(bubble);
      messagesBox.appendChild(row);
      scrollMessagesToBottom();
    }

    function appendTypingIndicator() {
      const row = document.createElement("div");
      row.className = "wa-satir-asistan";

      const box = document.createElement("div");
      box.className = "wa-yaziyor-balon";

      for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        dot.className = "wa-yaziyor-nokta";
        box.appendChild(dot);
      }

      row.appendChild(box);
      messagesBox.appendChild(row);
      scrollMessagesToBottom();
      return row;
    }

    function setActiveTopic(topicKey) {
      topicRows.forEach(function (row) {
        row.classList.toggle("secili", row.getAttribute("data-konu-anahtar") === topicKey);
      });
      mobileTopicBtns.forEach(function (btn) {
        btn.classList.toggle("secili", btn.getAttribute("data-konu-anahtar") === topicKey);
      });
    }

    function renderInitialSample(lang) {
      if (hasUserInteraction) return;
      const pack = getPack(lang);
      const sample = (pack && pack.chat && pack.chat.sample) || (lang === "tr" ? ORNEK_SOHBET.tr : ORNEK_SOHBET.en);
      messagesBox.innerHTML = "";
      appendNoticePills(lang);
      appendUserBubble(sample.soru, "09:41");
      appendAssistantBubble(sample.cevapParagraflar, "09:41");
      setActiveTopic("growth");
      setTypingStatus(false, lang);
      messagesBox.scrollTop = 0;
    }

    function handleQuestionSubmit(rawQuestion) {
      const question = (rawQuestion || "").trim();
      if (!question || isTyping) return;

      hasUserInteraction = true;
      isTyping = true;
      const lang = getCurrentLang();
      appendUserBubble(question);
      input.value = "";
      setTypingStatus(true, lang);

      const typingRow = appendTypingIndicator();
      setTimeout(function () {
        if (typingRow.parentNode) {
          typingRow.parentNode.removeChild(typingRow);
        }
        const replyParagraphs = findAssistantReply(question, lang);
        appendAssistantBubble(replyParagraphs);
        setTypingStatus(false, getCurrentLang());
        isTyping = false;
      }, 480);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleQuestionSubmit(input.value);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleQuestionSubmit(input.value);
      }
    });

    const topicQuestionKeys = {
      growth: "wa.qGrowth",
      rail: "wa.qRail",
      tubitak: "wa.qTubitak",
      ysa: "wa.qYsa",
      cost: "wa.qCost"
    };

    function bindTopicTrigger(el) {
      el.addEventListener("click", function () {
        if (isTyping) return;
        const lang = getCurrentLang();
        const key = el.getAttribute("data-konu-anahtar");
        if (key) setActiveTopic(key);
        const dict = getExtraDict(lang);
        const qKey = key ? topicQuestionKeys[key] : null;
        const q = (qKey && dict[qKey]) || (lang === "tr" ? el.getAttribute("data-soru-tr") : el.getAttribute("data-soru-en")) || "";
        if (q) {
          handleQuestionSubmit(q);
          input.focus();
        }
      });
    }

    topicRows.forEach(bindTopicTrigger);
    mobileTopicBtns.forEach(bindTopicTrigger);

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (isTyping) return;
        hasUserInteraction = false;
        renderInitialSample(getCurrentLang());
      });
    }

    renderInitialSample(getCurrentLang());

    return {
      updateLanguage: function (lang) {
        setTypingStatus(false, lang);
        renderInitialSample(lang);
      }
    };
  }

  function initPressArchive() {
    const mansetEl = document.getElementById("basinMansetKart");
    const gridEl = document.getElementById("basinHaberIzgara");
    const filterGroup = document.getElementById("basinFiltreGrup");
    const prevBtn = document.getElementById("basinOncekiBtn");
    const nextBtn = document.getElementById("basinSonrakiBtn");
    const pageInfoEl = document.getElementById("basinSayfaBilgi");
    const showAllBtn = document.getElementById("basinTumuBtn");

    if (!mansetEl || !gridEl) return null;

    let activeFilter = "all";
    let activeId = BASIN_HABERLERI[0].id;
    let currentPage = 1;
    let showAll = false;
    const perPage = 6;

    function getCategoryMeta(cat, lang) {
      const dict = getExtraDict(lang);
      if (cat === "tto") return { label: dict["news.catTto"], cls: "basin-ajans-tto" };
      if (cat === "ulusal") return { label: dict["news.catUlusal"], cls: "basin-ajans-ulusal" };
      return { label: dict["news.catYerel"], cls: "basin-ajans-yerel" };
    }

    function getNewsLocalized(item, lang) {
      const pack = getPack(lang);
      const custom = pack && pack.news && pack.news[item.id];
      if (custom) return custom;
      if (lang === "tr") {
        return { title: item.trTitle, excerpt: item.trExcerpt, body: item.trBody };
      }
      return { title: item.enTitle, excerpt: item.enExcerpt, body: item.enBody };
    }

    function getFilteredItems() {
      if (activeFilter === "all") return BASIN_HABERLERI;
      return BASIN_HABERLERI.filter(function (item) {
        return item.cat === activeFilter;
      });
    }

    function renderManset(item, lang) {
      const dict = getExtraDict(lang);
      const meta = getCategoryMeta(item.cat, lang);
      const loc = getNewsLocalized(item, lang);
      const titleText = loc.title;
      const bodyArr = loc.body;

      mansetEl.href = item.url;
      mansetEl.innerHTML = "";

      const mediaCol = document.createElement("div");
      mediaCol.className = "basin-manset-gorsel-kutu";

      const img = document.createElement("img");
      img.src = item.img;
      img.alt = titleText;
      img.className = "basin-manset-gorsel";
      img.loading = "lazy";

      const shade = document.createElement("div");
      shade.className = "basin-manset-perde";
      shade.setAttribute("aria-hidden", "true");

      const badges = document.createElement("div");
      badges.className = "basin-manset-rozetler";

      const catBadge = document.createElement("span");
      catBadge.className = "basin-ajans-rozet " + meta.cls;
      catBadge.textContent = meta.label;

      const dateBadge = document.createElement("span");
      dateBadge.className = "basin-kart-tarih";
      dateBadge.textContent = item.date;

      badges.appendChild(catBadge);
      badges.appendChild(dateBadge);
      mediaCol.appendChild(img);
      mediaCol.appendChild(shade);
      mediaCol.appendChild(badges);

      const bodyCol = document.createElement("div");
      bodyCol.className = "basin-manset-govde";

      const topMeta = document.createElement("div");
      topMeta.className = "yazi-mono cok-kucuk-yazi altin-yazi mb-2";
      topMeta.textContent = item.agency + " · " + item.date;

      const title = document.createElement("h3");
      title.className = "basin-manset-baslik yazi-syne";
      title.textContent = titleText;

      const textWrap = document.createElement("div");
      textWrap.className = "basin-manset-ozet";
      bodyArr.forEach(function (pText) {
        const p = document.createElement("p");
        p.textContent = pText;
        textWrap.appendChild(p);
      });

      const bottomRow = document.createElement("div");
      bottomRow.className = "basin-manset-alt";

      const srcChip = document.createElement("span");
      srcChip.className = "btn cerceve-buton btn-sm yazi-mono";

      const srcSpan = document.createElement("span");
      srcSpan.textContent = dict["news.sourceLink"];
      const srcIcon = document.createElement("i");
      srcIcon.className = "bi bi-arrow-up-right ms-1";

      srcChip.appendChild(srcSpan);
      srcChip.appendChild(srcIcon);
      bottomRow.appendChild(srcChip);

      bodyCol.appendChild(topMeta);
      bodyCol.appendChild(title);
      bodyCol.appendChild(textWrap);
      bodyCol.appendChild(bottomRow);

      mansetEl.appendChild(mediaCol);
      mansetEl.appendChild(bodyCol);
    }

    function renderGrid(lang) {
      const dict = getExtraDict(lang);
      const items = getFilteredItems();

      if (!items.some(function (x) { return x.id === activeId; }) && items.length) {
        activeId = items[0].id;
      }

      const activeItem = items.find(function (x) { return x.id === activeId; }) || BASIN_HABERLERI[0];
      renderManset(activeItem, lang);

      const totalPages = Math.max(1, Math.ceil(items.length / perPage));
      if (currentPage > totalPages) currentPage = totalPages;

      const visible = showAll
        ? items
        : items.slice((currentPage - 1) * perPage, currentPage * perPage);

      gridEl.innerHTML = "";

      visible.forEach(function (item) {
        const meta = getCategoryMeta(item.cat, lang);
        const loc = getNewsLocalized(item, lang);
        const titleText = loc.title;

        const card = document.createElement("a");
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.className = "basin-kart" + (item.id === activeId ? " secili" : "");
        card.setAttribute("data-haber-id", item.id);

        const mediaBox = document.createElement("div");
        mediaBox.className = "basin-kart-gorsel-kutu";

        const img = document.createElement("img");
        img.src = item.img;
        img.alt = titleText;
        img.className = "basin-kart-gorsel";
        img.loading = "lazy";

        const shade = document.createElement("div");
        shade.className = "basin-kart-gorsel-perde";
        shade.setAttribute("aria-hidden", "true");

        const badges = document.createElement("div");
        badges.className = "basin-kart-gorsel-rozetler";

        const badge = document.createElement("span");
        badge.className = "basin-ajans-rozet " + meta.cls;
        badge.textContent = meta.label;

        const dt = document.createElement("span");
        dt.className = "basin-kart-tarih";
        dt.textContent = item.date;

        badges.appendChild(badge);
        badges.appendChild(dt);
        mediaBox.appendChild(img);
        mediaBox.appendChild(shade);
        mediaBox.appendChild(badges);

        const bodyWrap = document.createElement("div");
        bodyWrap.className = "basin-kart-govde";

        const agencyLine = document.createElement("div");
        agencyLine.className = "basin-kart-ajans yazi-mono";
        agencyLine.textContent = item.agency;

        const title = document.createElement("h4");
        title.className = "basin-kart-baslik yazi-syne";
        title.textContent = titleText;

        const excerpt = document.createElement("p");
        excerpt.className = "basin-kart-ozet";
        excerpt.textContent = loc.excerpt;

        const footer = document.createElement("div");
        footer.className = "basin-kart-alt";

        const readMore = document.createElement("span");
        readMore.className = "basin-kart-oku yazi-mono";
        readMore.textContent = dict["news.readMore"];

        const extIcon = document.createElement("i");
        extIcon.className = "bi bi-arrow-up-right basin-kart-oku";
        extIcon.setAttribute("aria-hidden", "true");

        footer.appendChild(readMore);
        footer.appendChild(extIcon);

        bodyWrap.appendChild(agencyLine);
        bodyWrap.appendChild(title);
        bodyWrap.appendChild(excerpt);
        bodyWrap.appendChild(footer);

        card.appendChild(mediaBox);
        card.appendChild(bodyWrap);

        gridEl.appendChild(card);
      });

      if (pageInfoEl) {
        pageInfoEl.textContent = showAll
          ? String(items.length) + " / " + String(items.length)
          : dict["news.pageWord"] + " " + String(currentPage) + " / " + String(totalPages);
      }

      if (prevBtn) prevBtn.disabled = showAll || currentPage <= 1;
      if (nextBtn) nextBtn.disabled = showAll || currentPage >= totalPages;

      if (showAllBtn) {
        const span = showAllBtn.querySelector("span");
        const labelText = showAll ? dict["news.showPaged"] : dict["news.showAll"];
        if (span) span.textContent = labelText;
        else showAllBtn.textContent = labelText;
      }
    }

    if (filterGroup) {
      const buttons = filterGroup.querySelectorAll("[data-basin-filtre]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-basin-filtre") || "all";
          currentPage = 1;
          buttons.forEach(function (b) {
            b.classList.toggle("active", b === btn);
          });
          renderGrid(getCurrentLang());
        });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentPage > 1) {
          currentPage -= 1;
          renderGrid(getCurrentLang());
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const items = getFilteredItems();
        const totalPages = Math.max(1, Math.ceil(items.length / perPage));
        if (currentPage < totalPages) {
          currentPage += 1;
          renderGrid(getCurrentLang());
        }
      });
    }

    if (showAllBtn) {
      showAllBtn.addEventListener("click", function () {
        showAll = !showAll;
        currentPage = 1;
        renderGrid(getCurrentLang());
      });
    }

    renderGrid(getCurrentLang());

    return {
      updateLanguage: function (lang) {
        renderGrid(lang);
      }
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    const initialLang = getCurrentLang();
    computeMapKpis();
    applyExtraTranslations(initialLang);

    const mapApi = initConsultancyMap();
    const pressApi = initPressArchive();
    const aiApi = initYapayAliSamet();

    let lastTheme = getCurrentTheme();
    let lastLang = initialLang;

    const observer = new MutationObserver(function () {
      const nextTheme = getCurrentTheme();
      const nextLang = getCurrentLang();

      if (nextTheme !== lastTheme) {
        lastTheme = nextTheme;
        if (mapApi) mapApi.updateTheme(nextTheme);
      }

      if (nextLang !== lastLang) {
        lastLang = nextLang;
        applyExtraTranslations(nextLang);
        if (mapApi) mapApi.updateLanguage(nextLang);
        if (pressApi) pressApi.updateLanguage(nextLang);
        if (aiApi) aiApi.updateLanguage(nextLang);
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-codex-theme", "lang"]
    });
  });
})();
