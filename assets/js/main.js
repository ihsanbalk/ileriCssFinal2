(() => {
  "use strict";

  const SUPPORTED_LANGS = ["en", "tr", "de", "ru", "ar", "fr", "es"];

  let currentLang = "en";
  try {
    const savedLang = localStorage.getItem("codex-lang-v3");
    if (SUPPORTED_LANGS.includes(savedLang)) currentLang = savedLang;
  } catch {

  }

  function getPack(lang) {
    return (window.CODEX_I18N_PACKS && window.CODEX_I18N_PACKS[lang]) || null;
  }

  function getDict(lang) {
    const base = I18N.en;
    if (lang === "tr") return Object.assign({}, base, I18N.tr);
    if (lang === "en") return base;
    const pack = getPack(lang);
    return pack && pack.main ? Object.assign({}, base, pack.main) : base;
  }

  function getRuntime(lang) {
    const base = RUNTIME_I18N.en;
    if (lang === "tr") return Object.assign({}, base, RUNTIME_I18N.tr);
    if (lang === "en") return base;
    const pack = getPack(lang);
    return pack && pack.runtime ? Object.assign({}, base, pack.runtime) : base;
  }

  function getPubLocalized(pub, lang) {
    const pack = getPack(lang);
    const custom = pack && pack.publications && pack.publications[pub.id];
    if (custom) return custom;
    if (lang === "tr") {
      return {
        categoryLabel: pub.categoryLabel,
        badge: pub.badge,
        dateLabel: pub.dateLabel,
        sectionTag: pub.sectionTag,
        tldr: pub.tldr,
        methodology: pub.methodology,
        findings: pub.findings
      };
    }
    return {
      categoryLabel: pub.categoryLabelEn,
      badge: pub.badgeEn || pub.badge,
      dateLabel: pub.dateLabelEn,
      sectionTag: pub.sectionTagEn || pub.sectionTag,
      tldr: pub.tldrEn,
      methodology: pub.methodologyEn,
      findings: pub.findingsEn
    };
  }

  const RUNTIME_I18N = {
    tr: {
      readSummary: "Özeti Oku",
      copyApa: "APA Kopyala",
      apaCopied: "APA atıf formatı panoya kopyalandı!",
      copyFailed: "Kopyalama başarısız — metni manuel seçebilirsiniz.",
      publicationWord: "YAYIN",
      abstractWord: "ÖZET",
      emailCopiedPrefix: "E-posta panoya kopyalandı: ",
      briefCopied: "Kurumsal danışmanlık özeti panoya kopyalandı!",
      briefPrepared: "E-posta istemciniz için danışmanlık taslağı hazırlandı!",
      defaultCompany: "Kurumsal Firma",
      defaultDomain: "Akademik Danışmanlık",
      phCompany: "[Şirket / Kurum Adı]",
      phContact: "[Yetkili Ad Soyad & İletişim]",
      phTimeline: "Ön görüşmede belirlenecek",
      phScope: "[Proje kapsamı ve teknik ihtiyaç özeti]",
      briefGreeting: "Sayın Öğr. Gör. Ali Samet Ayvaz,",
      briefIntro: "Samsun Üniversitesi bünyesinde yürütülen akademik danışmanlık / üniversite-sanayi iş birliği kapsamında firmamız adına ön görüşme talep ediyoruz.",
      briefLabelCompany: "Şirket / Kurum",
      briefLabelContact: "Yetkili & İletişim",
      briefLabelDomain: "Danışmanlık Alanı",
      briefLabelTimeline: "Hedef Takvim",
      briefLabelScope: "Proje Kapsamı & Hedef",
      briefClosing: "Saygılarımızla.",
      briefSubjectPrefix: "Akademik Danışmanlık Talebi"
    },
    en: {
      readSummary: "Read Summary",
      copyApa: "Copy APA",
      apaCopied: "APA citation copied to clipboard!",
      copyFailed: "Copy failed — please select text manually.",
      publicationWord: "PUBLICATION",
      abstractWord: "ABSTRACT",
      emailCopiedPrefix: "Email copied: ",
      briefCopied: "Consultancy summary copied to clipboard!",
      briefPrepared: "Consultancy inquiry draft prepared!",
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
      briefSubjectPrefix: "Consultancy Inquiry"
    }
  };

  const onLangChangeCallbacks = [];

  let cachedToastInstance = null;
  function showToast(msg) {
    const toastEl = document.getElementById("codexToast");
    const toastMsg = document.getElementById("codexToastMsg");
    if (toastMsg) toastMsg.textContent = msg;
    if (!cachedToastInstance && toastEl && window.bootstrap) {
      cachedToastInstance = new window.bootstrap.Toast(toastEl);
    }
    cachedToastInstance?.show();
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

  const PUBLICATIONS = [
    {
      id: "pub-metal-2026",
      num: "01",
      category: "materials",
      categoryLabel: "MALZEME & METALURJİ",
      categoryLabelEn: "MATERIALS & METALLURGY",
      badge: "METAL 2026",
      year: "2026",
      dateLabel: "MAYIS 2026 · BRNO, ÇEKYA",
      dateLabelEn: "MAY 2026 · BRNO, CZECH REPUBLIC",
      sectionTag: "METAL 2026 - N°01",
      title: "Effect of Cycling and Stirring Parameters on Surface Evolution of Ti-6Al-4V Alloys by Plasma Electrolytic Polishing",
      authors: "A. Çebi, H. Demirtaş, Ç. Bolat, Ali Samet Ayvaz",
      venue: "35th International Conference on Metallurgy and Materials (METAL 2026), Brno, Czech Republic",
      tldr: "Ti-6Al-4V titanyum alaşımlarının Plazma Elektrolitik Polisaj (PEP) işleminde çevrim süresi ve karıştırma parametrelerinin yüzey pürüzlülüğü ve mikroyapısal evrim üzerindeki etkisini deneysel olarak inceleyen uluslararası bildiri.",
      tldrEn: "International conference paper experimentally investigating the effect of cycling duration and stirring parameters on surface roughness and microstructural evolution of Ti-6Al-4V titanium alloys treated via Plasma Electrolytic Polishing (PEP).",
      methodology: "Bu çalışmada havacılık, biyomedikal ve hassas makine bileşenlerinde kritik öneme sahip Ti-6Al-4V alaşım numuneleri farklı karıştırma hızları ve işlem çevrimleri altında plazma elektrolitik polisaj (PEP) rejimlerine tabi tutulmuş; yüzey pürüzlülük değişimleri (Ra/Rz), kütle kaybı ve yüzey topografyası deneysel olarak analiz edilmiştir.",
      methodologyEn: "Ti-6Al-4V alloy specimens—critical in aerospace, biomedical, and precision machinery—were subjected to Plasma Electrolytic Polishing (PEP) regimes under varying electrolyte stirring speeds and cycling intervals, followed by experimental analysis of surface roughness (Ra/Rz), mass loss, and surface topography.",
      findings: [
        "Çevrim ve elektrolit karıştırma parametrelerinin yüzey pürüzlülüğünü azaltmada doğrudan belirleyici olduğu deneysel verilerle ortaya konmuştur.",
        "Geleneksel kimyasal aşındırmaya kıyasla çevre dostu ve kontrollü bir son yüzey işleme (yüzey kalitesi iyileştirme) protokolü tanımlanmıştır.",
        "Samsun Üniversitesi Teknik Bilimler MYO Makine ve Metal Teknolojileri alanındaki disiplinlerarası malzeme Ar-Ge çalışmalarının uluslararası çıktılarını temsil etmektedir."
      ],
      findingsEn: [
        "Experimental evidence demonstrates that cycling intervals and electrolyte stirring parameters directly govern surface roughness reduction.",
        "Defines an eco-friendly and controllable surface finishing protocol compared to conventional chemical etching.",
        "Represents international R&D outputs from Samsun University's Machinery and Metal Technologies research ecosystem."
      ],
      citation: "Çebi, A., Demirtaş, H., Bolat, Ç., & Ayvaz, A. S. (2026). Effect of Cycling and Stirring Parameters on Surface Evolution of Ti-6Al-4V Alloys by Plasma Electrolytic Polishing. 35th International Conference on Metallurgy and Materials (METAL 2026), Brno, Czech Republic."
    },
    {
      id: "pub-bakim-2025",
      num: "02",
      category: "rail",
      categoryLabel: "RAYLI SİSTEMLER",
      categoryLabelEn: "RAILWAY SYSTEMS",
      badge: "11. BAKIM KONGRESİ",
      badgeEn: "11th MAINTENANCE CONGRESS",
      year: "2025",
      dateLabel: "2025 · BİLDİRİLER KİTABI SS. 25–40",
      dateLabelEn: "2025 · PROCEEDINGS PP. 25–40",
      sectionTag: "RAYLI SİSTEM - N°02",
      sectionTagEn: "RAILWAY SYSTEMS - N°02",
      title: "Kent İçi Hafif Raylı Sistemlerde Periyodik Araç ve Hat Bakım Uygulamaları",
      authors: "Cengiz Görkem Dengiz, Ali Samet Ayvaz",
      venue: "11. Uluslararası Katılımlı Bakım Teknolojileri Kongresi ve Sergisi Bildiriler Kitabı, ss. 25–40",
      tldr: "Kent içi hafif raylı sistem işletmelerinde araç filosu ve demiryolu üstyapısının (ray, travers, makas, katener) emniyetli, kesintisiz ve düşük yaşam döngüsü maliyetiyle işletilmesine yönelik periyodik bakım mühendisliği analizi.",
      tldrEn: "Periodic maintenance engineering analysis for urban light-rail rolling stock and track superstructure (rail, sleepers, turnouts, catenary) targeting safe, uninterrupted, and cost-effective lifecycle operation.",
      methodology: "SAMULAŞ A.Ş. hafif raylı sistem saha işletme tecrübesi ve endüstriyel bakım standartları sentezlenerek hem taşıt (boji, tekerlek tornalama, fren) hem de hat üstyapısı (ray geometrisi, ekartman kontrolü, kaynak ve kurp bakımı) için önleyici ve kestirimci bakım matrisleri incelenmiştir.",
      methodologyEn: "Synthesizes SAMULAŞ light-rail field operation experience with industrial maintenance standards to establish preventive and predictive maintenance matrices covering both rolling stock (bogies, wheel profiling, braking) and track infrastructure (gauge, geometry, welding, curve care).",
      findings: [
        "Araç tekerlek profili ile ray mantarı aşınmasının eş zamanlı takip edilmesi işletme emniyetini artırmakta ve plansız duruşları azaltmaktadır.",
        "Periyodik hat geometrisi ölçümleri ve proaktif taşlama/yağlama programları altyapı yenileme maliyetlerini belirgin biçimde düşürmektedir.",
        "Kent içi raylı sistem işletmecileri ve MYO Raylı Sistemler öğrencileri için saha odaklı standart bakım referansı sunmaktadır."
      ],
      findingsEn: [
        "Coordinated tracking of wheel profile and railhead wear enhances operational safety and cuts unplanned downtime.",
        "Periodic track geometry inspections paired with proactive grinding and lubrication significantly lower renewal costs.",
        "Serves as a field-oriented maintenance reference for urban rail operators and Rail Systems Vocational School students."
      ],
      citation: "Dengiz, C. G., & Ayvaz, A. S. (2025). Kent İçi Hafif Raylı Sistemlerde Periyodik Araç ve Hat Bakım Uygulamaları. 11. Uluslararası Katılımlı Bakım Teknolojileri Kongresi ve Sergisi Bildiriler Kitabı, 25–40."
    },
    {
      id: "pub-interchanges-2023",
      num: "03",
      category: "geometry",
      categoryLabel: "TRAFİK & GEOMETRİ",
      categoryLabelEn: "TRAFFIC & GEOMETRY",
      badge: "JOURNALNX",
      year: "2023",
      dateLabel: "2023 · HAKEMLİ MAKALE",
      dateLabelEn: "2023 · PEER-REVIEWED ARTICLE",
      sectionTag: "TRAFİK - N°03",
      sectionTagEn: "TRAFFIC - N°03",
      title: "Transportation Recommendations for Traffic Delays at At-Grade Interchanges",
      authors: "Ali Samet Ayvaz",
      venue: "JournalNX - A Multidisciplinary Peer Reviewed Journal (2023)",
      tldr: "Hemzemin kavşaklarda meydana gelen araç gecikmelerini ve kuyruklanma kayıplarını azaltmaya yönelik geometrik tasarım, şerit kanalizasyonu ve trafik akış yönetimi temelli ulaştırma mühendisliği çözüm önerileri.",
      tldrEn: "Transportation engineering recommendations based on geometric design, lane channelization, and traffic flow management to reduce vehicle delays and queue losses at at-grade intersections.",
      methodology: "Kent içi hemzemin kavşak kollarındaki tıkanma nedenleri, dönüş yarıçapları, yaklaşım şerit sayıları ve sinyal/öncelik düzenlemeleri saha trafik gözlemleri üzerinden değerlendirilerek mühendislik iyileştirme senaryoları oluşturulmuştur.",
      methodologyEn: "Evaluates congestion drivers, turning radii, approach lane counts, and priority arrangements across urban at-grade intersection legs via field observations to formulate actionable geometric improvement scenarios.",
      findings: [
        "Kavşak yaklaşım geometrisindeki dönüş cebi eksikliklerinin ve görüş üçgeni engellerinin gecikmeleri katlayarak artırdığı tespit edilmiştir.",
        "Yüksek maliyetli köprülü kavşak yatırımları öncesinde düşük maliyetli geometrik düzenlemelerin kapasiteyi hızlı biçimde artırdığı gösterilmiştir.",
        "Belediye ulaşım planlama birimleri için uygulanabilir karar destek tavsiyeleri üretilmiştir."
      ],
      findingsEn: [
        "Demonstrates that missing turning pockets and sight-triangle obstructions exponentially amplify approach delays.",
        "Shows that low-cost geometric channelization boosts intersection capacity prior to expensive grade-separated investments.",
        "Provides practical decision-support guidelines for municipal transportation planning departments."
      ],
      citation: "Ayvaz, A. S. (2023). Transportation Recommendations for Traffic Delays at At-Grade Interchanges. JournalNX - A Multidisciplinary Peer Reviewed Journal."
    },
    {
      id: "pub-omu-tram-2022",
      num: "04",
      category: "geometry",
      categoryLabel: "TRAFİK & GEOMETRİ",
      categoryLabelEn: "TRAFFIC & GEOMETRY",
      badge: "IJIERT",
      year: "2022",
      dateLabel: "2022 · HAKEMLİ MAKALE",
      dateLabelEn: "2022 · PEER-REVIEWED ARTICLE",
      sectionTag: "GEOMETRİ - N°04",
      sectionTagEn: "GEOMETRY - N°04",
      title: "Arrangement in the Geometry of Ismet Inonu Boulevard Highway and OMÜ Rectorate Tram Stop",
      authors: "Ali Samet Ayvaz",
      venue: "International Journal of Innovations in Engineering Research and Technology (IJIERT), 2022",
      tldr: "Samsun İsmet İnönü Bulvarı karayolu koridoru ile Ondokuz Mayıs Üniversitesi (OMÜ) Rektörlük tramvay durağı arasındaki yaya erişimi, karayolu akışı ve hafif raylı sistem entegrasyonunu iyileştiren geometrik düzenleme projesi.",
      tldrEn: "Geometric rearrangement study improving pedestrian safety, highway throughput, and light-rail integration between Ismet Inonu Boulevard and the OMÜ Rectorate tram stop in Samsun.",
      methodology: "Yoğun kampüs giriş-çıkış saatlerindeki yaya-araç kesişimleri, tramvay istasyon platformu ve karayolu şerit geometrisi yerinde incelenmiş; güvenli yaya geçitleri, durak cepleri ve şerit sürekliliği için yeniden boyutlandırma yapılmıştır.",
      methodologyEn: "Examines peak campus pedestrian-vehicle conflicts, tram platform clearance, and highway lane geometry on site to redesign safe crosswalks, stop bays, and lane continuity.",
      findings: [
        "Tramvay durağı ile karayolu şeritleri arasındaki geometrik daralmalar ortadan kaldırılarak darboğaz etkisinin giderilebileceği modellenmiştir.",
        "Üniversite öğrencilerinin yaya hareketliliği için daha güvenli ve erişilebilir aktarma geometrisi tasarlanmıştır.",
        "Samsun Büyükşehir Belediyesi koridor uygulamalarına bilimsel mühendislik altlığı kazandırılmıştır."
      ],
      findingsEn: [
        "Models the elimination of bottleneck effects by resolving geometric pinch points between the tram stop and adjacent traffic lanes.",
        "Designs safer, more accessible multimodal transfer geometry for university pedestrian flows.",
        "Provides a scientific engineering basis for Samsun Metropolitan Municipality corridor upgrades."
      ],
      citation: "Ayvaz, A. S. (2022). Arrangement in the Geometry of Ismet Inonu Boulevard Highway and OMÜ Rectorate Tram Stop. International Journal of Innovations in Engineering Research and Technology (IJIERT)."
    },
    {
      id: "pub-bafra-2022",
      num: "05",
      category: "geometry",
      categoryLabel: "TRAFİK & GEOMETRİ",
      categoryLabelEn: "TRAFFIC & GEOMETRY",
      badge: "JOURNALNX",
      year: "2022",
      dateLabel: "2022 · BAFRA PROJESİ",
      dateLabelEn: "2022 · BAFRA PROJECT",
      sectionTag: "PLANLAMA - N°05",
      sectionTagEn: "PLANNING - N°05",
      title: "Geometric Arrangement Plan on 3 Streets in Bafra District",
      authors: "Ali Samet Ayvaz",
      venue: "JournalNX - A Multidisciplinary Peer Reviewed Journal (2022)",
      tldr: "Samsun Bafra ilçesindeki üç ana kent içi caddede trafik akış güvenliği, parklanma disiplini ve geometrik kapasite artışı sağlayan ulaştırma planlama ve projelendirme modeli.",
      tldrEn: "Urban transportation planning and geometric design model enhancing traffic flow safety, parking discipline, and street capacity across three arterial streets in Bafra, Samsun.",
      methodology: "İlçe merkezindeki üç kritik ticari caddenin mevcut enkesit ölçümleri, yaya kaldırımı genişlikleri, yol kenarı parklanmalar ve kavşak bağlantı noktaları haritalanarak geometrik yeniden düzenleme planı geliştirilmiştir.",
      methodologyEn: "Maps existing cross-sections, sidewalk widths, curbside parking friction, and junction nodes along three commercial arteries to formulate a comprehensive geometric redesign plan.",
      findings: [
        "Kontrolsüz çift sıra parklanmanın yol kapasitesini %40'a varan oranlarda düşürdüğü analiz edilmiştir.",
        "Tek yön sirkülasyon, net şerit işaretlemesi ve yaya öncelikli kaldırım sürekliliği ile ortalama seyir hızı iyileştirilmiştir.",
        "Orta ölçekli ilçe merkezleri için ölçeklenebilir bir kentsel cadde rehabilitasyon şablonu sunulmuştur."
      ],
      findingsEn: [
        "Analyzes how uncontrolled double-parking degrades effective street capacity by up to 40%.",
        "Improves average corridor travel speeds through one-way circulation, crisp lane markings, and continuous pedestrian sidewalks.",
        "Presents a scalable urban street rehabilitation template for mid-sized district centers."
      ],
      citation: "Ayvaz, A. S. (2022). Geometric Arrangement Plan on 3 Streets in Bafra District. JournalNX - A Multidisciplinary Peer Reviewed Journal."
    },
    {
      id: "pub-lubrication-cba-2021",
      num: "06",
      category: "rail",
      categoryLabel: "RAYLI SİSTEMLER",
      categoryLabelEn: "RAILWAY SYSTEMS",
      badge: "MALİYET-FAYDA",
      badgeEn: "COST-BENEFIT",
      year: "2021",
      dateLabel: "2021 · JOURNALNX",
      dateLabelEn: "2021 · JOURNALNX",
      sectionTag: "TRİBOLOJİ - N°06",
      sectionTagEn: "TRIBOLOGY - N°06",
      title: "Situational Assessment of Cost-Benefit Analysis of Lubrication in Curves",
      authors: "Mohammad Alalou, Ali Samet Ayvaz",
      venue: "JournalNX - A Multidisciplinary Peer Reviewed Journal (2021)",
      tldr: "Demiryolu kurplarında (kavislerde) ray ve tekerlek flanşı aşınmasını azaltan ray yağlama sistemlerinin yatırım, sarfiyat, ray ömrü uzaması ve enerji tasarrufu açısından maliyet-fayda değerlendirmesi.",
      tldrEn: "Cost-benefit assessment of railway curve lubrication systems evaluating capital outlay, consumables, rail life extension, and traction energy savings.",
      methodology: "Dar yarıçaplı demiryolu kurplarında yağlamasız ve yağlamalı işletme senaryoları ray değişim periyotları, enerji çekiş tüketimi, bakım işçiliği ve ekipman amortismanı kalemleri üzerinden ekonomik açıdan karşılaştırılmıştır.",
      methodologyEn: "Compares dry versus lubricated tight-radius curve operation scenarios across rail replacement cycles, traction energy consumption, maintenance labor, and equipment amortization.",
      findings: [
        "Kurp yağlama sistemlerinin ilk yatırım maliyetinin, ray mantarı ve tekerlek ömründeki uzama sayesinde kısa sürede amorti edildiği hesaplanmıştır.",
        "Sürtünme kaynaklı çığlık gürültüsünün (squeal noise) düşmesiyle kentsel yaşam konforuna ek dışsal fayda sağlandığı vurgulanmıştır.",
        "Raylı sistem işletmeleri için yağlama yatırım kararlarında kullanılabilecek ekonomik değerlendirme çerçevesi oluşturulmuştur."
      ],
      findingsEn: [
        "Calculates rapid payback of curve lubrication capital investment via extended railhead and wheel flange service life.",
        "Highlights significant urban acoustic benefits from suppressing friction-induced curve squeal noise.",
        "Establishes an economic decision framework for transit operators planning lubrication investments."
      ],
      citation: "Alalou, M., & Ayvaz, A. S. (2021). Situational Assessment of Cost-Benefit Analysis of Lubrication in Curves. JournalNX - A Multidisciplinary Peer Reviewed Journal."
    },
    {
      id: "pub-lubrication-models-2021",
      num: "07",
      category: "rail",
      categoryLabel: "RAYLI SİSTEMLER",
      categoryLabelEn: "RAILWAY SYSTEMS",
      badge: "IJIERT",
      year: "2021",
      dateLabel: "2021 · RAY YAĞLAMA",
      dateLabelEn: "2021 · RAIL LUBRICATION",
      sectionTag: "RAYLI SİSTEM - N°07",
      sectionTagEn: "RAILWAY SYSTEMS - N°07",
      title: "Lubrication Models in Railway Curves",
      authors: "Mohammad Alalou, Ali Samet Ayvaz",
      venue: "International Journal of Innovations in Engineering Research and Technology (IJIERT), 2021",
      tldr: "Demiryolu hatlarındaki dar ve orta yarıçaplı kurplarda sürtünme katsayısını, yanal kuvvetleri ve ray aşınmasını düşüren ray yağlama yöntemleri ve uygulama modellerinin karşılaştırmalı mühendislik analizi.",
      tldrEn: "Comparative engineering analysis of railway curve lubrication methods and deployment models reducing friction coefficients, lateral forces, and rail wear.",
      methodology: "Hat kenarı (wayside) sabit yağlayıcılar, araç üstü (on-board) flanş yağlama sistemleri ve elle uygulama metotları işletme hızı, kurp yarıçapı, çevresel etki ve dozaj hassasiyeti kriterlerine göre sınıflandırılmıştır.",
      methodologyEn: "Classifies wayside stationary applicators, on-board flange lubrication units, and manual methods by operating speed, curve radius, environmental impact, and dosing precision.",
      findings: [
        "Araç üstü flanş yağlama ile hat kenarı sabit istasyonların hibrit kullanımının farklı kurp geometrilerinde optimum koruma sağladığı gösterilmiştir.",
        "Aşırı yağlamanın frenleme ve tutunma (adezyon) mesafesi üzerindeki risklerini önleyen sensör tetiklemeli dozaj kontrolü önerilmiştir.",
        "Çalışma, uluslararası literatürde atıf alarak ray bakım mühendisliği alanına katkı sunmuştur."
      ],
      findingsEn: [
        "Demonstrates that hybrid deployment of on-board and wayside lubrication provides optimal protection across varied curve radii.",
        "Proposes sensor-triggered dosing control to prevent over-lubrication risks on braking and traction adhesion.",
        "Cited in international literature, contributing directly to railway track maintenance engineering."
      ],
      citation: "Alalou, M., & Ayvaz, A. S. (2021). Lubrication Models in Railway Curves. International Journal of Innovations in Engineering Research and Technology (IJIERT)."
    },
    {
      id: "pub-thesis-2018",
      num: "08",
      category: "thesis",
      categoryLabel: "YÜKSEK LİSANS TEZİ",
      categoryLabelEn: "M.SC. THESIS",
      badge: "OMÜ M.Sc. TEZİ",
      badgeEn: "OMU M.Sc. THESIS",
      year: "2018",
      dateLabel: "2018 · ONDOKUZ MAYIS ÜNİVERSİTESİ",
      dateLabelEn: "2018 · ONDOKUZ MAYIS UNIVERSITY",
      sectionTag: "YSA TEZİ - N°08",
      sectionTagEn: "ANN THESIS - N°08",
      title: "Sinyalize Olmayan Kavşaklardaki Trafik Gecikmelerinin Yapay Sinir Ağları ile Modellenmesi",
      authors: "Ali Samet Ayvaz",
      venue: "Ondokuz Mayıs Üniversitesi, Fen Bilimleri Enstitüsü, İnşaat Mühendisliği ABD (2018)",
      tldr: "Sinyalize olmayan kent içi kavşaklarda meydana gelen araç gecikmelerinin gerçek saha video/hız ölçümleri ve Yapay Sinir Ağları (YSA) mimarileri kullanılarak yüksek doğrulukla modellenmesini ortaya koyan Yüksek Lisans tezi.",
      tldrEn: "M.Sc. thesis modeling vehicle delays at unsignalized urban intersections with high accuracy using field traffic measurements and Artificial Neural Network (ANN) architectures.",
      methodology: "Saha gözlemlerinden elde edilen ana yol ve tali yol trafik hacimleri, boşluk kabul (gap acceptance) süreleri ve kavşak geometrik parametreleri girdi katmanına aktarılmış; çok katmanlı algılayıcı (MLP) YSA modelleri eğitilerek geleneksel ampirik formüllerle kıyaslanmıştır.",
      methodologyEn: "Feeds field-observed major/minor street volumes, gap acceptance intervals, and geometric parameters into Multi-Layer Perceptron (MLP) ANN models and benchmarks accuracy against classical empirical delay formulas.",
      findings: [
        "Yapay Sinir Ağları (ANN) tabanlı tahmin modelinin doğrusal olmayan kavşak etkileşimlerini klasik istatistiksel yöntemlere göre çok daha yüksek R² başarımıyla yakaladığı kanıtlanmıştır.",
        "Geliştirilen model, kavşak sinyalizasyon dönüşümü öncesinde kritik gecikme eşiklerinin öngörülmesine imkân tanımaktadır.",
        "Saha ulaşım mühendisliği ile modern yapay zekâ/veri modelleme yaklaşımlarını birleştiren temel akademik eserdir."
      ],
      findingsEn: [
        "Proves that ANN-based prediction captures nonlinear intersection interactions with significantly higher R² accuracy than classical empirical methods.",
        "Enables forecasting critical delay thresholds prior to signalization conversion.",
        "Foundational academic work bridging field transportation engineering with data-driven AI modeling."
      ],
      citation: "Ayvaz, A. S. (2018). Sinyalize Olmayan Kavşaklardaki Trafik Gecikmelerinin Yapay Sinir Ağları ile Modellenmesi (Yüksek Lisans Tezi). Ondokuz Mayıs Üniversitesi Fen Bilimleri Enstitüsü, Samsun."
    }
  ];

  const I18N = {
    tr: {
      "doc.title": "Öğr. Gör. Ali Samet Ayvaz — Samsun Üniversitesi | Akademik & Mühendislik Portfolyosu",
      "a11y.skip": "İçeriğe geç",
      "preloader.tag": "SAMSUN ÜNİVERSİTESİ · AKADEMİK PORTFOLYO",
      "preloader.sub": "Öğretim Görevlisi · İnşaat &amp; Ulaştırma Mühendisi · Teknik Bilimler MYO &amp; TTO",
      "preloader.status": "YÜKLENİYOR",
      "preloader.ready": "HAZIR",
      "preloader.skip": "Atla →",
      "preloader.inst": "SAMSUN ÜNİVERSİTESİ · TBMYO",
      "nav.brandSub": "SAMSUN ÜNİVERSİTESİ",
      "nav.toggleAria": "Menüyü aç/kapat",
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
      "hero.metaRoleLabel": "Görev:",
      "hero.metaRoleVal": "TBMYO Müdür Yrd. · Bölüm Başkanı",
      "hero.metaLocLabel": "Konum:",
      "hero.metaLocVal": "Samsun, Türkiye",
      "hero.metaInstLabel": "Kurum:",
      "hero.metaInstVal": "Samsun Üniversitesi · TTO",
      "hero.monographTag": "AKADEMİK PROFİL · İNŞAAT &amp; ULAŞTIRMA MÜHENDİSLİĞİ",
      "hero.bioShort": 'Hafif raylı sistem mühendisliği, büyükşehir ulaşım ana planları ve yapay sinir ağları araştırmaları. <a href="#consultancy" class="hero-biyografi-link">Samsun Üniversitesi TTO</a> bünyesinde kurumsal Ar-Ge danışmanlığı.',
      "hero.exploreCta": "Çalışmaları Keşfet",
      "hero.srTitle": "Öğr. Gör. Ali Samet Ayvaz — Samsun Üniversitesi",
      "hero.portraitAlt": "Öğr. Gör. Ali Samet Ayvaz — Samsun Üniversitesi",
      "hero.socialAria": "Sosyal Medya ve Akademik Hesaplar",
      "hero.socialLabel": "Ağlar:",
      "ticker.rail": "RAYLI SİSTEMLER MÜHENDİSLİĞİ",
      "ticker.ann": "YAPAY SİNİR AĞLARI TRAFİK MODELLEMESİ",
      "ticker.masterplan": "SAMSUN ULAŞIM ANA PLANI",
      "ticker.tubitak": "TÜBİTAK 1831 YEŞİL İNOVASYON MENTÖRLÜĞÜ",
      "metric.m1": "YIL AKADEMİK VE SEKTÖREL DENEYİM",
      "metric.m2": "BİLİMSEL YAYIN, BİLDİRİ VE TEZ",
      "metric.m3": "KENTSEL ULAŞIM ANA PLANI",
      "metric.m4": "ULUSLARARASI AR-GE VE MENTÖRLÜK",
      "consult.tag": "ÜNİVERSİTE-SANAYİ İŞ BİRLİĞİ",
      "consult.title": 'Akademik Danışmanlık ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Sanayi Ortaklıkları</span>',
      "consult.sub": "Samsun Üniversitesi Teknoloji Transfer Ofisi (TTO) ve akademik danışmanlık çerçevesinde sanayi kuruluşlarına sunulan bilimsel Ar-Ge, proje yönetimi ve kurumsal büyüme hizmetleri.",
      "consult.badge1": '<i class="bi bi-patch-check-fill me-1"></i>DANIŞMANLIK ALANLARI VE REFERANSLAR',
      "consult.badge2": '<i class="bi bi-graph-up-arrow me-1"></i>SAMSUN ÜNİVERSİTESİ TTO &amp; SANAYİ',
      "consult.bannerTitle": "Şirketlerde Proje İlerleyişi, Kapasite Büyümesi &amp; Operasyonel Mükemmellik İçin Akademik Danışmanlık",
      "consult.bannerText": "Samsun Üniversitesi bünyesinde danışmanlık alan ve talep eden şirketlere; devam eden projelerin kilometre taşı takibi, darboğazların giderilmesi, fabrika kapasite büyümesi, maliyet düşürme ve kurumsal süreçlerin bilimsel yöntemlerle yapılandırılması konularında uçtan uca stratejik ve mühendislik danışmanlığı sağlanmaktadır.",
      "consult.chip1Title": "Proje İlerleyiş Takibi",
      "consult.chip1Desc": "Faz planlama, kilometre taşı kontrolü ve zamanında teslimat",
      "consult.chip2Title": "Şirket Büyümesi",
      "consult.chip2Desc": "Kapasite artışı, maliyet avantajı ve yeni pazar ölçeklenmesi",
      "consult.chip3Title": "Resmi Üniversite &amp; NDA",
      "consult.chip3Desc": "Samsun Üniv. TTO güvencesi ve ticari gizlilik sözleşmesi",
      "consult.ctaDomains": "Danışmanlık Alanları &amp; Referanslar",
      "consult.ctaBrief": "Kurumsal Talep Oluştur",
      "consult.fullDossier": "Detaylı Danışmanlık Dosyası",
      "consult.stripTag": "TTO &amp; KURUMSAL BAŞVURU TERMİNALİ",
      "consult.stripTitle": "4 Adımlı Akademik Danışmanlık Protokolü &amp; Talep Formu",
      "consult.stripDesc": "Keşif ve NDA süreci, saha teşhisi, referans proje dosyaları ve etkileşimli kurumsal talep formu ilgili sayfalarda yapılandırılmıştır.",
      "consult.artLeft": "ÜNİVERSİTE-SANAYİ İŞ BİRLİĞİ",
      "consult.kpi1Label": "ODAK",
      "consult.kpi1Val": "Büyüme &amp; Süreç",
      "consult.kpi2Label": "UZMANLIK",
      "consult.kpi2Val": "4 Ana Alan",
      "consult.kpi3Label": "PORTFÖY",
      "consult.kpi3Val": "Şirket &amp; Kurum",
      "consult.pillarsTag": "DANIŞMANLIK ALANLARI",
      "consult.pillarsTitle": "Hangi Konularda Danışmanlık Veriliyor? (Proje İlerleyişi &amp; Şirket Büyümesi)",
      "consult.tab1": "Proje İlerleyişi &amp; Süreç Yönetimi",
      "consult.tab2": "Şirket Büyümesi &amp; Ölçeklenme",
      "consult.tab3": "Üretim Verimliliği &amp; Kalite",
      "consult.tab4": "Ar-Ge, Teknoloji &amp; Kurumsallaşma",
      "consult.deliverablesLabel": "ŞİRKETLERE SAĞLANAN SOMUT DANIŞMANLIK ÇIKTILARI:",
      "consult.targetsLabel": "HANGİ ŞİRKETLER TERCİH EDİYOR?",
      "consult.specTitle": "ÇALIŞMA MODELİ VE KAZANIMLAR",
      "consult.specMech": "DANIŞMANLIK MODELİ",
      "consult.specDur": "SÜREÇ RİTMİ",
      "consult.specProb": "ODAK PROBLEM",
      "consult.specImpact": "ÖLÇÜLEBİLİR SONUÇ",
      "consult.requestBtn": "Bu Alanda Danışmanlık İste",
      "consult.registryTag": "DOĞRULANMIŞ KURUMSAL İŞ BİRLİKLERİ",
      "consult.registryTitle": "Referanslar: Kurumsal İş Birlikleri, Sanayi Projeleri ve Ar-Ge Ortaklıkları",
      "consult.filterAll": 'Tümü <span class="yazi-mono ms-1">[6]</span>',
      "consult.filterInd": 'Sanayi &amp; TTO <span class="yazi-mono ms-1">[2]</span>',
      "consult.filterRes": 'Ulusal &amp; AB Ar-Ge <span class="yazi-mono ms-1">[2]</span>',
      "consult.filterRail": 'Raylı &amp; Kentsel Ulaşım <span class="yazi-mono ms-1">[2]</span>',
      "consult.ref1Status": "DOĞRULANMIŞ SANAYİ",
      "consult.ref1Sub": "ASANSÖR &amp; MAKİNE SANAYİ · SAMSUN",
      "consult.ref1Desc": "Samsun Üniversitesi iş birliğiyle yürütülen <strong>“Karbonsuz Gelecek İçin İlk Adım”</strong> TÜBİTAK 1831 projesi kapsamında üretim süreçlerinin modernizasyonu, proje ilerleyiş planlaması ve sürdürülebilir şirket büyümesi danışmanlığı.",
      "consult.ref1Tag1": "Süreç Modernizasyonu",
      "consult.ref1Tag2": "Yeşil Dönüşüm",
      "consult.ref2Status": "ÜNİVERSİTE-SANAYİ",
      "consult.ref2Title": "Samsun Üniversitesi TTO",
      "consult.ref2Sub": "2023–2026 MERKEZ MÜDÜR YRD. &amp; KOORDİNASYON",
      "consult.ref2Desc": "Teknoloji Transfer Ofisi Uygulama ve Araştırma Merkezi yönetiminde bölge sanayicileri ile akademik kadrolar arasında sözleşmeli Ar-Ge, fikri mülkiyet ve proje yürütücülüğü koordinasyonu.",
      "consult.ref2Tag1": "Teknoloji Transferi",
      "consult.ref2Tag2": "Kurumsal Ar-Ge",
      "consult.ref3Status": "DOĞRULANMIŞ MENTÖRLÜK",
      "consult.ref3Sub": "YEŞİL İNOVASYON TEKNOLOJİ MENTÖRLÜĞÜ",
      "consult.ref3Desc": "<strong>“İklim Dostu Sanayi”</strong> ve yeşil inovasyon programları çerçevesinde KOBİ'lere karbon ayak izi azaltımı, enerji verimliliği ve teknik proje dosyası hazırlama mentörlüğü.",
      "consult.ref3Tag1": "Karbonsuzlaşma",
      "consult.ref3Tag2": "TÜBİTAK Mentörü",
      "consult.ref4Status": "AVRUPA ARAŞTIRMA AĞI",
      "consult.ref4Sub": "ÇALIŞMA GRUBU ÜYESİ · 2024–2026",
      "consult.ref4Desc": "Avrupa Birliği COST çerçevesinde yaşam boyu toplumsal hareketlilik, kapsayıcı ulaşım erişilebilirliği ve uluslararası çok merkezli bilimsel politika geliştirme çalışmaları.",
      "consult.ref4Tag2": "Erişilebilir Mobilite",
      "consult.ref5Status": "DOĞRULANMIŞ KURUM",
      "consult.ref5Sub": "RAYLI İŞLETME &amp; BAKIM MÜHENDİSLİĞİ",
      "consult.ref5Desc": "2014–2019 Hat ve Tesisler Bakım Şefliği deneyimi temelinde tramvay hattı üstyapı bakım süreçleri, kurp yağlama maliyet-fayda analizleri ve kesintisiz işletme mühendisliği çalışmaları.",
      "consult.ref5Tag1": "Maliyet-Fayda Analizi",
      "consult.ref5Tag2": "Bakım Sürekliliği",
      "consult.ref6Status": "DOĞRULANMIŞ KURUM",
      "consult.ref6Title": "Samsun Büyükşehir Belediyesi",
      "consult.ref6Sub": "ULAŞIM DAİRESİ &amp; KENTSEL ALTYAPI",
      "consult.ref6Desc": "Samsun Ulaşım Ana Planı, toplu taşıma hat optimizasyonu, Bafra ve İsmet İnönü Bulvarı kavşak düzenlemeleri ile kent ölçekli mühendislik projelerinin planlama-proje yönetimi.",
      "consult.ref6Tag1": "Ana Plan Yönetimi",
      "consult.ref6Tag2": "Kapasite Artışı",
      "consult.ndaNote": '<i class="bi bi-shield-lock-fill altin-yazi me-2"></i><strong>GİZLİLİK VE REFERANS NOTU:</strong> Yukarıda yalnızca kamuya açık olarak doğrulanabilen kurumsal ve sanayi iş birlikleri paylaşılmıştır. Ticari gizlilik sözleşmesi (NDA) kapsamında yürütülen özel sektör üretim, kapasite ve mühendislik danışmanlığı dosyaları TTO ön görüşmelerinde gizlilik esaslarına uygun biçimde sunulmaktadır.',
      "consult.processTag": "DANIŞMANLIK SÜRECİ",
      "consult.processTitle": "Şirketler İçin 4 Adımda Akademik Danışmanlık Süreci",
      "consult.step1Title": "İhtiyaç Analizi &amp; TTO Başvurusu",
      "consult.step1Desc": "Şirketin büyüme hedefi veya proje darboğazı Samsun Üniversitesi TTO / doğrudan akademik başvuru kanalıyla kayıt altına alınır.",
      "consult.step2Title": "Saha Teşhisi &amp; Yol Haritası",
      "consult.step2Desc": "İşletme içi mevcut durum analiz edilerek proje takvimi, KPI hedefleri, sözleşme/NDA kapsamı ve kilometre taşları netleştirilir.",
      "consult.step3Title": "Uygulama, İlerleme Takibi &amp; Ölçeklenme",
      "consult.step3Desc": "Üretim, kalite, maliyet veya Ar-Ge çözümleri firma ekibiyle birlikte sahada uygulanır ve haftalık ilerleme toplantılarıyla denetlenir.",
      "consult.step4Title": "Sonuç Raporlaması &amp; Sürdürülebilir Büyüme",
      "consult.step4Desc": "Elde edilen verimlilik, kapasite artışı ve finansal kazanımlar kurumsal yönetim raporu olarak teslim edilir.",
      "consult.portalLabel": "KURUMSAL PORTAL: SAMSUN ÜNİVERSİTESİ TTO",
      "consult.formTag": "KURUMSAL BAŞVURU",
      "consult.formStatus": '<span class="nabiz-nokta"></span>YENİ ŞİRKET TALEPLERİNE AÇIK',
      "consult.formTitle": "Kurumsal Danışmanlık Dosyası Oluştur",
      "consult.formDesc": "Şirketinizde proje ilerleyişini hızlandırmak veya kurumsal büyüme danışmanlığı başlatmak üzere özet talebinizi hazırlayın.",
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
      "about.tag": "AKADEMİK PROFİL",
      "about.title": 'Saha, Planlama ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Akademinin</span> Kesişimi',
      "about.sub": "Raylı sistem saha işletmeciliğinden büyükşehir ulaşım planlamasına ve yapay sinir ağları tabanlı akademik araştırmalara uzanan disiplinlerarası mühendislik yaklaşımı.",
      "about.c1Meta1": "ÖZGEÇMİŞ",
      "about.c1Meta2": "DOĞUM: 1987, SAMSUN",
      "about.c1title": "Raylı Sistem Saha Şefliğinden Akademik Liderliğe",
      "about.c1p1": "1987 yılında Samsun’da doğan <strong>Ali Samet Ayvaz</strong>, Karadeniz Teknik Üniversitesi İnşaat Mühendisliği lisans eğitiminin ardından 2014–2019 yılları arasında <strong>SAMULAŞ A.Ş.</strong> Hafif Raylı Sistem İşletmesi’nde <em>Hat ve Tesisler Bakım Şefi</em> olarak şehrin raylı ulaşım omurgasını yönetti.",
      "about.c1p2": "2019–2021 yıllarında <strong>Samsun Büyükşehir Belediyesi Ulaşım Dairesi Başkanlığı</strong>’nda <em>Ulaşım Planlama ve Projelendirme Mühendisi</em> olarak kent ölçekli ana planlara imza attı. 2021 yılından bu yana <strong>Samsun Üniversitesi Teknik Bilimler MYO</strong> bünyesinde öğretim görevliliği ve üst düzey idari görevler yürütmektedir.",
      "about.chip1": '<i class="bi bi-train-front me-1"></i> Raylı Sistem Bakımı',
      "about.chip2": '<i class="bi bi-sign-turn-right me-1"></i> Geometrik Yol Tasarımı',
      "about.chip3": '<i class="bi bi-cpu me-1"></i> Yapay Sinir Ağları (YSA)',
      "about.chip4": '<i class="bi bi-tree me-1"></i> Yeşil İnovasyon &amp; TTO',
      "about.c2Meta1": "TEKNİK ANALİZ",
      "about.c2Meta2": "ULAŞIM VE RAYLI SİSTEMLER",
      "about.c2title": "Kurp Yağlama ve Kavşak Geometrisi",
      "about.c2desc": "Raylı sistem kurp yağlama uygulamalarında sürtünme azaltma modelleri ile sinyalize olmayan hemzemin kavşak gecikme analizinin teknik özeti.",
      "about.schBtn1": "Kurp Yağlama",
      "about.schBtn2": "YSA Kavşak Modeli",
      "about.c2Footer": "MÜHENDİSLİK YAYINLARI",
      "about.c2Link": "Yayınlara Git",
      "about.eduTag": "EĞİTİM BİLGİLERİ",
      "about.eduTitle": "Dereceler ve Uzmanlık",
      "about.edu1Time": "2018 – 2019 · DOKTORA ÇALIŞMALARI",
      "about.edu1Inst": "Ondokuz Mayıs Üniversitesi",
      "about.edu1Desc": "İnşaat Mühendisliği / Ulaştırma",
      "about.edu2Time": "2018 · YÜKSEK LİSANS (M.Sc.)",
      "about.edu2Inst": "Ondokuz Mayıs Üniversitesi",
      "about.edu2Desc": "Tez: Sinyalize olmayan kavşaklardaki trafik gecikmelerinin yapay sinir ağları ile modellenmesi",
      "about.edu3Time": "2006 – 2014 · LİSANS (B.Sc.)",
      "about.edu3Inst": "Karadeniz Teknik Üniversitesi (KTÜ)",
      "about.edu3Desc": "Mühendislik Fakültesi, İnşaat Mühendisliği",
      "about.adminTag": "İDARİ GÖREVLER",
      "about.adminTitle": "Samsun Üniversitesi Görevleri",
      "about.adm1Role": "BÖLÜM BAŞKANI",
      "about.adm1Time": "2026 – GÜNCEL",
      "about.adm1Unit": "TBMYO Makine ve Metal Teknolojileri Bölümü",
      "about.adm2Role": "MYO MÜDÜR YARDIMCISI",
      "about.adm2Time": "2021 – GÜNCEL",
      "about.adm2Unit": "Teknik Bilimler Meslek Yüksekokulu",
      "about.adm3Role": "MERKEZ MÜDÜR YRD.",
      "about.adm3Unit": "Teknoloji Transfer Ofisi (TTO) Uyg. ve Arş. Merkezi",
      "about.adm4Role": "KALİTE &amp; YAPI İŞLERİ",
      "about.adm4Unit": "Rektörlük Kalite Komisyonu Üyesi &amp; İnşaat Mühendisi",
      "about.moreHint": "KAPSAMLI AKADEMİK BİYOGRAFİ &amp; CV",
      "about.readMore": "Devamını Gör",
      "about.intlTag": "ULUSLARARASI ÇALIŞMALAR",
      "about.intlTitle": "Uluslararası Ağlar &amp; Mentörlük",
      "about.intl1Title": "BOPALiM Çalışma Grubu Üyesi",
      "about.intl2Title": "Yeşil İnovasyon Teknoloji Mentörlüğü",
      "about.intl2Desc": "ÜSİMP / sanayi karbon azaltımı mentörlüğü ve Çekya (Brno) METAL 2026 uluslararası kongre bildirisi.",
      "timeline.tag": "KARİYER GEÇMİŞİ",
      "timeline.title": 'Akademik ve Mesleki <span class="yazi-ronesans fst-italic fw-normal altin-yazi d-block d-md-inline">Deneyim (2006 – 2026)</span>',
      "timeline.sub": "Lisans eğitiminden saha mühendisliğine, yerel yönetim ulaşım planlamasından üniversite yöneticiliğine uzanan kariyer kronolojisi.",
      "timeline.c1Period": "2006 – 2014 · KTÜ, TRABZON",
      "timeline.c1Main": "İNŞAAT MÜHENDİSLİĞİ",
      "timeline.c1Italic": "Karadeniz Teknik Üniversitesi (Lisans)",
      "timeline.c1Desc": "Yapı statiği, zemin mekaniği, hidrolik ve geometrik ulaştırma sistemleri alanlarında analitik mühendislik formasyonu ve lisans eğitimi.",
      "timeline.c1Tag2": "Geometrik Yol Tasarımı",
      "timeline.c1Tag3": "Yapı Statiği &amp; Mekanik",
      "timeline.c2Period": "2014 – 2019 · SAMULAŞ A.Ş., SAMSUN",
      "timeline.c2Main": "HAFİF RAYLI SİSTEM",
      "timeline.c2Italic": "Hat ve Tesisler Bakım Şefi",
      "timeline.c2Desc": "Samsun tramvay hattı boyunca üstyapı geometrisi, ray-tekerlek sürtünmesi, dar yarıçaplı kurp yağlama sistemleri, makas tanzimi ve 7/24 kesintisiz saha bakım operasyonlarının mühendislik yönetimi.",
      "timeline.c2Tag1": "1435mm Standart Hat",
      "timeline.c2Tag2": "Kurp Yağlama &amp; Triboloji",
      "timeline.c2Tag3": "Üstyapı Bakım Yönetimi",
      "timeline.c3Period": "2018 – 2019 · ONDOKUZ MAYIS ÜNİVERSİTESİ",
      "timeline.c3Main": "YAPAY SİNİR AĞLARI",
      "timeline.c3Italic": "Yüksek Lisans Tezi &amp; Doktora Süreci",
      "timeline.c3Desc": "<em>“Sinyalize olmayan kavşaklardaki trafik gecikmelerinin yapay sinir ağları ile modellenmesi”</em> tezi ile gerçek saha gözlemlerinden veri güdümlü (AI/ANN) trafik gecikme tahmin modeli geliştirilmesi ve doktora çalışmaları.",
      "timeline.c3Tag1": "Yapay Sinir Ağları (YSA)",
      "timeline.c3Tag2": "Kavşak Gecikme Tahmini",
      "timeline.c4Period": "2019 – 2021 · SAMSUN BÜYÜKŞEHİR BELEDİYESİ",
      "timeline.c4Main": "ULAŞIM ANA PLANI",
      "timeline.c4Italic": "Ulaşım Planlama ve Projelendirme Mühendisi",
      "timeline.c4Desc": "Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı, Otopark Ana Planı ve Akıllı Şehir Trafik Güvenliği projelerinde kent ölçekli koridor geometrisi ve kapasite mühendisliği.",
      "timeline.c4Tag1": "Samsun Masterplan",
      "timeline.c4Tag2": "Hat Optimizasyonu",
      "timeline.c4Tag3": "Bisiklet &amp; Akıllı Kavşak",
      "timeline.c5Period": "2021 – GÜNÜMÜZ · SAMSUN ÜNİVERSİTESİ",
      "timeline.c5Main": "AKADEMİK LİDERLİK",
      "timeline.c5Italic": "Öğretim Görevlisi &amp; TBMYO Müdür Yardımcısı",
      "timeline.c5Desc": "Teknik Bilimler MYO Müdür Yardımcılığı ve Motorlu Araçlar &amp; Ulaştırma Teknolojileri Bölümü öğretim görevliliği ile Ulaşım Planlama, Üretim Planlama ve Girişimcilik derslerinde sektörle entegre müfredat liderliği.",
      "timeline.c5Tag1": "MYO Müdür Yardımcısı",
      "timeline.c5Tag2": "Raylı Sistemler Programı",
      "timeline.c5Tag3": "Öğrenci Ar-Ge Mentörü",
      "timeline.c6Period": "2023 – 2026+ · BÖLÜM BAŞKANI · TTO · COST",
      "timeline.c6Main": "YEŞİL DÖNÜŞÜM &amp; AR-GE",
      "timeline.c6Italic": "Bölüm Başkanı, TTO &amp; EU COST CA23101",
      "timeline.c6Desc": "2026 itibarıyla Makine ve Metal Teknolojileri Bölüm Başkanı; TTO Müdür Yardımcılığı (2023–2026), TÜBİTAK 1831 sanayide karbonsuzlaşma mentörlüğü, Rektörlük Kalite Komisyonu ve EU COST CA23101 BOPALiM üyeliği.",
      "timeline.c6Tag1": "Bölüm Başkanı (2026+)",
      "timeline.c6Tag2": "TÜBİTAK 1831 Mentörü",
      "timeline.fullPage": "Tam Kariyer Kronolojisini İncele",
      "projects.tag": "AR-GE, PROJE VE GİRİŞİMLER",
      "projects.title": 'Girişimler ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Projeler</span>',
      "projects.sub": "Kent ölçekli ulaşım ana planları, hafif raylı sistem mühendisliği, TÜBİTAK 1831 yeşil dönüşüm ve Avrupa COST Ar-Ge girişimleri.",
      "projects.fullPage": "Tüm Projeleri İncele",
      "projects.detailBtn": "Proje Özeti",
      "projects.modalHighlights": "ÖNE ÇIKAN ÇIKTILAR VE KAPSAM",
      "projects.modalImpactLabel": "SAHA ETKİSİ VE KAZANIM",
      "projects.modalConsultBtn": "İş Birliği ve Danışmanlık",
      "pub.tag": "BİLİMSEL YAYINLAR",
      "pub.title": 'Yayınlar, Bildiriler ve <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Yüksek Lisans Tezi</span>',
      "pub.sub": "Yayın kapağını seçerek özet, metodoloji ve APA atıf bilgilerini inceleyebilirsiniz.",
      "pub.fullArchive": "Tam Yayın Arşivini Görüntüle",
      "pub.scholarTag": "GOOGLE AKADEMİK GÖSTERGELERİ",
      "pub.citations": "Atıf",
      "pub.profileBtn": "Profil",
      "pub.fAll": 'Tümü <span class="yazi-mono ms-1">[8]</span>',
      "pub.fRail": 'Raylı Sistemler <span class="yazi-mono ms-1">[3]</span>',
      "pub.fGeo": 'Trafik &amp; Geometri <span class="yazi-mono ms-1">[3]</span>',
      "pub.fMat": 'Malzeme <span class="yazi-mono ms-1">[1]</span>',
      "pub.fThesis": 'YSA Tezi <span class="yazi-mono ms-1">[1]</span>',
      "pub.viewBook": "3B Kitap",
      "pub.viewList": "Akademik Liste",
      "pub.openBook": "İncele ve Oku",
      "pub.toc": "İÇİNDEKİLER",
      "pub.tocMethod": "METODOLOJİ VE KAPSAM",
      "pub.tocFindings": "TEMEL BULGULAR VE KATKI",
      "pub.tocCredits": "ATIF VE KAYNAKÇA",
      "pub.listLabel": "YAYIN LİSTESİ (N°01 – N°08)",
      "pub.secAbstract": "ÖZET",
      "pub.secMethod": "Metodoloji ve Araştırma Kapsamı",
      "pub.secFindings": "Temel Bulgular ve Değerlendirme",
      "pub.secCredits": "KAYNAKÇA VE BAĞLANTILAR",
      "pub.keyAuthors": "YAZARLAR",
      "pub.keyVenue": "YAYIN YERİ",
      "pub.keyApa": "APA ATIF",
      "pub.copyApa": "APA Atıfını Kopyala ↗",
      "pub.keyScholar": "GOOGLE SCHOLAR PROFİLİ",
      "pub.keyAvesis": "SAMSUN ÜNİVERSİTESİ AVESİS ARŞİVİ",
      "pub.regards": "Saygılarımla,",
      "pub.sigFooter": "Öğr. Gör. Ali Samet Ayvaz · Samsun Üniversitesi",
      "teach.tag": "EĞİTİM VE ÖĞRETİM",
      "teach.title": "Yürütülen Dersler ve Akademik Mentörlük",
      "teach.sub": "Samsun Üniversitesi Teknik Bilimler Meslek Yüksekokulu ön lisans programları kapsamında verilen dersler.",
      "teach.badge": "ÖN LİSANS DERSİ",
      "teach.metaSchool": "TBMYO · Ön Lisans",
      "teach.metaMode": "Teori + Uygulama",
      "teach.c1Title": "Ulaşım Planlama",
      "teach.c1Desc": "Kentsel ulaşım talebi tahmini, toplu taşıma ağ optimizasyonu, kavşak geometrisi ve sürdürülebilir hareketlilik sistemlerinin planlama ilkeleri.",
      "teach.c1Focus": "ODAK: Raylı Sistemler &amp; Kent İçi Mobilite",
      "teach.c2Title": "Üretim Planlama ve Kalite Kontrol",
      "teach.c2Desc": "Endüstriyel süreç çizelgeleme, bakım-onarım yönetimi, istatistiksel kalite kontrol standartları ve verimlilik mühendisliği uygulamaları.",
      "teach.c2Focus": "ODAK: Kalite Güvence &amp; Bakım Mühendisliği",
      "teach.c3Title": "Girişimcilik ve Kariyer Planlama",
      "teach.c3Desc": "Teknoloji Transfer Ofisi (TTO) ve TÜBİTAK proje ekosistemi perspektifiyle Ar-Ge fikir geliştirme, iş modeli kurgusu ve teknik kariyer yol haritası.",
      "teach.c3Focus": "ODAK: İnovasyon, TTO &amp; Proje Kültürü",
      "teach.fullPage": "Tüm Dersleri &amp; Müfredatı İncele",
      "contact.tag": "İLETİŞİM",
      "contact.title": "Akademik ve Kurumsal İş Birliği İçin İletişim",
      "contact.desc": "Raylı sistemler mühendisliği, ulaşım planlama araştırmaları, kurumsal danışmanlık ve Ar-Ge projeleri kapsamında doğrudan kurumsal kanallar üzerinden iletişime geçebilirsiniz.",
      "contact.copyBadge": "Kopyala",
      "contact.openPage": "İletişim &amp; Başvuru Sayfası",
      "contact.printBtn": "Yazdır / PDF Profil",
      "contact.cardTag": "KURUMSAL ADRES VE PROFİLLER",
      "contact.uniName": "Samsun Üniversitesi",
      "contact.schoolName": "Teknik Bilimler Meslek Yüksekokulu",
      "contact.deptName": "Motorlu Araçlar ve Ulaştırma Teknolojileri Bölümü",
      "contact.city": "Samsun, Türkiye",
      "contact.avesis": "AVESİS AKADEMİK PROFİLİ",
      "contact.scholar": "GOOGLE AKADEMİK (SCHOLAR)",
      "footer.navHome": "Ana Sayfa",
      "footer.navConsult": "Danışmanlık",
      "footer.navAbout": "Hakkında",
      "footer.navCareer": "Kariyer",
      "footer.navProjects": "Projeler",
      "footer.navPubs": "Yayınlar",
      "footer.navCourses": "Dersler",
      "footer.navContact": "İletişim",
      "contact.copyright": "© 2026 Öğr. Gör. Ali Samet Ayvaz · Samsun Üniversitesi",
      "contact.colophon": "Samsun Üniversitesi Front-End Yazılım Geliştirme · <strong>İleri CSS Final Projesi</strong> (Öğr. Gör. <strong>Ferhat Perçin</strong>)",
      "consult.artAlt": "Leonardo da Vinci mühendislik mirası ile modern sanayi büyümesi ve Ar-Ge danışmanlığı illüstrasyonu",
      "consult.tabsAria": "Danışmanlık Alanları Sekmeleri",
      "consult.partnersAria": "Doğrulanmış Kurumsal İş Birlikleri",
      "consult.partnerTto": "SAMSUN ÜNİVERSİTESİ TTO",
      "consult.partnerSamulas": "SAMULAŞ A.Ş. HAFİF RAYLI SİSTEMLER",
      "consult.partnerSbb": "SAMSUN BÜYÜKŞEHİR BELEDİYESİ",
      "consult.filterAria": "Danışmanlık Referans Filtresi",
      "consult.registryAria": "Danışmanlık Referansları Yatay Liste",
      "consult.ref1Code": "REFERANS 01",
      "consult.ref2Code": "REFERANS 02",
      "consult.ref3Code": "REFERANS 03",
      "consult.ref4Code": "REFERANS 04",
      "consult.ref5Code": "REFERANS 05",
      "consult.ref6Code": "REFERANS 06",
      "consult.ref1Alt": "Özinan Asansör Endüstriyel Modernizasyon İllüstrasyonu",
      "consult.ref2Alt": "Samsun Üniversitesi Teknoloji Transfer Ofisi İllüstrasyonu",
      "consult.ref3Alt": "TÜBİTAK 1831 ve ÜSİMP Yeşil İnovasyon İllüstrasyonu",
      "consult.ref4Alt": "EU COST Action CA23101 Avrupa Hareketlilik Ağı İllüstrasyonu",
      "consult.ref5Alt": "SAMULAŞ Hafif Raylı Sistem Bakım Mühendisliği İllüstrasyonu",
      "consult.ref6Alt": "Samsun Büyükşehir Belediyesi Ulaşım Ana Planı İllüstrasyonu",
      "consult.ref5Title": "SAMULAŞ A.Ş. Hafif Raylı Sistemler",
      "consult.prevAria": "Önceki Referanslar",
      "consult.nextAria": "Sonraki Referanslar",
      "map.viewAria": "Harita görünümü",
      "map.regionAria": "Danışmanlık Verilen Şehirler Haritası",
      "about.portraitAlt": "Öğr. Gör. Ali Samet Ayvaz",
      "about.schAria": "Teknik Şema Seçici",
      "about.schSvgAria": "Teknik mühendislik şeması",
      "timeline.st1Alt": "KTÜ İnşaat Mühendisliği ve Vitruvian CAD şeması",
      "timeline.st2Alt": "SAMULAŞ Raylı Sistem Kurp Yağlama ve Bakım Operasyonları",
      "timeline.st3Alt": "YSA Trafik Gecikme Modellemesi ve Ulaşım Simülasyonu",
      "timeline.st4Alt": "Samsun Büyükşehir Ulaşım Ana Planı Koridor Analizi",
      "timeline.st5Alt": "Öğr. Gör. Ali Samet Ayvaz — Samsun Üniversitesi TBMYO",
      "timeline.st6Alt": "TTO Yeşil Dönüşüm, EU COST CA23101 ve Uluslararası Ar-Ge Ekosistemi",
      "timeline.st1Svg": "KTÜ İNŞAAT MÜHENDİSLİĞİ LİSANS EĞİTİMİ",
      "timeline.st2Svg": "SAMULAŞ · HAFİF RAYLI SİSTEM BAKIM VE KURP YAĞLAMA",
      "timeline.st3Svg": "OMÜ · YAPAY SİNİR AĞLARI TRAFİK MODELLEMESİ",
      "timeline.st4Svg": "SAMSUN ULAŞIM ANA PLANI VE KORİDOR ANALİZİ",
      "timeline.st5Svg": "SAMSUN ÜNİVERSİTESİ · TBMYO YÖNETİM VE ÖĞRETİM",
      "timeline.st6Svg": "YEŞİL DÖNÜŞÜM · EU COST VE TÜBİTAK 1831",
      "timeline.st1Badge": "01 · KTÜ",
      "timeline.st4Badge": "04 · ULAŞIM PLANLAMA",
      "timeline.st5Badge": "05 · SAMSUN ÜNİVERSİTESİ",
      "timeline.st6Badge": "06 · BÖLÜM BAŞKANI VE TTO",
      "projects.prevAria": "Önceki Proje",
      "projects.nextAria": "Sonraki Proje",
      "projects.trackAria": "Girişimler ve Projeler 3B Vitrin",
      "projects.dotsAria": "Proje Seçici Noktalar",
      "projects.dot1Aria": "1. Proje",
      "projects.dot2Aria": "2. Proje",
      "projects.dot3Aria": "3. Proje",
      "projects.dot4Aria": "4. Proje",
      "projects.dot5Aria": "5. Proje",
      "projects.s1Alt": "Samsun Kentsel Ulaşım Ana Planı ve Yapay Zekâ Akış Haritası",
      "projects.s2Alt": "Raylı sistem kurp yağlama ve bakım mühendisliği şeması",
      "projects.s3Alt": "TÜBİTAK 1831 Yeşil İnovasyon ve Sanayi Dönüşümü",
      "projects.s4Alt": "EU COST Action CA23101 ve Yapay Sinir Ağları Trafik Modellemesi",
      "projects.s5Alt": "Samsun Üniversitesi TTO ve Üniversite-Sanayi Girişimcilik Ekosistemi",
      "pub.catAria": "Yayın Kategorileri",
      "pub.viewAria": "Yayın Görünüm Modu",
      "pub.volAria": "Cilt Seçimi",
      "pub.prevAria": "Önceki Yayın",
      "pub.nextAria": "Sonraki Yayın",
      "pub.bookAria": "Yayın kitabını aç",
      "pub.dotsAria": "Yayın Sayfa Noktaları",
      "pub.listAria": "Akademik Yayın Listesi",
      "pub.tocAria": "Bölüm İçindekiler",
      "pub.sigAria": "Ali Samet Ayvaz İmza",
      "pub.closeBookAria": "Kitabı Kapat",
      "pub.closeBookTitle": "Kitabı Kapat (ESC)",
      "ui.closeAria": "Kapat",
      "ui.bttAria": "Yukarı Çık",
      "toast.default": "Panoya kopyalandı!",
      "consult.cardOrg": "TTO VE TBMYO",
      "ui.socialAria": "Sosyal Medya ve Akademik Hesaplar",
      "wa.topicsAria": "Danışmanlık Konuları",
      "wa.avatarAlt": "Öğr. Gör. Ali Samet Ayvaz"
    },
    en: {
      "consult.cardOrg": "TTO & TSVS",
      "ui.socialAria": "Social Media & Academic Profiles",
      "doc.title": "Lecturer Ali Samet Ayvaz — Samsun University | Academic & Engineering Portfolio",
      "a11y.skip": "Skip to content",
      "preloader.tag": "SAMSUN UNIVERSITY · ACADEMIC PORTFOLIO",
      "preloader.sub": "Lecturer · Civil &amp; Transportation Engineer · TSVS &amp; TTO",
      "preloader.status": "LOADING",
      "preloader.ready": "READY",
      "preloader.skip": "Skip →",
      "preloader.inst": "SAMSUN UNIVERSITY · TSVS",
      "nav.brandSub": "SAMSUN UNIVERSITY",
      "nav.toggleAria": "Toggle navigation menu",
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
      "hero.metaRoleLabel": "Currently:",
      "hero.metaRoleVal": "Vice Director TSVS · Dept. Chair",
      "hero.metaLocLabel": "Based in:",
      "hero.metaLocVal": "Samsun, Türkiye",
      "hero.metaInstLabel": "Affiliation:",
      "hero.metaInstVal": "Samsun University · TTO",
      "hero.monographTag": "ACADEMIC PROFILE · CIVIL &amp; TRANSPORTATION ENGINEERING",
      "hero.bioShort": 'Light-rail engineering, urban transportation master plans, and neural network traffic modeling. Corporate R&amp;D advisory via <a href="#consultancy" class="hero-biyografi-link">Samsun University TTO</a>.',
      "hero.exploreCta": "Explore the work",
      "hero.srTitle": "Lecturer Ali Samet Ayvaz — Samsun University",
      "hero.portraitAlt": "Lecturer Ali Samet Ayvaz — Samsun University",
      "hero.socialAria": "Social Media & Academic Profiles",
      "hero.socialLabel": "Networks:",
      "ticker.rail": "RAILWAY SYSTEMS ENGINEERING",
      "ticker.ann": "NEURAL NETWORK TRAFFIC MODELING",
      "ticker.masterplan": "SAMSUN TRANSPORTATION MASTER PLAN",
      "ticker.tubitak": "TÜBİTAK 1831 GREEN INNOVATION MENTORSHIP",
      "metric.m1": "YEARS FIELD & ACADEMIC EXPERIENCE",
      "metric.m2": "PUBLICATIONS, PROCEEDINGS & THESIS",
      "metric.m3": "URBAN MOBILITY MASTER PLANS",
      "metric.m4": "INTERNATIONAL R&D & MENTORSHIP",
      "consult.tag": "UNIVERSITY-INDUSTRY COLLABORATION",
      "consult.title": 'Academic Consultancy &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Industry Partnerships</span>',
      "consult.sub": "Scientific R&D, project management, and corporate growth advisory delivered to industrial partners through Samsun University Technology Transfer Office (TTO).",
      "consult.badge1": '<i class="bi bi-patch-check-fill me-1"></i>CONSULTANCY DOMAINS &amp; REFERENCES',
      "consult.badge2": '<i class="bi bi-graph-up-arrow me-1"></i>SAMSUN UNIVERSITY TTO &amp; INDUSTRY',
      "consult.bannerTitle": "Academic Consultancy for Project Progression, Capacity Growth &amp; Operational Excellence",
      "consult.bannerText": "At Samsun University, partner and incoming companies receive end-to-end engineering and strategic advisory on milestone tracking, bottleneck elimination, capacity expansion, unit-cost reduction, and scientific structuring of corporate workflows.",
      "consult.chip1Title": "Project Progress Tracking",
      "consult.chip1Desc": "Phase planning, milestone control &amp; on-time delivery",
      "consult.chip2Title": "Company Growth",
      "consult.chip2Desc": "Capacity expansion, cost advantage &amp; market scaling",
      "consult.chip3Title": "Official University &amp; NDA",
      "consult.chip3Desc": "Samsun Univ. TTO framework &amp; strict confidentiality",
      "consult.ctaDomains": "Consultancy Areas &amp; References",
      "consult.ctaBrief": "Submit Corporate Brief",
      "consult.fullDossier": "Full Consultancy Dossier",
      "consult.stripTag": "TTO &amp; CORPORATE INQUIRY TERMINAL",
      "consult.stripTitle": "4-Step Academic Consultancy Protocol &amp; Application Form",
      "consult.stripDesc": "NDA onboarding, on-site diagnostics, reference case files, and the interactive corporate inquiry builder are structured across dedicated pages.",
      "consult.artLeft": "UNIVERSITY-INDUSTRY PARTNERSHIP",
      "consult.kpi1Label": "FOCUS",
      "consult.kpi1Val": "Growth &amp; Process",
      "consult.kpi2Label": "EXPERTISE",
      "consult.kpi2Val": "4 Core Areas",
      "consult.kpi3Label": "PORTFOLIO",
      "consult.kpi3Val": "Industry &amp; Public",
      "consult.pillarsTag": "CONSULTANCY DOMAINS",
      "consult.pillarsTitle": "Advisory Scope: Project Progression &amp; Company Growth",
      "consult.tab1": "Project Progress &amp; Process Management",
      "consult.tab2": "Company Growth &amp; Scaling",
      "consult.tab3": "Production Efficiency &amp; Quality",
      "consult.tab4": "R&amp;D, Technology &amp; Institutionalization",
      "consult.deliverablesLabel": "CONCRETE DELIVERABLES FOR PARTNER COMPANIES:",
      "consult.targetsLabel": "IDEAL PARTNER PROFILES:",
      "consult.specTitle": "ENGAGEMENT MODEL & OUTCOMES",
      "consult.specMech": "ADVISORY MODEL",
      "consult.specDur": "ENGAGEMENT CADENCE",
      "consult.specProb": "TARGET CHALLENGE",
      "consult.specImpact": "MEASURABLE OUTCOME",
      "consult.requestBtn": "Request Consultancy in This Domain",
      "consult.registryTag": "VERIFIED INSTITUTIONAL COLLABORATIONS",
      "consult.registryTitle": "References: Institutional Collaborations, Industrial Projects &amp; R&amp;D Networks",
      "consult.filterAll": 'All <span class="yazi-mono ms-1">[6]</span>',
      "consult.filterInd": 'Industry &amp; TTO <span class="yazi-mono ms-1">[2]</span>',
      "consult.filterRes": 'National &amp; EU R&amp;D <span class="yazi-mono ms-1">[2]</span>',
      "consult.filterRail": 'Rail &amp; Urban Transit <span class="yazi-mono ms-1">[2]</span>',
      "consult.ref1Status": "VERIFIED INDUSTRY",
      "consult.ref1Sub": "ELEVATOR &amp; MACHINERY INDUSTRY · SAMSUN",
      "consult.ref1Desc": "Production process modernization, project progress planning, and sustainable growth advisory under the <strong>“First Step Toward a Carbon-Free Future”</strong> TÜBİTAK 1831 project with Samsun University.",
      "consult.ref1Tag1": "Process Modernization",
      "consult.ref1Tag2": "Green Transition",
      "consult.ref2Status": "UNIVERSITY-INDUSTRY",
      "consult.ref2Title": "Samsun University TTO",
      "consult.ref2Sub": "2023–2026 VICE DIRECTOR &amp; COORDINATION",
      "consult.ref2Desc": "Coordinating contracted R&D, intellectual property, and project execution between regional industrial enterprises and academic teams at the Technology Transfer Office.",
      "consult.ref2Tag1": "Technology Transfer",
      "consult.ref2Tag2": "Contracted R&amp;D",
      "consult.ref3Status": "VERIFIED MENTORSHIP",
      "consult.ref3Sub": "GREEN INNOVATION TECHNOLOGY MENTORSHIP",
      "consult.ref3Desc": "Mentoring SMEs on carbon footprint reduction, energy efficiency, and technical R&D dossier preparation under the <strong>“Climate-Friendly Industry”</strong> and TÜBİTAK 1831 programs.",
      "consult.ref3Tag1": "Decarbonization",
      "consult.ref3Tag2": "TÜBİTAK Mentor",
      "consult.ref4Status": "EUROPEAN RESEARCH",
      "consult.ref4Sub": "WORKING GROUP MEMBER · 2024–2026",
      "consult.ref4Desc": "International multi-center policy and scientific research on lifelong community mobility and accessible transportation participation within EU COST Action CA23101.",
      "consult.ref4Tag2": "Accessible Mobility",
      "consult.ref5Status": "VERIFIED INSTITUTION",
      "consult.ref5Sub": "LIGHT-RAIL OPERATIONS &amp; MAINTENANCE",
      "consult.ref5Desc": "Track superstructure maintenance protocols, curve lubrication cost-benefit analyses, and continuous fleet reliability engineering built on 2014–2019 field leadership.",
      "consult.ref5Tag1": "Cost-Benefit Analysis",
      "consult.ref5Tag2": "Maintenance Continuity",
      "consult.ref6Status": "VERIFIED INSTITUTION",
      "consult.ref6Title": "Samsun Metropolitan Municipality",
      "consult.ref6Sub": "TRANSPORTATION DEPT. &amp; URBAN INFRASTRUCTURE",
      "consult.ref6Desc": "Planning and engineering coordination for the Samsun Transportation Master Plan, public transit line optimization, and Bafra / Ismet Inonu Boulevard junction projects.",
      "consult.ref6Tag1": "Masterplan Management",
      "consult.ref6Tag2": "Capacity Expansion",
      "consult.ndaNote": '<i class="bi bi-shield-lock-fill altin-yazi me-2"></i><strong>CONFIDENTIALITY &amp; REFERENCE NOTE:</strong> Only publicly verifiable institutional and industrial collaborations are listed above. Ongoing private-sector manufacturing, capacity, and engineering consultancy engagements covered by NDAs are shared confidentially during TTO consultations.',
      "consult.processTag": "ENGAGEMENT PROTOCOL",
      "consult.processTitle": "4-Step Academic Consultancy Workflow for Companies",
      "consult.step1Title": "Needs Assessment &amp; TTO Registration",
      "consult.step1Desc": "The company's growth target or project bottleneck is documented through Samsun University TTO or direct academic inquiry.",
      "consult.step2Title": "On-Site Diagnostics &amp; Roadmap",
      "consult.step2Desc": "Current operations are audited on site to define timelines, KPI targets, NDA/contract scope, and engineering milestones.",
      "consult.step3Title": "Execution, Tracking &amp; Scaling",
      "consult.step3Desc": "Production, quality, cost, or R&D solutions are implemented alongside company teams with weekly progress reviews.",
      "consult.step4Title": "Executive Reporting &amp; Sustainable Growth",
      "consult.step4Desc": "Achieved efficiency gains, capacity expansion, and financial outcomes are delivered in a formal executive report.",
      "consult.portalLabel": "INSTITUTIONAL PORTAL: SAMSUN UNIVERSITY TTO",
      "consult.formTag": "CORPORATE INQUIRY",
      "consult.formStatus": '<span class="nabiz-nokta"></span>OPEN TO NEW INDUSTRY INQUIRIES',
      "consult.formTitle": "Prepare Corporate Consultancy Brief",
      "consult.formDesc": "Outline your company's project bottleneck or growth objective to initiate an official university-industry consultation.",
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
      "about.tag": "ACADEMIC PROFILE",
      "about.title": 'Intersection of Field Practice, Planning &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Academia</span>',
      "about.sub": "Interdisciplinary engineering expertise bridging light-rail operations, metropolitan master planning, and ANN-driven academic research.",
      "about.c1Meta1": "BIOGRAPHY",
      "about.c1Meta2": "BORN: 1987, SAMSUN",
      "about.c1title": "From Light-Rail Field Operations to Academic Leadership",
      "about.c1p1": "Born in Samsun in 1987, <strong>Ali Samet Ayvaz</strong> earned his Civil Engineering B.Sc. at Karadeniz Technical University and served as <em>Line and Facilities Maintenance Chief</em> at <strong>SAMULAŞ</strong> Light Rail Operations from 2014 to 2019.",
      "about.c1p2": "Between 2019 and 2021, he served as a <em>Transportation Planning and Design Engineer</em> at <strong>Samsun Metropolitan Municipality</strong>. Since 2021, he has served as Lecturer and senior academic administrator at <strong>Samsun University Technical Sciences Vocational School</strong>.",
      "about.chip1": '<i class="bi bi-train-front me-1"></i> Rail Track Maintenance',
      "about.chip2": '<i class="bi bi-sign-turn-right me-1"></i> Geometric Road Design',
      "about.chip3": '<i class="bi bi-cpu me-1"></i> Artificial Neural Networks',
      "about.chip4": '<i class="bi bi-tree me-1"></i> Green Innovation &amp; TTO',
      "about.c2Meta1": "TECHNICAL ANALYSIS",
      "about.c2Meta2": "TRANSIT & RAIL ENGINEERING",
      "about.c2title": "Curve Lubrication & Intersection Geometry",
      "about.c2desc": "Interactive technical summary comparing railway curve friction reduction models with unsignalized intersection ANN delay modeling.",
      "about.schBtn1": "Curve Lubrication",
      "about.schBtn2": "ANN Delay Model",
      "about.c2Footer": "ENGINEERING PUBLICATIONS",
      "about.c2Link": "View Publications",
      "about.eduTag": "EDUCATION",
      "about.eduTitle": "Degrees &amp; Specialization",
      "about.edu1Time": "2018 – 2019 · DOCTORAL STUDIES",
      "about.edu1Inst": "Ondokuz Mayıs University",
      "about.edu1Desc": "Civil Engineering / Transportation",
      "about.edu2Time": "2018 · MASTER OF SCIENCE (M.Sc.)",
      "about.edu2Inst": "Ondokuz Mayıs University",
      "about.edu2Desc": "Thesis: Modeling traffic delays at unsignalized intersections with artificial neural networks",
      "about.edu3Time": "2006 – 2014 · BACHELOR OF SCIENCE (B.Sc.)",
      "about.edu3Inst": "Karadeniz Technical University (KTU)",
      "about.edu3Desc": "Faculty of Engineering, Civil Engineering",
      "about.adminTag": "LEADERSHIP ROLES",
      "about.adminTitle": "Samsun University Appointments",
      "about.adm1Role": "DEPARTMENT CHAIR",
      "about.adm1Time": "2026 – PRESENT",
      "about.adm1Unit": "TSVS Machinery &amp; Metal Technologies Dept.",
      "about.adm2Role": "VICE DIRECTOR",
      "about.adm2Time": "2021 – PRESENT",
      "about.adm2Unit": "Technical Sciences Vocational School (TSVS)",
      "about.adm3Role": "CENTER VICE DIRECTOR",
      "about.adm3Unit": "Technology Transfer Office (TTO) Research Center",
      "about.adm4Role": "QUALITY &amp; INFRASTRUCTURE",
      "about.adm4Unit": "Rectorate Quality Commission &amp; Civil Engineer",
      "about.moreHint": "FULL ACADEMIC BIOGRAPHY &amp; CV",
      "about.readMore": "Read Full Biography",
      "about.intlTag": "INTERNATIONAL NETWORKS",
      "about.intlTitle": "Global Research &amp; Mentorship",
      "about.intl1Title": "BOPALiM Working Group Member",
      "about.intl2Title": "Green Innovation Technology Mentor",
      "about.intl2Desc": "ÜSİMP / industrial decarbonization mentorship and METAL 2026 international congress paper (Brno, Czechia).",
      "timeline.tag": "CAREER CHRONOLOGY",
      "timeline.title": 'Academic &amp; Professional <span class="yazi-ronesans fst-italic fw-normal altin-yazi d-block d-md-inline">Experience (2006 – 2026)</span>',
      "timeline.sub": "Chronological career record spanning Civil Engineering education, light-rail field engineering, metropolitan planning, and university leadership.",
      "timeline.c1Period": "2006 – 2014 · KTU, TRABZON",
      "timeline.c1Main": "CIVIL ENGINEERING",
      "timeline.c1Italic": "Karadeniz Technical University (B.Sc.)",
      "timeline.c1Desc": "Analytical engineering formation across structural mechanics, geotechnics, hydraulics, and geometric transportation systems.",
      "timeline.c1Tag2": "Geometric Road Design",
      "timeline.c1Tag3": "Structural Mechanics",
      "timeline.c2Period": "2014 – 2019 · SAMULAŞ INC., SAMSUN",
      "timeline.c2Main": "LIGHT RAIL SYSTEMS",
      "timeline.c2Italic": "Line &amp; Facilities Maintenance Chief",
      "timeline.c2Desc": "Engineering management of track geometry, wheel-rail tribology, tight-radius curve lubrication, turnout alignment, and 24/7 field maintenance across the Samsun tram corridor.",
      "timeline.c2Tag1": "1435mm Standard Gauge",
      "timeline.c2Tag2": "Curve Lubrication &amp; Tribology",
      "timeline.c2Tag3": "Superstructure Maintenance",
      "timeline.c3Period": "2018 – 2019 · ONDOKUZ MAYIS UNIVERSITY",
      "timeline.c3Main": "NEURAL NETWORKS",
      "timeline.c3Italic": "M.Sc. Thesis &amp; Doctoral Studies",
      "timeline.c3Desc": "Developed data-driven ANN traffic delay prediction models from real field observations in his thesis <em>“Modeling traffic delays at unsignalized intersections with artificial neural networks”</em> alongside doctoral research.",
      "timeline.c3Tag1": "Artificial Neural Networks",
      "timeline.c3Tag2": "Delay Prediction",
      "timeline.c4Period": "2019 – 2021 · SAMSUN METROPOLITAN MUNICIPALITY",
      "timeline.c4Main": "MOBILITY MASTER PLAN",
      "timeline.c4Italic": "Transportation Planning &amp; Design Engineer",
      "timeline.c4Desc": "City-scale corridor geometry and capacity engineering for the Samsun Transportation Master Plan, Public Transit Optimization, Cycling Master Plan, Parking Master Plan, and Smart Traffic Safety.",
      "timeline.c4Tag1": "Samsun Masterplan",
      "timeline.c4Tag2": "Route Optimization",
      "timeline.c4Tag3": "Cycling &amp; Smart Junctions",
      "timeline.c5Period": "2021 – PRESENT · SAMSUN UNIVERSITY",
      "timeline.c5Main": "ACADEMIC LEADERSHIP",
      "timeline.c5Italic": "Lecturer &amp; TSVS Vice Director",
      "timeline.c5Desc": "Serving as Vice Director of Technical Sciences Vocational School and Lecturer in Motor Vehicles &amp; Transportation Technologies, aligning curriculum with industry practice.",
      "timeline.c5Tag1": "TSVS Vice Director",
      "timeline.c5Tag2": "Rail Systems Program",
      "timeline.c5Tag3": "Student R&amp;D Mentor",
      "timeline.c6Period": "2023 – 2026+ · CHAIR · TTO · COST",
      "timeline.c6Main": "GREEN TRANSITION &amp; R&amp;D",
      "timeline.c6Italic": "Dept. Chair, TTO &amp; EU COST CA23101",
      "timeline.c6Desc": "Appointed Chair of Machinery and Metal Technologies (2026+); TTO Vice Director (2023–2026), TÜBİTAK 1831 industrial decarbonization mentor, Rectorate Quality Commission member, and EU COST CA23101 BOPALiM member.",
      "timeline.c6Tag1": "Dept. Chair (2026+)",
      "timeline.c6Tag2": "TÜBİTAK 1831 Mentor",
      "timeline.fullPage": "Explore Full Career Chronology",
      "projects.tag": "R&D, PROJECTS & INITIATIVES",
      "projects.title": 'Initiatives and <span class="yazi-ronesans fst-italic fw-normal altin-yazi">Projects</span>',
      "projects.sub": "Urban transportation master plans, light-rail maintenance engineering, TÜBİTAK 1831 green transition mentorship, and EU COST research initiatives.",
      "projects.fullPage": "Explore All Projects",
      "projects.detailBtn": "Project Summary",
      "projects.modalHighlights": "KEY OUTPUTS & SCOPE",
      "projects.modalImpactLabel": "FIELD IMPACT & OUTCOME",
      "projects.modalConsultBtn": "Collaboration & Consultancy",
      "pub.tag": "SCIENTIFIC PUBLICATIONS",
      "pub.title": 'Publications, Proceedings &amp; <span class="yazi-ronesans fst-italic fw-normal altin-yazi">M.Sc. Thesis</span>',
      "pub.sub": "Select a publication cover or switch to Academic List view to inspect abstracts, methodology, and APA citations.",
      "pub.fullArchive": "Open Full Publication Archive",
      "pub.scholarTag": "GOOGLE SCHOLAR METRICS",
      "pub.citations": "Citations",
      "pub.profileBtn": "Profile",
      "pub.fAll": 'All <span class="yazi-mono ms-1">[8]</span>',
      "pub.fRail": 'Rail Systems <span class="yazi-mono ms-1">[3]</span>',
      "pub.fGeo": 'Traffic &amp; Geometry <span class="yazi-mono ms-1">[3]</span>',
      "pub.fMat": 'Materials <span class="yazi-mono ms-1">[1]</span>',
      "pub.fThesis": 'ANN Thesis <span class="yazi-mono ms-1">[1]</span>',
      "pub.viewBook": "3D Book",
      "pub.viewList": "Academic List",
      "pub.openBook": "Read Publication",
      "pub.toc": "TABLE OF CONTENTS",
      "pub.tocMethod": "METHODOLOGY & SCOPE",
      "pub.tocFindings": "KEY FINDINGS & IMPACT",
      "pub.tocCredits": "CITATION & LINKS",
      "pub.listLabel": "PUBLICATIONS (N°01 – N°08)",
      "pub.secAbstract": "ABSTRACT",
      "pub.secMethod": "Methodology and Research Scope",
      "pub.secFindings": "Key Findings and Evaluation",
      "pub.secCredits": "REFERENCES & LINKS",
      "pub.keyAuthors": "AUTHORS",
      "pub.keyVenue": "VENUE",
      "pub.keyApa": "APA CITATION",
      "pub.copyApa": "Copy APA Citation ↗",
      "pub.keyScholar": "GOOGLE SCHOLAR PROFILE",
      "pub.keyAvesis": "SAMSUN UNIVERSITY AVESİS ARCHIVE",
      "pub.regards": "Sincerely,",
      "pub.sigFooter": "Lecturer Ali Samet Ayvaz · Samsun University",
      "teach.tag": "TEACHING & MENTORSHIP",
      "teach.title": "Courses Taught &amp; Student Mentorship",
      "teach.sub": "Associate-degree engineering curriculum bridging transportation theory with industrial practice at Samsun University TSVS.",
      "teach.badge": "ASSOCIATE COURSE",
      "teach.metaSchool": "TSVS · Associate Degree",
      "teach.metaMode": "Theory + Practice",
      "teach.c1Title": "Transportation Planning",
      "teach.c1Desc": "Urban travel demand forecasting, public transit network optimization, intersection geometry, and sustainable mobility planning principles.",
      "teach.c1Focus": "FOCUS: Rail Systems &amp; Urban Mobility",
      "teach.c2Title": "Production Planning &amp; Quality Control",
      "teach.c2Desc": "Industrial process scheduling, maintenance management, statistical quality control (SPC) standards, and productivity engineering.",
      "teach.c2Focus": "FOCUS: Quality Assurance &amp; Maintenance Eng.",
      "teach.c3Title": "Entrepreneurship &amp; Career Planning",
      "teach.c3Desc": "R&amp;D ideation, business model design, and technical career roadmaps grounded in Samsun University TTO and TÜBİTAK ecosystems.",
      "teach.c3Focus": "FOCUS: Innovation, TTO &amp; Project Culture",
      "teach.fullPage": "Explore All Courses &amp; Syllabus",
      "contact.tag": "CONTACT",
      "contact.title": "Contact for Academic &amp; Corporate Collaboration",
      "contact.desc": "Reach out via official university channels for railway systems engineering, transportation research, corporate consultancy, and R&amp;D partnerships.",
      "contact.copyBadge": "Copy",
      "contact.openPage": "Contact &amp; Application Page",
      "contact.printBtn": "Print / PDF Profile",
      "contact.cardTag": "INSTITUTIONAL ADDRESS & PROFILES",
      "contact.uniName": "Samsun University",
      "contact.schoolName": "Technical Sciences Vocational School",
      "contact.deptName": "Dept. of Motor Vehicles &amp; Transportation Technologies",
      "contact.city": "Samsun, Türkiye",
      "contact.avesis": "AVESİS ACADEMIC PROFILE",
      "contact.scholar": "GOOGLE SCHOLAR PROFILE",
      "footer.navHome": "Home",
      "footer.navConsult": "Consultancy",
      "footer.navAbout": "About",
      "footer.navCareer": "Career",
      "footer.navProjects": "Projects",
      "footer.navPubs": "Publications",
      "footer.navCourses": "Courses",
      "footer.navContact": "Contact",
      "contact.copyright": "© 2026 Lecturer Ali Samet Ayvaz · Samsun University",
      "contact.colophon": "Samsun University Front-End Software Development · <strong>Advanced CSS Final Project</strong> (Lecturer <strong>Ferhat Perçin</strong>)",
      "consult.artAlt": "Illustration combining Da Vinci engineering heritage with modern industrial growth and R&D consultancy",
      "consult.tabsAria": "Consultancy Domains Tabs",
      "consult.partnersAria": "Verified Institutional Collaborations",
      "consult.partnerTto": "SAMSUN UNIVERSITY TTO",
      "consult.partnerSamulas": "SAMULAŞ LIGHT RAIL SYSTEMS",
      "consult.partnerSbb": "SAMSUN METROPOLITAN MUNICIPALITY",
      "consult.filterAria": "Consultancy Reference Filter",
      "consult.registryAria": "Consultancy References Horizontal Track",
      "consult.ref1Code": "REFERENCE 01",
      "consult.ref2Code": "REFERENCE 02",
      "consult.ref3Code": "REFERENCE 03",
      "consult.ref4Code": "REFERENCE 04",
      "consult.ref5Code": "REFERENCE 05",
      "consult.ref6Code": "REFERENCE 06",
      "consult.ref1Alt": "Özinan Asansör Industrial Modernization Illustration",
      "consult.ref2Alt": "Samsun University Technology Transfer Office Illustration",
      "consult.ref3Alt": "TÜBİTAK 1831 and ÜSİMP Green Innovation Illustration",
      "consult.ref4Alt": "EU COST Action CA23101 European Mobility Network Illustration",
      "consult.ref5Alt": "SAMULAŞ Light Rail Maintenance Engineering Illustration",
      "consult.ref6Alt": "Samsun Metropolitan Municipality Transportation Master Plan Illustration",
      "consult.ref5Title": "SAMULAŞ Light Rail Systems",
      "consult.prevAria": "Previous References",
      "consult.nextAria": "Next References",
      "map.viewAria": "Map layer view",
      "map.regionAria": "Map of Cities Where Consultancy Is Provided",
      "about.portraitAlt": "Lecturer Ali Samet Ayvaz",
      "about.schAria": "Technical Schematic Selector",
      "about.schSvgAria": "Technical engineering schematic",
      "timeline.st1Alt": "KTU Civil Engineering and Vitruvian CAD diagram",
      "timeline.st2Alt": "SAMULAŞ Light Rail Curve Lubrication and Maintenance Operations",
      "timeline.st3Alt": "ANN Traffic Delay Modeling and Transportation Simulation",
      "timeline.st4Alt": "Samsun Metropolitan Transportation Master Plan Corridor Analysis",
      "timeline.st5Alt": "Lecturer Ali Samet Ayvaz — Samsun University TSVS",
      "timeline.st6Alt": "TTO Green Transition, EU COST CA23101 and International R&D Ecosystem",
      "timeline.st1Svg": "KTU CIVIL ENGINEERING B.SC. EDUCATION",
      "timeline.st2Svg": "SAMULAŞ · LIGHT RAIL MAINTENANCE & CURVE LUBRICATION",
      "timeline.st3Svg": "OMU · ARTIFICIAL NEURAL NETWORK TRAFFIC MODELING",
      "timeline.st4Svg": "SAMSUN TRANSPORTATION MASTER PLAN & CORRIDOR ANALYSIS",
      "timeline.st5Svg": "SAMSUN UNIVERSITY · TSVS LEADERSHIP & TEACHING",
      "timeline.st6Svg": "GREEN TRANSITION · EU COST & TÜBİTAK 1831",
      "timeline.st1Badge": "01 · KTU",
      "timeline.st4Badge": "04 · TRANSPORT PLANNING",
      "timeline.st5Badge": "05 · SAMSUN UNIVERSITY",
      "timeline.st6Badge": "06 · DEPT. CHAIR & TTO",
      "projects.prevAria": "Previous Project",
      "projects.nextAria": "Next Project",
      "projects.trackAria": "Initiatives & Projects 3D Showcase",
      "projects.dotsAria": "Project Selector Dots",
      "projects.dot1Aria": "Project 1",
      "projects.dot2Aria": "Project 2",
      "projects.dot3Aria": "Project 3",
      "projects.dot4Aria": "Project 4",
      "projects.dot5Aria": "Project 5",
      "projects.s1Alt": "Samsun Urban Transportation Master Plan and AI Flow Map",
      "projects.s2Alt": "Railway curve lubrication and track maintenance engineering diagram",
      "projects.s3Alt": "TÜBİTAK 1831 Green Innovation and Industrial Transition",
      "projects.s4Alt": "EU COST Action CA23101 and Neural Network Traffic Modeling",
      "projects.s5Alt": "Samsun University TTO and University-Industry Entrepreneurship Ecosystem",
      "pub.catAria": "Publication Categories",
      "pub.viewAria": "Publication View Mode",
      "pub.volAria": "Volume Selection",
      "pub.prevAria": "Previous Publication",
      "pub.nextAria": "Next Publication",
      "pub.bookAria": "Open publication book",
      "pub.dotsAria": "Publication Page Dots",
      "pub.listAria": "Academic Publications List",
      "pub.tocAria": "Chapter Table of Contents",
      "pub.sigAria": "Ali Samet Ayvaz Signature",
      "pub.closeBookAria": "Close Book",
      "pub.closeBookTitle": "Close Book (ESC)",
      "ui.closeAria": "Close",
      "ui.bttAria": "Back to Top",
      "toast.default": "Copied to clipboard!",
      "wa.topicsAria": "Consultancy Topics",
      "wa.avatarAlt": "Lecturer Ali Samet Ayvaz"
    }
  };

  function initPreloader(onComplete) {
    const preloader = document.getElementById("preloader");
    const percentEl = document.getElementById("preloader-percent");
    const statusEl = document.getElementById("preloader-status");
    const fillEl = document.getElementById("preloader-fill");
    const skipBtn = document.getElementById("preloaderSkipBtn");

    if (!preloader) {
      document.body.classList.add("hero-hazir");
      onComplete?.();
      return;
    }

    let finished = false;
    function finishPreloader(immediate = false) {
      if (finished) return;
      finished = true;
      preloader.style.setProperty("--fill-pct", "100%");
      if (percentEl) percentEl.textContent = "100";
      if (fillEl) fillEl.style.width = "100%";
      if (statusEl) statusEl.textContent = getDict(currentLang)["preloader.ready"];
      preloader.classList.add("dolduruldu");
      try {
        sessionStorage.setItem("codex-preloaded", "1");
      } catch {

      }
      const delay = immediate ? 0 : 280;
      setTimeout(() => {
        preloader.classList.add("tamamlandi");
        document.body.classList.add("hero-hazir");
        onComplete?.();
      }, delay);
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("codex-preloaded") === "1";
    } catch {
      alreadyShown = false;
    }

    if (prefersReducedMotion || alreadyShown) {
      finishPreloader(true);
      return;
    }

    skipBtn?.addEventListener("click", () => finishPreloader(true));
    const onEsc = (e) => {
      if (e.key === "Escape" && !finished) {
        finishPreloader(true);
        document.removeEventListener("keydown", onEsc);
      }
    };
    document.addEventListener("keydown", onEsc);

    const duration = 1150;
    const startTime = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
      if (finished) return;
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(rawT);
      const pct = Math.min(100, eased * 100);
      const pctInt = Math.round(pct);

      preloader.style.setProperty("--fill-pct", `${pct.toFixed(2)}%`);
      if (percentEl) percentEl.textContent = String(pctInt).padStart(3, "0");
      if (fillEl) fillEl.style.width = `${pct.toFixed(2)}%`;

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        document.removeEventListener("keydown", onEsc);
        finishPreloader(false);
      }
    }

    requestAnimationFrame(step);
  }

  function initMetricsCounters() {
    const counters = Array.from(document.querySelectorAll(".sayac[data-target]"));
    if (!counters.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let triggered = false;

    function animateAll() {
      if (triggered) return;
      triggered = true;
      counters.forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0", 10);
        if (prefersReducedMotion || target <= 0) {
          el.textContent = String(target);
          return;
        }
        const start = performance.now();
        const dur = 950;
        function tick(now) {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(eased * target));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    const ledger = document.querySelector(".hero-metrik-defter");
    if (!ledger || !("IntersectionObserver" in window)) {
      animateAll();
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animateAll();
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(ledger);
  }

  function initVitruvianCanvas() {
    const canvas = document.getElementById("vitruvian-canvas");
    const heroEl = document.getElementById("hero");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const stars = Array.from({ length: 95 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.12 - 0.03,
      r: Math.random() * 1.1 + 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.015,
      isGold: idx % 4 === 0
    }));

    window.addEventListener("resize", resize);

    let isHeroVisible = true;
    let rafId = null;

    function render() {
      if (!isHeroVisible || document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isObsidian = document.documentElement.getAttribute("data-codex-theme") === "obsidian";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.speed;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const alpha = 0.16 + ((Math.sin(s.phase) + 1) * 0.5) * 0.42;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (isObsidian) {
          ctx.fillStyle = s.isGold
            ? `rgba(214, 177, 89, ${alpha.toFixed(3)})`
            : `rgba(242, 237, 227, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = s.isGold
            ? `rgba(156, 113, 28, ${(alpha * 0.85).toFixed(3)})`
            : `rgba(64, 49, 36, ${(alpha * 0.45).toFixed(3)})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    function startLoop() {
      if (!rafId && isHeroVisible && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    if (heroEl && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        isHeroVisible = entries.some((e) => e.isIntersecting);
        if (isHeroVisible) startLoop();
      }, { threshold: 0.05 });
      io.observe(heroEl);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLoop();
    });

    startLoop();
  }

  function initCursorAndTelemetry() {
    const dot = document.getElementById("cursor-dot");
    const compass = document.getElementById("cursor-compass");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (finePointer && dot && compass) {
      let mx = -100;
      let my = -100;
      let cx = -100;
      let cy = -100;
      let cursorRaf = null;

      function tickCursor() {
        cx += (mx - cx) * 0.20;
        cy += (my - cy) * 0.20;
        compass.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) translate(-50%, -50%)`;

        if (Math.abs(mx - cx) > 0.25 || Math.abs(my - cy) > 0.25) {
          cursorRaf = requestAnimationFrame(tickCursor);
        } else {
          cursorRaf = null;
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
        if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
      });

      window.addEventListener("mousedown", () => {
        document.body.classList.add("imlec-basili");
      });

      window.addEventListener("mouseup", () => {
        document.body.classList.remove("imlec-basili");
      });

      document.addEventListener("mouseleave", () => {
        document.body.classList.remove("imlec-gorunur", "imlec-uzerinde", "imlec-basili", "imlec-yazi");
      });

      const interactiveSelector = "a, button, .kitap-ucboyut, .istasyon-karti, .vitrin-slayt, .yayin-liste-kart, .referans-kart";
      const textInputSelector = "input, textarea, select";

      document.addEventListener("mouseover", (e) => {
        if (e.target.closest?.(textInputSelector)) {
          document.body.classList.add("imlec-yazi");
        } else if (e.target.closest?.(interactiveSelector)) {
          document.body.classList.add("imlec-uzerinde");
        }
      });
      document.addEventListener("mouseout", (e) => {
        if (e.target.closest?.(textInputSelector)) {
          document.body.classList.remove("imlec-yazi");
        } else if (e.target.closest?.(interactiveSelector)) {
          document.body.classList.remove("imlec-uzerinde");
        }
      });
    }

    if (finePointer && !reducedMotion) {
      document.querySelectorAll(".miknatis-buton").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          btn.style.transform = `translate3d(${(dx * 6).toFixed(2)}px, ${(dy * 5).toFixed(2)}px, 0)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }

    document.querySelectorAll(".isik-kart").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initInteractiveControls() {
    const themeToggle = document.getElementById("themeToggle");
    const themeLabel = document.getElementById("theme-label");
    const iconObsidian = document.getElementById("icon-obsidian");
    const iconParchment = document.getElementById("icon-parchment");

    function syncThemeButtonUI() {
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
      if (dict["doc.title"]) document.title = dict["doc.title"];

      const langLabel = document.getElementById("lang-label");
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

      syncThemeButtonUI();
      onLangChangeCallbacks.forEach((cb) => cb(currentLang));
    }

    applyLanguage(currentLang);
    document.documentElement.classList.remove("i18n-bekliyor");

    themeToggle?.addEventListener("click", () => {
      const html = document.documentElement;
      const current = html.getAttribute("data-codex-theme") || "parchment";
      const nextTheme = current === "parchment" ? "obsidian" : "parchment";
      html.setAttribute("data-codex-theme", nextTheme);
      try {
        localStorage.setItem("codex-theme-v3", nextTheme);
      } catch {

      }
      syncThemeButtonUI();
    });

    const langOptions = document.querySelectorAll(".dil-secenek[data-lang-select]");
    if (langOptions.length) {
      langOptions.forEach((opt) => {
        opt.addEventListener("click", () => {
          const selected = opt.getAttribute("data-lang-select") || "en";
          applyLanguage(selected);
        });
      });
    } else {
      const langToggle = document.getElementById("langToggle");
      langToggle?.addEventListener("click", () => {
        applyLanguage(currentLang === "tr" ? "en" : "tr");
      });
    }
  }

  function initScrollNavigationAndReveals() {
    const progressBar = document.getElementById("scrollProgressBar");
    const navbar = document.getElementById("mainNav");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const bttCircle = document.getElementById("bttProgressCircle");
    const navCollapse = document.getElementById("codexNavMenu");
    const navLinks = Array.from(document.querySelectorAll(".ust-menu .nav-link[href^='#']"));

    const circumference = 2 * Math.PI * 20;
    let scrollTicking = false;

    function onScrollUpdate() {
      scrollTicking = false;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      if (progressBar) {
        progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      }
      if (navbar) {
        const heroEl = document.getElementById("hero");
        const heroLimit = heroEl ? Math.max(240, heroEl.offsetHeight - 86) : 520;
        navbar.classList.toggle("hero-ustunde", scrollY < heroLimit);
        navbar.classList.toggle("kaydirildi", scrollY >= heroLimit);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("gorunur", scrollY > 460);
      }
      if (bttCircle) {
        bttCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
      }
    }

    window.addEventListener("scroll", () => {
      if (!scrollTicking) {
        requestAnimationFrame(onScrollUpdate);
        scrollTicking = true;
      }
    }, { passive: true });
    onScrollUpdate();

    backToTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const allNavLinks = Array.from(document.querySelectorAll(".ust-menu .nav-link"));
    allNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
          const inst = window.bootstrap.Collapse.getInstance(navCollapse) || new window.bootstrap.Collapse(navCollapse, { toggle: false });
          inst.hide();
        }
      });
    });

    const sections = Array.from(document.querySelectorAll("header[id], section[id], footer[id]"));
    if (sections.length && "IntersectionObserver" in window) {
      const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((l) => {
              l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
            });
          }
        });
      }, { rootMargin: "-38% 0px -52% 0px" });
      sections.forEach((sec) => spyObserver.observe(sec));
    }

    const revealEls = Array.from(document.querySelectorAll(".yukari-belir"));
    if (revealEls.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("js-belirme-hazir");
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gorunur");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("gorunur"));
    }
  }

  function initAboutSchematic() {
    const buttons = Array.from(document.querySelectorAll(".sema-mod-buton"));
    const groupLub = document.getElementById("schematicGroupLubrication");
    const groupAnn = document.getElementById("schematicGroupAnn");
    const stat1 = document.getElementById("schematicStat1");
    const stat2 = document.getElementById("schematicStat2");
    const stat3 = document.getElementById("schematicStat3");

    if (!buttons.length) return;
    let activeMode = "lubrication";

    const MODES = {
      lubrication: {
        tr: ["Sürtünme Kontrolü (Kurp Yağlama)", "Wayside + On-Board Hibrit Model", "1435 mm SAMULAŞ TRAMVAY HATTI"],
        en: ["Friction Control (Curve Lubrication)", "Wayside + On-Board Hybrid Model", "1435 mm SAMULAŞ TRAM LINE"]
      },
      ann: {
        tr: ["YSA Çok Katmanlı Algılayıcı (MLP)", "Δt_gecikme = f(Hacim, Boşluk, Geometri)", "SİNYALİZE OLMAYAN KAVŞAK MODELİ"],
        en: ["ANN Multi-Layer Perceptron (MLP)", "Δt_delay = f(Volume, Gap, Geometry)", "UNSIGNALIZED INTERSECTION MODEL"]
      }
    };

    function renderSchematic() {
      groupLub?.classList.toggle("d-none", activeMode !== "lubrication");
      groupAnn?.classList.toggle("d-none", activeMode !== "ann");
      const pack = getPack(currentLang);
      const customLines = pack && pack.schematic && pack.schematic[activeMode];
      const lines = customLines || (MODES[activeMode] && MODES[activeMode][currentLang === "tr" ? "tr" : "en"]) || MODES.lubrication.en;
      if (stat1) stat1.textContent = lines[0];
      if (stat2) stat2.textContent = lines[1];
      if (stat3) stat3.textContent = lines[2];
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMode = btn.getAttribute("data-schematic") || "lubrication";
        buttons.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });
        renderSchematic();
      });
    });

    onLangChangeCallbacks.push(renderSchematic);
    renderSchematic();
  }

  function initStackingStations() {
    const cards = Array.from(document.querySelectorAll(".istasyon-karti"));
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    function updateStackTransforms() {
      ticking = false;
      if (prefersReducedMotion || window.innerWidth < 768) {
        cards.forEach((card) => {
          card.style.transform = "";
          card.style.filter = "";
        });
        return;
      }

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) {
          card.style.transform = "perspective(1200px) scale(1) rotateZ(0deg)";
          card.style.filter = "brightness(1)";
          return;
        }

        const stickyTop = 84 + i * 16;
        const cardRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();

        const distanceToCover = Math.max(180, cardRect.height * 0.72);
        const delta = nextRect.top - (stickyTop + 24);
        const rawProgress = 1 - Math.min(Math.max(delta / distanceToCover, 0), 1);

        const scale = 1 - rawProgress * 0.055;
        const rotateDeg = -rawProgress * 1.45;
        const brightness = 1 - rawProgress * 0.08;

        card.style.transform = `perspective(1200px) scale(${scale.toFixed(4)}) rotateZ(${rotateDeg.toFixed(3)}deg)`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateStackTransforms);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener("resize", updateStackTransforms);
    updateStackTransforms();
  }

  function initBookParticles() {
    const canvas = document.getElementById("book-particles-canvas");
    const closedView = document.getElementById("codexBookClosed");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.offsetWidth || 640;
      height = canvas.offsetHeight || 590;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const particles = Array.from({ length: 75 }, () => ({
      x: width * (0.45 + Math.random() * 0.5),
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.4,
      vx: Math.random() * 0.24 + 0.06,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.55 + 0.15
    }));

    window.addEventListener("resize", resize);

    let isVisible = true;
    let rafId = null;

    function tick() {
      if (!isVisible || document.hidden || closedView?.classList.contains("gizli")) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isObsidian = document.documentElement.getAttribute("data-codex-theme") === "obsidian";
      const rgb = isObsidian ? "212, 175, 55" : "101, 83, 68";

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > width) p.x = width * 0.42;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId && isVisible && !document.hidden && !closedView?.classList.contains("gizli")) {
        rafId = requestAnimationFrame(tick);
      }
    }

    if (closedView && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) start();
      }, { threshold: 0.05 });
      io.observe(closedView);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) start();
    });

    start();
    return { resume: start };
  }

  function initCodexBookArchive() {
    let activeFilter = "all";
    let activeIndex = 0;
    let viewMode = "book";

    const filterButtons = document.querySelectorAll("#pubFilterGroup .filtre-buton");
    const volumeStrip = document.getElementById("pubVolumeStrip");
    const dotsWrap = document.getElementById("bookPaginationDots");

    const closedView = document.getElementById("codexBookClosed");
    const listView = document.getElementById("codexPubListView");
    const readerView = document.getElementById("codexBookReader");
    const bookEl = document.getElementById("codex3DBook");
    const openPillBtn = document.getElementById("openBookPillBtn");
    const prevBtn = document.getElementById("prevBookBtn");
    const nextBtn = document.getElementById("nextBookBtn");
    const closeReaderBtn = document.getElementById("closeReaderBtn");
    const viewBookBtn = document.getElementById("pubViewBookBtn");
    const viewListBtn = document.getElementById("pubViewListBtn");

    const coverSectionTag = document.getElementById("bookCoverSectionTag");
    const coverCategory = document.getElementById("bookCoverActiveCategory");
    const coverNumber = document.getElementById("bookCoverNumber");
    const coverTitle = document.getElementById("bookCoverTitle");
    const coverAuthors = document.getElementById("bookCoverAuthors");
    const coverBadge = document.getElementById("bookCoverBadge");
    const coverDate = document.getElementById("bookCoverDate");
    const innerMeta = document.getElementById("bookInnerMeta");
    const innerTitle = document.getElementById("bookInnerTitle");

    const readerSheetCategory = document.getElementById("readerSheetCategory");
    const readerSheetCode = document.getElementById("readerSheetCode");
    const readerDateVenue = document.getElementById("readerDateVenue");
    const readerTitle = document.getElementById("readerTitle");
    const readerTocTitleLink = document.getElementById("readerTocTitleLink");
    const readerTldr = document.getElementById("readerTldr");
    const readerMethod = document.getElementById("readerMethod");
    const readerFindings = document.getElementById("readerFindings");
    const readerAuthors = document.getElementById("readerAuthors");
    const readerVenue = document.getElementById("readerVenue");
    const readerCitationText = document.getElementById("readerCitationText");
    const readerPubList = document.getElementById("readerPubList");
    const tocToggleBtn = document.getElementById("tocToggleBtn");
    const tocToggleIcon = document.getElementById("tocToggleIcon");
    const tocLinksWrap = document.getElementById("tocLinksWrap");

    const particlesCtrl = initBookParticles();

    function getFilteredIndices() {
      return PUBLICATIONS
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => activeFilter === "all" || p.category === activeFilter)
        .map(({ idx }) => idx);
    }

    function renderVolumeSelectors() {
      if (volumeStrip) {
        volumeStrip.innerHTML = PUBLICATIONS.map((pub, idx) => {
          const matches = activeFilter === "all" || pub.category === activeFilter;
          return `<button type="button" class="yayin-cilt-buton ${idx === activeIndex ? "active" : ""} ${matches ? "" : "filtrelendi"}" data-index="${idx}" title="${pub.title}">N°${pub.num}</button>`;
        }).join("");

        volumeStrip.querySelectorAll(".yayin-cilt-buton").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectPublication(Number(btn.getAttribute("data-index")));
          });
        });
      }

      if (dotsWrap) {
        dotsWrap.innerHTML = PUBLICATIONS.map((pub, idx) => `
          <button type="button" class="kitap-nokta ${idx === activeIndex ? "active" : ""}" data-index="${idx}" aria-label="Yayın N°${pub.num}"></button>
        `).join("");

        dotsWrap.querySelectorAll(".kitap-nokta").forEach((dot) => {
          dot.addEventListener("click", () => {
            selectPublication(Number(dot.getAttribute("data-index")));
          });
        });
      }
    }

    function renderReaderSidebarList() {
      if (!readerPubList) return;
      readerPubList.innerHTML = PUBLICATIONS.map((pub, idx) => `
        <button type="button" class="okuyucu-yayin-oge ${idx === activeIndex ? "active" : ""}" data-index="${idx}">
          <span class="altin-yazi fw-bold">N°${pub.num}</span>
          <span class="text-truncate">${pub.title}</span>
        </button>
      `).join("");

      readerPubList.querySelectorAll(".okuyucu-yayin-oge").forEach((item) => {
        item.addEventListener("click", () => {
          selectPublication(Number(item.getAttribute("data-index")));
        });
      });
    }

    function renderListView() {
      if (!listView) return;
      const indices = getFilteredIndices();
      const rt = getRuntime(currentLang);
      const readLabel = rt.readSummary;
      const copyLabel = rt.copyApa;

      listView.innerHTML = indices.map((idx) => {
        const pub = PUBLICATIONS[idx];
        const loc = getPubLocalized(pub, currentLang);
        const cat = loc.categoryLabel;
        const tldr = loc.tldr;
        const badgeLabel = loc.badge;
        return `
          <article class="yayin-liste-kart isik-kart">
            <div>
              <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                <span class="yayin-liste-numara">N°${pub.num}</span>
                <span class="bolum-rozet yazi-mono">${badgeLabel} · ${pub.year}</span>
              </div>
              <div class="yazi-mono cok-kucuk-yazi camgobegi-yazi mb-1">${cat}</div>
              <h4 class="yazi-syne h5 mb-2">${pub.title}</h4>
              <div class="yazi-mono cok-kucuk-yazi soluk-yazi mb-2">${pub.authors}</div>
              <p class="small soluk-yazi mb-0">${tldr}</p>
            </div>
            <div class="yayin-liste-eylemler">
              <button type="button" class="btn birincil-buton btn-sm yayin-liste-oku-buton" data-index="${idx}">
                <i class="bi bi-book-half me-1"></i> ${readLabel}
              </button>
              <button type="button" class="btn kucuk-buton yazi-mono yayin-liste-apa-buton" data-index="${idx}">
                <i class="bi bi-clipboard-check me-1"></i> ${copyLabel}
              </button>
            </div>
          </article>
        `;
      }).join("");

      listView.querySelectorAll(".yayin-liste-oku-buton").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectPublication(Number(btn.getAttribute("data-index")));
          openBookReader();
        });
      });

      listView.querySelectorAll(".yayin-liste-apa-buton").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const pub = PUBLICATIONS[Number(btn.getAttribute("data-index"))];
          if (!pub) return;
          const ok = await copyTextReliable(pub.citation);
          const rtCopy = getRuntime(currentLang);
          showToast(ok ? rtCopy.apaCopied : rtCopy.copyFailed);
        });
      });
    }

    function populatePublicationContent(pub) {
      const rt = getRuntime(currentLang);
      const loc = getPubLocalized(pub, currentLang);
      const catLabel = loc.categoryLabel;
      const dateLabel = loc.dateLabel;
      const tldr = loc.tldr;
      const method = loc.methodology;
      const findings = loc.findings;
      const prefix = rt.publicationWord;
      const summaryWord = rt.abstractWord;
      const secTag = loc.sectionTag;
      const badgeLabel = loc.badge;

      if (coverSectionTag) coverSectionTag.textContent = secTag;
      if (coverCategory) coverCategory.textContent = catLabel;
      if (coverNumber) coverNumber.textContent = pub.num;
      if (coverTitle) coverTitle.textContent = pub.title;
      if (coverAuthors) coverAuthors.textContent = pub.authors;
      if (coverBadge) coverBadge.textContent = badgeLabel;
      if (coverDate) coverDate.textContent = pub.year;
      if (innerMeta) innerMeta.textContent = `ALİ SAMET AYVAZ · ${prefix} N°${pub.num}`;
      if (innerTitle) innerTitle.textContent = pub.title;

      if (readerSheetCategory) readerSheetCategory.textContent = `ALİ SAMET AYVAZ · ${catLabel}`;
      if (readerSheetCode) readerSheetCode.textContent = `N°${pub.num}`;
      if (readerDateVenue) readerDateVenue.textContent = `${dateLabel} · ${pub.venue}`;
      if (readerTitle) readerTitle.textContent = pub.title;
      if (readerTocTitleLink) readerTocTitleLink.textContent = `${summaryWord} · N°${pub.num}`;
      if (readerTldr) readerTldr.textContent = tldr;
      if (readerMethod) readerMethod.textContent = method;
      if (readerFindings) {
        readerFindings.innerHTML = findings.map((f) => `<li>${f}</li>`).join("");
      }
      if (readerAuthors) readerAuthors.textContent = pub.authors;
      if (readerVenue) readerVenue.textContent = pub.venue;
      if (readerCitationText) readerCitationText.textContent = pub.citation;
    }

    function selectPublication(idx) {
      if (idx < 0 || idx >= PUBLICATIONS.length) return;
      activeIndex = idx;
      populatePublicationContent(PUBLICATIONS[activeIndex]);
      renderVolumeSelectors();
      renderReaderSidebarList();
    }

    function applyViewMode(mode) {
      viewMode = mode === "list" ? "list" : "book";
      viewBookBtn?.classList.toggle("active", viewMode === "book");
      viewBookBtn?.setAttribute("aria-pressed", String(viewMode === "book"));
      viewListBtn?.classList.toggle("active", viewMode === "list");
      viewListBtn?.setAttribute("aria-pressed", String(viewMode === "list"));

      readerView?.classList.remove("acik");
      readerView?.setAttribute("aria-hidden", "true");

      if (viewMode === "list") {
        closedView?.classList.add("gizli");
        listView?.classList.remove("d-none");
        renderListView();
      } else {
        listView?.classList.add("d-none");
        closedView?.classList.remove("gizli");
        particlesCtrl?.resume();
      }
    }

    function openBookReader() {
      if (!readerView) return;
      const revealReader = () => {
        closedView?.classList.add("gizli");
        listView?.classList.add("d-none");
        readerView.classList.add("acik");
        readerView.setAttribute("aria-hidden", "false");
        bookEl?.classList.remove("aciliyor");
      };

      if (viewMode === "book" && bookEl && !closedView?.classList.contains("gizli")) {
        bookEl.classList.add("aciliyor");
        setTimeout(revealReader, 380);
      } else {
        revealReader();
      }
    }

    function closeBookReader() {
      if (!readerView) return;
      readerView.classList.remove("acik");
      readerView.setAttribute("aria-hidden", "true");
      if (viewMode === "list") {
        listView?.classList.remove("d-none");
      } else {
        closedView?.classList.remove("gizli");
        particlesCtrl?.resume();
      }
    }

    selectPublication(0);
    renderListView();

    viewBookBtn?.addEventListener("click", () => applyViewMode("book"));
    viewListBtn?.addEventListener("click", () => applyViewMode("list"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filteredIndices = getFilteredIndices();
        if (filteredIndices.length && !filteredIndices.includes(activeIndex)) {
          selectPublication(filteredIndices[0]);
        } else {
          renderVolumeSelectors();
        }
        renderListView();
      });
    });

    const cyclePrev = () => {
      const list = getFilteredIndices();
      const pos = list.indexOf(activeIndex);
      const prevIdx = pos > 0 ? list[pos - 1] : list[list.length - 1];
      selectPublication(prevIdx);
    };

    const cycleNext = () => {
      const list = getFilteredIndices();
      const pos = list.indexOf(activeIndex);
      const nextIdx = pos >= 0 && pos < list.length - 1 ? list[pos + 1] : list[0];
      selectPublication(nextIdx);
    };

    prevBtn?.addEventListener("click", cyclePrev);
    nextBtn?.addEventListener("click", cycleNext);

    closedView?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        cyclePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleNext();
      }
    });

    bookEl?.addEventListener("click", openBookReader);
    bookEl?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBookReader();
      }
    });
    openPillBtn?.addEventListener("click", openBookReader);
    closeReaderBtn?.addEventListener("click", closeBookReader);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && readerView?.classList.contains("acik")) {
        closeBookReader();
      }
    });

    tocToggleBtn?.addEventListener("click", () => {
      const collapsed = tocLinksWrap?.classList.toggle("daraltildi");
      tocToggleBtn.setAttribute("aria-expanded", String(!collapsed));
      if (tocToggleIcon) {
        tocToggleIcon.className = collapsed ? "bi bi-plus-square me-2" : "bi bi-dash-square me-2";
      }
    });

    const tocLinks = Array.from(document.querySelectorAll(".okuyucu-icindekiler-link"));
    tocLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        tocLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
        const targetId = link.getAttribute("data-toc-target");
        const targetEl = targetId ? document.getElementById(targetId) : null;
        targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const readerSections = Array.from(document.querySelectorAll("#readerArticleSheet .okuyucu-metin-blok"));
    if (readerSections.length && "IntersectionObserver" in window) {
      const tocSpy = new IntersectionObserver((entries) => {
        if (!readerView?.classList.contains("acik")) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetId = entry.target.getAttribute("id");
            tocLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("data-toc-target") === targetId));
          }
        });
      }, { rootMargin: "-25% 0px -60% 0px" });
      readerSections.forEach((sec) => tocSpy.observe(sec));
    }

    const readerCopyCitationBtn = document.getElementById("readerCopyCitationBtn");
    readerCopyCitationBtn?.addEventListener("click", async () => {
      const text = PUBLICATIONS[activeIndex]?.citation || "";
      const ok = await copyTextReliable(text);
      const rt = getRuntime(currentLang);
      showToast(ok ? rt.apaCopied : rt.copyFailed);
    });

    const copyEmailBtn = document.getElementById("copyEmailBtn");
    copyEmailBtn?.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email");
      const ok = await copyTextReliable(email);
      if (ok) {
        showToast(`${getRuntime(currentLang).emailCopiedPrefix}${email}`);
      } else {
        window.location.href = `mailto:${email}`;
      }
    });

    const printProfileBtn = document.getElementById("printProfileBtn");
    printProfileBtn?.addEventListener("click", () => {
      window.print();
    });

    onLangChangeCallbacks.push(() => {
      populatePublicationContent(PUBLICATIONS[activeIndex]);
      if (viewMode === "list") renderListView();
    });
  }

  const CONSULTANCY_DOMAINS = {
    progress: {
      domainOption: "Proje İlerleyişi & Süreç Yönetimi Danışmanlığı",
      tr: {
        code: "PROJE İLERLEYİŞİ VE SÜREÇ YÖNETİMİ",
        programTag: "ZAMANINDA TESLİMAT · RİSK VE DARBOĞAZ KONTROLÜ",
        title: "Devam Eden Şirket Projelerinde İlerleyiş Takibi, Faz Kontrolü ve Darboğaz Çözümü",
        desc: "Şirketlerin sahada veya fabrikada yürüttüğü yatırım, üretim ve dönüşüm projelerinin gecikmeden ilerlemesi için haftalık kilometre taşı takibi, teknik ekipler arası koordinasyon, iş paketi yapılandırması ve yönetici ilerleyiş raporlaması kurulur.",
        deliverables: [
          "Proje iş kırılım yapısı (WBS) ve gerçekçi kilometre taşı takviminin oluşturulması",
          "Üretim, tedarik ve mühendislik ekipleri arasındaki darboğazların anlık tespiti",
          "Yönetim kurulu için aylık ölçülebilir ilerleyiş ve performans (KPI) karnesi",
          "Faz geçişlerinde teknik doğrulama ve zamanında proje teslim güvencesi"
        ],
        targets: ["Yatırım Sürecindeki Firmalar", "Çoklu Saha Projeleri", "Mühendislik ve Taahhüt Şirketleri"],
        mechanism: "Sözleşmeli Akademik Danışmanlık ve Düzenli Proje Takibi",
        duration: "Haftalık / Aylık Kilometre Taşı İncelemesi ve Saha Ziyareti",
        example: "Takvim Sapmaları, Ekip Senkronizasyonu ve Teslim Gecikmeleri",
        impact: "Planlanan Takvime Uyum, Şeffaf İlerleme ve Düşük Operasyon Riski"
      },
      en: {
        code: "PROJECT PROGRESSION & PROCESS MANAGEMENT",
        programTag: "ON-TIME DELIVERY · RISK & BOTTLENECK CONTROL",
        title: "Milestone Tracking, Phase Control & Bottleneck Resolution for Ongoing Corporate Projects",
        desc: "Weekly milestone governance, cross-team engineering coordination, WBS structuring, and executive progress reporting to keep industrial investment and transformation projects strictly on schedule.",
        deliverables: [
          "Work Breakdown Structure (WBS) and realistic milestone scheduling",
          "Real-time detection of bottlenecks across production, supply, and engineering teams",
          "Monthly measurable progress and KPI scorecard for executive leadership",
          "Technical verification at stage-gates ensuring on-time project handover"
        ],
        targets: ["Expanding Manufacturers", "Multi-Site Projects", "Engineering & Contracting Firms"],
        mechanism: "Contracted Academic Consultancy & Structured Project Tracking",
        duration: "Weekly / Monthly Milestone Reviews & On-Site Visits",
        example: "Schedule Drift, Team Alignment & Delivery Delays",
        impact: "Schedule Adherence, Transparent Progress & Reduced Operational Risk"
      }
    },
    growth: {
      domainOption: "Şirket Büyümesi & Ölçeklenme Stratejisi",
      tr: {
        code: "ŞİRKET BÜYÜMESİ VE ÖLÇEKLENME",
        programTag: "KAPASİTE ARTIŞI · MALİYET OPTİMİZASYONU · PAZAR GENİŞLEMESİ",
        title: "Şirket Büyüme Stratejisi, Üretim Kapasitesi Ölçekleme ve Yatırım Fizibilitesi",
        desc: "Artan sipariş hacmini karşılamak, yeni tesislere/hatlara geçmek veya ihracat pazarlarına açılmak isteyen firmalar için kapasite dengeleme, birim maliyet azaltma, yatırım geri dönüş (ROI) analizi ve 1–3 yıllık ölçeklenme planı hazırlanır.",
        deliverables: [
          "Mevcut operasyonel kapasitenin analizi ve büyüme yatırımı fizibilite etüdü",
          "Hammadde, enerji ve işçilik kalemlerinde birim maliyet düşürme aksiyonları",
          "Yeni hat, depo veya vardiya modeline geçişte ölçeklenme simülasyonu",
          "Sürdürülebilir ciro ve kârlılık büyümesini destekleyen yol haritası"
        ],
        targets: ["Büyümekte Olan KOBİ'ler", "OSB İmalat ve İhracat Şirketleri", "Yeni Yatırım Planlayan Gruplar"],
        mechanism: "Yönetim ve Mühendislik Büyüme Ortaklığı",
        duration: "Mevcut Durum Analizi ve 1–3 Yıllık Ölçeklenme Yol Haritası",
        example: "Sipariş Artışı Karşılama, Hat Genişletme ve Birim Maliyet Baskısı",
        impact: "Artan Üretim Kapasitesi, Sağlıklı Nakit ve Yatırım Geri Dönüşü"
      },
      en: {
        code: "COMPANY GROWTH & SCALING STRATEGY",
        programTag: "CAPACITY EXPANSION · COST OPTIMIZATION · MARKET SCALING",
        title: "Corporate Growth Strategy, Production Capacity Scaling & Investment Feasibility",
        desc: "Capacity balancing, unit-cost optimization, ROI feasibility analysis, and 1–3 year scaling roadmaps for companies expanding lines, fulfilling growing order volumes, or entering export markets.",
        deliverables: [
          "Operational capacity audit and expansion investment feasibility study",
          "Unit-cost reduction actions across raw materials, energy, and labor",
          "Scaling simulation for new production lines, warehousing, or shift models",
          "Strategic roadmap supporting sustainable revenue and margin growth"
        ],
        targets: ["Scaling SMEs", "Industrial Zone Exporters", "Capital Investment Groups"],
        mechanism: "Executive & Engineering Growth Partnership",
        duration: "Baseline Audit & 1–3 Year Scaling Roadmap",
        example: "Order Backlog Pressure, Line Expansion & Unit Cost Control",
        impact: "Higher Production Capacity, Healthy Cash Flow & Measurable ROI"
      }
    },
    operations: {
      domainOption: "Üretim Verimliliği, Kalite & Bakım Sistemi",
      tr: {
        code: "ÜRETİM VERİMLİLİĞİ, KALİTE VE BAKIM",
        programTag: "KALİTE STANDARTLARI · FİRE AZALTIMI · KESİNTİSİZ BAKIM",
        title: "Fabrika İçi Üretim Verimliliği, Kalite Güvencesi ve Periyodik Bakım Yönetimi",
        desc: "Süreklilik gerektiren üretim ve raylı/ulaşım işletmelerinde hat duruşlarını en aza indiren önleyici bakım modelleri, istatistiksel kalite kontrol (SPC) sistemleri ve makine-malzeme yüzey kalitesi iyileştirme çözümleri devreye alınır.",
        deliverables: [
          "İstatistiksel Süreç Kontrolü (SPC) ve hurda/fire oranı düşürme protokolü",
          "Makine parkuru, araç filosu ve hat altyapısı için periyodik bakım matrisi",
          "Tesis içi malzeme akışı, istasyon yerleşimi ve iş etüdü optimizasyonu",
          "Sürtünme, aşınma ve malzeme ömrünü uzatan tribolojik/yüzey iyileştirmeleri"
        ],
        targets: ["Makine ve Metal Üreticileri", "Raylı Sistem İşletmeleri", "Yoğun Hat ve Ekipman Kullanan Tesisler"],
        mechanism: "TBMYO Uzmanlığı ve Saha Mühendisliği Uygulaması",
        duration: "Hat Gözlemi ve Ölçülebilir Verimlilik / Bakım Revizyonu",
        example: "Plansız Duruşlar, Yüksek Fire Oranları ve Ekipman Aşınması",
        impact: "Yüksek Ekipman Etkinliği (OEE), Daha Az Fire ve Uzun Sistem Ömrü"
      },
      en: {
        code: "PRODUCTION EFFICIENCY, QUALITY & MAINTENANCE",
        programTag: "QUALITY STANDARDS · SCRAP REDUCTION · CONTINUOUS MAINTENANCE",
        title: "Shop-Floor Productivity, Quality Assurance & Preventive Maintenance Engineering",
        desc: "Deployment of preventive maintenance matrices, Statistical Process Control (SPC), and tribological/surface quality engineering to minimize unplanned downtime across continuous manufacturing and rail transit fleets.",
        deliverables: [
          "Statistical Process Control (SPC) and scrap/defect reduction protocol",
          "Periodic maintenance matrix for machinery, fleets, and track assets",
          "Plant material flow, workstation layout, and work-study optimization",
          "Tribological & surface engineering improvements extending asset life"
        ],
        targets: ["Machinery & Metal Manufacturers", "Rail Transit Operators", "Asset-Intensive Plants"],
        mechanism: "TSVS Expertise & Field Engineering Implementation",
        duration: "Line Observation & Measurable Maintenance / Quality Overhaul",
        example: "Unplanned Downtime, High Scrap Rates & Component Wear",
        impact: "Higher OEE, Lower Scrap Rates & Extended Asset Lifespan"
      }
    },
    rd: {
      domainOption: "Ar-Ge, Teknoloji Transferi & Kurumsallaşma",
      tr: {
        code: "AR-GE, KURUMSALLAŞMA VE TEKNOLOJİ",
        programTag: "SAMSUN ÜNİVERSİTESİ TTO · VERİ GÜDÜMLÜ KARAR DESTEK",
        title: "Yeni Ürün Geliştirme, Veri/YSA Tabanlı Modelleme ve Kurumsal Ar-Ge Yapılanması",
        desc: "Ürününü katma değerli hale getirmek, lojistik/trafik/süreç kararlarını Yapay Sinir Ağları (YSA) ve mühendislik modelleriyle iyileştirmek ve üniversite altyapısıyla kalıcı Ar-Ge kültürü kurmak isteyen şirketlere rehberlik edilir.",
        deliverables: [
          "Şirket bünyesinde kurumsal Ar-Ge iş akışı ve proje yönetim disiplini kurulumu",
          "Lojistik, ulaşım veya süreç gecikmeleri için veri güdümlü (YSA) tahmin modelleri",
          "Samsun Üniversitesi laboratuvar ve akademik bilgi birikimiyle ürün geliştirme",
          "Ulusal ve uluslararası Ar-Ge projelerine hazır teknik fizibilite dosyaları"
        ],
        targets: ["Teknoloji ve Lojistik Şirketleri", "Ar-Ge Merkezi Hedefleyen Firmalar", "Kamu İştirakleri ve Belediyeler"],
        mechanism: "Samsun Üniv. TTO Üniversite-Sanayi İş Birliği · Gizlilik Sözleşmeli",
        duration: "Ortak Ar-Ge Protokolü ve Faz Bazlı Geliştirme",
        example: "Düşük Katma Değerli Ürünler ve Manuel Karar Süreçleri",
        impact: "Kurumsal Teknoloji Yetkinliği, Yüksek Katma Değer ve Kalıcı Rekabet Gücü"
      },
      en: {
        code: "R&D, TECHNOLOGY TRANSFER & INSTITUTIONALIZATION",
        programTag: "SAMSUN UNIVERSITY TTO · DATA-DRIVEN DECISION SUPPORT",
        title: "New Product Development, ANN Modeling & Corporate R&D Structuring",
        desc: "Guiding companies in building high-value-added products, deploying Artificial Neural Network (ANN) predictive models for logistics and processes, and establishing sustainable R&D workflows with Samsun University.",
        deliverables: [
          "Corporate R&D workflow and structured project governance setup",
          "Data-driven (ANN) forecasting models for logistics, transit, or process delays",
          "Joint product development leveraging Samsun University labs & faculty",
          "Technical feasibility dossiers ready for national & EU R&D grants"
        ],
        targets: ["Logistics & Tech Enterprises", "Emerging R&D Centers", "Municipalities & Public Affiliates"],
        mechanism: "Samsun Univ. TTO University-Industry Collaboration · NDA Protected",
        duration: "Joint R&D Protocol & Phased Development",
        example: "Low Value-Added Output & Manual Decision Workflows",
        impact: "Institutional Tech Capability, Higher Margin & Lasting Competitiveness"
      }
    }
  };

  function initConsultancyHub() {
    let activeDomainKey = "progress";
    const tabButtons = document.querySelectorAll("#consiliumTabs .danismanlik-sekme-buton");
    const dossierCode = document.getElementById("dossierCode");
    const dossierProgramTag = document.getElementById("dossierProgramTag");
    const dossierTitle = document.getElementById("dossierTitle");
    const dossierDesc = document.getElementById("dossierDesc");
    const dossierDeliverables = document.getElementById("dossierDeliverables");
    const dossierTargets = document.getElementById("dossierTargets");
    const dossierMechanism = document.getElementById("dossierMechanism");
    const dossierDuration = document.getElementById("dossierDuration");
    const dossierExample = document.getElementById("dossierExample");
    const dossierImpact = document.getElementById("dossierImpact");
    const dossierRequestBtn = document.getElementById("dossierRequestBtn");

    function renderDomainDossier(key) {
      activeDomainKey = key;
      const entry = CONSULTANCY_DOMAINS[key];
      const pack = getPack(currentLang);
      const data = (pack && pack.domains && pack.domains[key]) || (entry && entry[currentLang === "tr" ? "tr" : "en"]);
      if (!data) return;

      if (dossierCode) dossierCode.textContent = data.code;
      if (dossierProgramTag) dossierProgramTag.textContent = data.programTag;
      if (dossierTitle) dossierTitle.textContent = data.title;
      if (dossierDesc) dossierDesc.textContent = data.desc;
      if (dossierDeliverables) {
        dossierDeliverables.innerHTML = data.deliverables
          .map((item) => `<li><i class="bi bi-check2-circle zumrut-yazi me-2"></i>${item}</li>`)
          .join("");
      }
      if (dossierTargets) {
        dossierTargets.innerHTML = data.targets
          .map((tag) => `<span class="teknik-etiket">${tag}</span>`)
          .join("");
      }
      if (dossierMechanism) dossierMechanism.textContent = data.mechanism;
      if (dossierDuration) dossierDuration.textContent = data.duration;
      if (dossierExample) dossierExample.textContent = data.example;
      if (dossierImpact) dossierImpact.textContent = data.impact;
      dossierRequestBtn?.setAttribute("data-select-domain", entry.domainOption);
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-domain");
        tabButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderDomainDossier(key);
      });
    });

    onLangChangeCallbacks.push(() => renderDomainDossier(activeDomainKey));
    renderDomainDossier(activeDomainKey);

    const filterButtons = document.querySelectorAll("#consultFilterGroup .filtre-buton");
    const items = document.querySelectorAll("#consultancyRegistry .referans-oge");
    const registryTrack = document.getElementById("consultancyRegistry");
    const prevBtn = document.getElementById("registryPrevBtn");
    const nextBtn = document.getElementById("registryNextBtn");
    const progressFill = document.getElementById("registryProgressFill");

    function getVisibleRegistryCards() {
      return Array.from(items).filter((el) => !el.classList.contains("gizli"));
    }

    function scrollByCards(delta) {
      if (!registryTrack) return;
      const visibleCards = getVisibleRegistryCards();
      if (!visibleCards.length) return;

      const currentLeft = registryTrack.scrollLeft;
      let currentIdx = 0;
      let minDist = Infinity;
      visibleCards.forEach((card, idx) => {
        const dist = Math.abs(card.offsetLeft - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          currentIdx = idx;
        }
      });

      const targetIdx = Math.max(0, Math.min(visibleCards.length - 1, currentIdx + delta));
      registryTrack.scrollTo({
        left: visibleCards[targetIdx].offsetLeft,
        behavior: "smooth"
      });
    }

    function updateRegistryScrollUI() {
      if (!registryTrack) return;
      const maxScroll = Math.max(0, registryTrack.scrollWidth - registryTrack.clientWidth);
      if (maxScroll <= 8) {
        if (progressFill) progressFill.style.width = "100%";
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        return;
      }
      const minPct = Math.min(85, Math.max(18, (registryTrack.clientWidth / registryTrack.scrollWidth) * 100));
      const effectiveLeft = registryTrack.scrollLeft <= 8 ? 0 : registryTrack.scrollLeft;
      const ratio = effectiveLeft / maxScroll;
      if (progressFill) {
        progressFill.style.width = `${minPct + ratio * (100 - minPct)}%`;
      }
      if (prevBtn) prevBtn.disabled = registryTrack.scrollLeft <= 8;
      if (nextBtn) nextBtn.disabled = registryTrack.scrollLeft >= maxScroll - 8;
    }

    prevBtn?.addEventListener("click", () => scrollByCards(-1));
    nextBtn?.addEventListener("click", () => scrollByCards(1));

    registryTrack?.addEventListener("scroll", updateRegistryScrollUI, { passive: true });
    window.addEventListener("resize", updateRegistryScrollUI);

    if (registryTrack) {
      let isDown = false;
      let startX = 0;
      let scrollStartLeft = 0;

      registryTrack.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        isDown = true;
        startX = e.pageX - registryTrack.offsetLeft;
        scrollStartLeft = registryTrack.scrollLeft;
        registryTrack.classList.add("surukleniyor");
      });

      const stopDrag = () => {
        if (!isDown) return;
        isDown = false;
        registryTrack.classList.remove("surukleniyor");
      };

      registryTrack.addEventListener("mouseup", stopDrag);
      registryTrack.addEventListener("mouseleave", stopDrag);

      registryTrack.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - registryTrack.offsetLeft;
        const walk = (x - startX) * 1.25;
        registryTrack.scrollLeft = scrollStartLeft - walk;
      });

      registryTrack.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollByCards(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollByCards(1);
        }
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-consult-filter") || "all";
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        items.forEach((item) => {
          const cat = item.getAttribute("data-consult-cat");
          const visible = filter === "all" || cat === filter;
          item.classList.toggle("gizli", !visible);
        });

        if (registryTrack) {
          registryTrack.scrollTo({ left: 0, behavior: "instant" });
        }
        updateRegistryScrollUI();
      });
    });

    updateRegistryScrollUI();

    const form = document.getElementById("consultancyBriefForm");
    const companyInput = document.getElementById("consultCompany");
    const contactInput = document.getElementById("consultContact");
    const domainSelect = document.getElementById("consultDomain");
    const scopeInput = document.getElementById("consultScope");
    const copyBriefBtn = document.getElementById("copyConsultBriefBtn");
    const feedbackBox = document.getElementById("consultFormFeedback");
    const gmailBtn = document.getElementById("openGmailBriefBtn");

    dossierRequestBtn?.addEventListener("click", () => {
      const targetDomain = dossierRequestBtn.getAttribute("data-select-domain") || "";
      if (!form) {
        const dest = targetDomain
          ? `iletisim.html?domain=${encodeURIComponent(targetDomain)}#talep`
          : "iletisim.html#talep";
        window.location.href = dest;
        return;
      }
      if (domainSelect && targetDomain) {
        domainSelect.value = targetDomain;
      }
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => companyInput?.focus(), 420);
    });

    function buildBriefText() {
      const rt = getRuntime(currentLang);
      const company = companyInput?.value.trim() || rt.phCompany;
      const contact = contactInput?.value.trim() || rt.phContact;
      const domain = domainSelect?.options?.[domainSelect.selectedIndex]?.textContent?.trim() || domainSelect?.value || rt.defaultDomain;
      const scope = scopeInput?.value.trim() || rt.phScope;

      return [
        rt.briefGreeting,
        "",
        rt.briefIntro,
        "",
        `${rt.briefLabelCompany}: ${company}`,
        `${rt.briefLabelContact}: ${contact}`,
        `${rt.briefLabelDomain}: ${domain}`,
        `${rt.briefLabelScope}: ${scope}`,
        "",
        rt.briefClosing
      ].join("\n");
    }

    copyBriefBtn?.addEventListener("click", async () => {
      const brief = buildBriefText();
      const ok = await copyTextReliable(brief);
      const rt = getRuntime(currentLang);
      showToast(ok ? rt.briefCopied : rt.copyFailed);
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rt = getRuntime(currentLang);
      const company = companyInput?.value.trim() || rt.defaultCompany;
      const domain = domainSelect?.options?.[domainSelect.selectedIndex]?.textContent?.trim() || domainSelect?.value || rt.defaultDomain;
      const subjectRaw = `[${rt.briefSubjectPrefix}] ${company} — ${domain}`;
      const bodyRaw = buildBriefText();

      const subject = encodeURIComponent(subjectRaw);
      const body = encodeURIComponent(bodyRaw);
      const to = "alisamet.ayvaz@samsun.edu.tr";

      if (gmailBtn) {
        gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
      }
      feedbackBox?.classList.remove("d-none");

      showToast(rt.briefPrepared);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  const PROJECTS_DATA = [
    {
      id: 0,
      image: "assets/image/project-green-urban-ai.jpg",
      tr: {
        category: "KENTSEL PLANLAMA",
        period: "2019–2021",
        partner: "SAMSUN BÜYÜKŞEHİR",
        title: "Samsun Ulaşım Ana Planı ve Hat Optimizasyonu",
        shortTitle: "Samsun Ulaşım Ana Planı",
        desc: "Kentin sürdürülebilir ulaşım vizyonunu şekillendiren Samsun Ulaşım Ana Planı, Toplu Taşıma Hat Optimizasyonu, Bisiklet Ana Planı, Otopark Ana Planı ve Akıllı Şehir Trafik Güvenliği projelerinde mühendislik ve proje koordinasyonu.",
        tags: ["Toplu Taşıma Optimizasyonu", "Bisiklet & Otopark Planı", "Akıllı Trafik Güvenliği"],
        highlights: [
          "Kent ölçeğinde toplu taşıma koridorlarının talep-kapasite dengesine göre yeniden kurgulanması",
          "Bafra ve İsmet İnönü Bulvarı kavşaklarında geometrik düzenleme ve trafik akış iyileştirmeleri",
          "Sürdürülebilir bisiklet ağı ve kent içi otopark ana planı teknik koordinasyonu"
        ],
        impact: "Kent genelinde daha akıcı kavşak geometrisi, hat verimliliği ve sürdürülebilir mobilite planlaması"
      },
      en: {
        category: "URBAN PLANNING",
        period: "2019–2021",
        partner: "SAMSUN METROPOLITAN",
        title: "Samsun Transportation Master Plan & Route Optimization",
        shortTitle: "Samsun Mobility Masterplan",
        desc: "Engineering and coordination across the Samsun Transportation Master Plan, Public Transit Route Optimization, Cycling Master Plan, Parking Master Plan, and Smart City Traffic Safety projects.",
        tags: ["Transit Optimization", "Cycling & Parking Plan", "Smart Traffic Safety"],
        highlights: [
          "Restructuring city-wide public transit corridors around demand-capacity equilibrium",
          "Geometric redesign and traffic flow improvements on Bafra and Ismet Inonu Boulevard corridors",
          "Technical coordination of sustainable urban cycling network and parking master plans"
        ],
        impact: "Smoother intersection geometry, higher transit efficiency, and sustainable urban mobility"
      }
    },
    {
      id: 1,
      image: "assets/image/project-curve-lubrication.jpg",
      tr: {
        category: "RAYLI SİSTEMLER MÜHENDİSLİĞİ",
        period: "2014–2025",
        partner: "SAMULAŞ A.Ş.",
        title: "Raylı Sistem Kurp Yağlama ve Hat Bakım Modelleri",
        shortTitle: "Kurp Yağlama & Hat Bakım",
        desc: "SAMULAŞ saha operasyonlarından elde edilen tecrübeyle demiryolu kurplarında ray-tekerlek sürtünmesini azaltmaya yönelik yağlama modelleri, maliyet-fayda analizleri ve kent içi hafif raylı sistem araç/hat bakım protokolleri.",
        tags: ["Maliyet-Fayda Analizi", "Kurp Aşınma Kontrolü", "11. Bakım Kongresi"],
        highlights: [
          "Dar yarıçaplı tramvay kurplarında ray-tekerlek yan aşınmasını azaltan sabit ve araç üstü yağlama analizi",
          "Üstyapı bakım periyotlarının kestirimci saha gözlemleriyle optimize edilmesi",
          "Demiryolu taşıma güvenliği ve gürültü azaltımı odaklı saha uygulama deneyimi"
        ],
        impact: "Ray ve tekerlek ömründe uzama, bakım maliyetlerinde düşüş ve 7/24 kesintisiz hat güvenilirliği"
      },
      en: {
        category: "RAILWAY ENGINEERING",
        period: "2014–2025",
        partner: "SAMULAŞ INC.",
        title: "Railway Curve Lubrication & Track Maintenance Models",
        shortTitle: "Curve Lubrication & Track Care",
        desc: "Curve lubrication deployment models, cost-benefit assessments, and urban light-rail rolling stock and track maintenance protocols grounded in SAMULAŞ field operations.",
        tags: ["Cost-Benefit Analysis", "Curve Wear Control", "11th Maintenance Congress"],
        highlights: [
          "Wayside and on-board lubrication analysis mitigating lateral flange wear in tight tramway curves",
          "Optimization of superstructure inspection intervals using field wear telemetry",
          "Operational experience reducing acoustic squeal noise and enhancing transit safety"
        ],
        impact: "Extended rail and wheel lifespan, reduced maintenance outlay, and 24/7 line reliability"
      }
    },
    {
      id: 2,
      image: "assets/image/consultancy-bottega-codex.jpg",
      tr: {
        category: "YEŞİL İNOVASYON MENTÖRLÜĞÜ",
        period: "2025",
        partner: "TÜBİTAK 1831 · ÜSİMP",
        title: "Sanayide Karbonsuzlaşma ve Yeşil Dönüşüm Mentörlüğü",
        shortTitle: "Sanayide Karbonsuzlaşma",
        desc: "ÜSİMP ve Samsun Üniversitesi TTO koordinasyonunda yürütülen “Karbonsuz Gelecek İçin İlk Adım” ve “İklim Dostu Sanayi” TÜBİTAK 1831 projeleri kapsamında bölge işletmelerine yeşil dönüşüm teknoloji mentörlüğü.",
        tags: ["TÜBİTAK 1831", "Karbon Azaltımı", "ÜSİMP Mentörlüğü"],
        highlights: [
          "Üretim tesislerinde enerji verimliliği ve emisyon azaltımına yönelik teknik yol haritası hazırlanması",
          "Özinan Asansör vb. sanayi kuruluşlarında sürdürülebilir imalat modernizasyonu danışmanlığı",
          "Yeşil dönüşüm finansmanı ve TÜBİTAK proje standartlarına uyumlu teknik dosya kurgusu"
        ],
        impact: "Bölge sanayisinde ölçülebilir karbon ayak izi düşüşü ve uluslararası yeşil mutabakata uyum"
      },
      en: {
        category: "GREEN INNOVATION MENTORSHIP",
        period: "2025",
        partner: "TÜBİTAK 1831 · ÜSİMP",
        title: "Industrial Decarbonization & Green Transition Mentorship",
        shortTitle: "Industrial Decarbonization",
        desc: "Green innovation technology mentorship for regional manufacturers under TÜBİTAK 1831 programs (“First Step Toward a Carbon-Free Future” & “Climate-Friendly Industry”) coordinated with ÜSİMP and Samsun University TTO.",
        tags: ["TÜBİTAK 1831", "Carbon Reduction", "ÜSİMP Mentorship"],
        highlights: [
          "Technical roadmaps for industrial energy efficiency and greenhouse emission reduction",
          "Sustainable manufacturing modernization consultancy for regional partners including Özinan Asansör",
          "Preparation of TÜBİTAK-compliant technical dossiers aligned with green transition finance"
        ],
        impact: "Measurable carbon footprint reduction and alignment with EU Green Deal industrial standards"
      }
    },
    {
      id: 3,
      image: "assets/image/hero-codex-rail.jpg",
      tr: {
        category: "ULUSLARARASI ARAŞTIRMA & YSA",
        period: "2024–2026",
        partner: "EU COST · CA23101",
        title: "BOPALiM Avrupa Hareketlilik Ağı ve YSA Trafik Analitiği",
        shortTitle: "BOPALiM & YSA Trafik Ağı",
        desc: "Avrupa Birliği COST Action CA23101 (BOPALiM) Çalışma Grubu Üyesi olarak yaşam boyu toplumsal hareketlilik araştırmalarına katkı ve Yapay Sinir Ağları (YSA) ile sinyalize olmayan kavşak gecikmelerinin modellenmesi.",
        tags: ["EU COST CA23101", "Yapay Sinir Ağları", "Erişilebilir Mobilite"],
        highlights: [
          "Yaşam boyu erişilebilirlik ve kapsayıcı kentsel hareketlilik alanında uluslararası Avrupa araştırma iş birliği",
          "Sinyalize olmayan hemzemin kavşaklarda veri güdümlü (YSA) araç gecikme tahmin modeli",
          "Ulaştırma altyapısında yapay zekâ destekli karar destek yaklaşımlarının geliştirilmesi"
        ],
        impact: "Avrupa ölçekli akademik entegrasyon ve saha verisine dayalı yüksek doğruluklu trafik gecikme tahmini"
      },
      en: {
        category: "INTERNATIONAL RESEARCH & ANN",
        period: "2024–2026",
        partner: "EU COST · CA23101",
        title: "BOPALiM European Mobility Network & ANN Traffic Analytics",
        shortTitle: "BOPALiM & ANN Traffic Network",
        desc: "Contributing to lifelong community mobility research as an EU COST Action CA23101 (BOPALiM) Working Group Member alongside Artificial Neural Network (ANN) modeling of unsignalized intersection delays.",
        tags: ["EU COST CA23101", "Neural Networks (ANN)", "Accessible Mobility"],
        highlights: [
          "Pan-European collaborative research on lifelong participation and accessible community mobility",
          "Data-driven ANN vehicle delay forecasting model for unsignalized at-grade junctions",
          "Development of AI-assisted decision support methodologies for urban transport infrastructure"
        ],
        impact: "European research integration and high-accuracy field-calibrated traffic delay forecasting"
      }
    },
    {
      id: 4,
      image: "assets/image/project-tto-innovation.jpg",
      tr: {
        category: "ÜNİVERSİTE-SANAYİ İŞ BİRLİĞİ",
        period: "2023–2026",
        partner: "SAMSUN ÜNİV. TTO",
        title: "Teknoloji Transferi, Makine Ar-Ge ve Girişimcilik Ekosistemi",
        shortTitle: "TTO & Sanayi Ar-Ge Girişimleri",
        desc: "Samsun Üniversitesi Teknoloji Transfer Ofisi ve Makine-Metal Teknolojileri Bölüm Başkanlığı koordinasyonunda yürütülen Ar-Ge, Ti-6Al-4V plazma elektrolitik parlatma araştırmaları, öğrenci girişimciliği ve sanayi büyüme projeleri.",
        tags: ["Samsun Üniv. TTO", "Makine & Metal Ar-Ge", "Proje İlerleyişi"],
        highlights: [
          "Üniversite araştırma kapasitesinin bölge sanayisinin üretim, kalite ve büyüme projelerine aktarılması",
          "İleri malzeme yüzey işleme (PEP / Ti-6Al-4V) alanında uluslararası kongre iş birlikleri (METAL 2026)",
          "Öğrenci ve sanayi ekiplere proje kilometre taşı, iş modeli ve Ar-Ge kültürü mentörlüğü"
        ],
        impact: "Bölgesel sanayi firmalarında sürdürülebilir kapasite büyümesi ve katma değerli Ar-Ge proje üretimi"
      },
      en: {
        category: "UNIVERSITY-INDUSTRY COLLABORATION",
        period: "2023–2026",
        partner: "SAMSUN UNIV. TTO",
        title: "Technology Transfer, Machinery R&D & Entrepreneurship Ecosystem",
        shortTitle: "TTO & Industrial R&D Ventures",
        desc: "Coordinating applied R&D, Ti-6Al-4V Plasma Electrolytic Polishing studies, student entrepreneurship, and industrial scaling initiatives across Samsun University TTO and Machinery & Metal Technologies.",
        tags: ["Samsun Univ. TTO", "Machinery & Metal R&D", "Project Governance"],
        highlights: [
          "Channeling university research capacity into regional manufacturing quality and scaling projects",
          "International congress research on advanced Ti-6Al-4V surface engineering (METAL 2026)",
          "Mentoring student and corporate teams on project milestones, business models, and R&D culture"
        ],
        impact: "Sustainable capacity growth and high-value R&D project generation across regional industry"
      }
    }
  ];

  function initProjectsCoverflow() {
    const track = document.getElementById("coverflowTrack");
    const slides = track ? Array.from(track.querySelectorAll(".vitrin-slayt")) : [];
    const detailBar = document.getElementById("cfDetailBar");
    const detailMeta = document.getElementById("cfDetailMeta");
    const detailTitle = document.getElementById("cfDetailTitle");
    const detailPartner = document.getElementById("cfDetailPartner");
    const detailDesc = document.getElementById("cfDetailDesc");
    const detailTags = document.getElementById("cfDetailTags");
    const openDetailBtn = document.getElementById("cfOpenDetailBtn");
    const dots = Array.from(document.querySelectorAll("#cfDots .vitrin-nokta"));
    const counter = document.getElementById("cfCounter");
    const prevBtn = document.getElementById("cfPrevBtn");
    const nextBtn = document.getElementById("cfNextBtn");
    const mobilePrevBtn = document.getElementById("cfMobilePrevBtn");
    const mobileNextBtn = document.getElementById("cfMobileNextBtn");
    const stageEl = document.getElementById("projectsCoverflow");

    const modalEl = document.getElementById("projectDossierModal");
    const bsModal = modalEl && window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;
    const consultLink = document.getElementById("cfModalConsultLink");

    if (!slides.length) return;

    const total = slides.length;
    let activeIdx = 0;
    let autoTimer = null;

    function getCircularOffset(index, center) {
      let diff = index - center;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      return diff;
    }

    function getProjLocalized(idx) {
      const base = PROJECTS_DATA[idx];
      if (!base) return null;
      const pack = getPack(currentLang);
      const custom = pack && pack.projects && pack.projects[idx];
      return {
        image: base.image,
        ...(custom || base[currentLang === "tr" ? "tr" : "en"])
      };
    }

    function openProjectModal(proj) {
      if (!proj || !modalEl) return;
      const modalImg = document.getElementById("cfModalImg");
      const modalPartner = document.getElementById("cfModalPartner");
      const modalMeta = document.getElementById("cfModalMeta");
      const modalTitle = document.getElementById("cfModalTitle");
      const modalDesc = document.getElementById("cfModalDesc");
      const modalHighlights = document.getElementById("cfModalHighlights");
      const modalImpact = document.getElementById("cfModalImpact");
      const modalTags = document.getElementById("cfModalTags");

      if (modalImg) {
        modalImg.src = proj.image;
        modalImg.alt = proj.title;
      }
      if (modalPartner) modalPartner.textContent = proj.partner;
      if (modalMeta) modalMeta.textContent = `${proj.category} · ${proj.period}`;
      if (modalTitle) modalTitle.textContent = proj.title;
      if (modalDesc) modalDesc.textContent = proj.desc;
      if (modalHighlights) {
        modalHighlights.innerHTML = proj.highlights
          .map((item) => `<li><i class="bi bi-check2-circle zumrut-yazi me-2"></i>${item}</li>`)
          .join("");
      }
      if (modalImpact) modalImpact.textContent = proj.impact;
      if (modalTags) {
        modalTags.innerHTML = proj.tags.map((t) => `<span class="ozellik-etiket">${t}</span>`).join("");
      }
      bsModal?.show();
    }

    function renderSlideCaptions() {
      slides.forEach((slide, i) => {
        const proj = getProjLocalized(i);
        if (!proj) return;
        const tagEl = slide.querySelector(".vitrin-slayt-etiket");
        const capEl = slide.querySelector(".vitrin-slayt-baslik");
        if (tagEl) tagEl.textContent = `${proj.category} · ${proj.period}`;
        if (capEl) capEl.textContent = proj.shortTitle;
      });
    }

    function renderCoverflow(nextIdx, animateDetail = true) {
      activeIdx = ((nextIdx % total) + total) % total;

      slides.forEach((slide, i) => {
        const pos = getCircularOffset(i, activeIdx);
        slide.setAttribute("data-pos", String(pos));
        slide.setAttribute("aria-current", pos === 0 ? "true" : "false");
      });

      dots.forEach((dot, i) => {
        const isActive = i === activeIdx;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      if (counter) {
        counter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }

      const proj = getProjLocalized(activeIdx);
      if (!proj) return;

      const applyDetails = () => {
        if (detailMeta) detailMeta.textContent = `${proj.category} · ${proj.period}`;
        if (detailTitle) detailTitle.textContent = proj.title;
        if (detailPartner) detailPartner.textContent = proj.partner;
        if (detailDesc) detailDesc.textContent = proj.desc;
        if (detailTags) {
          detailTags.innerHTML = proj.tags.map((tag) => `<span class="ozellik-etiket">${tag}</span>`).join("");
        }
      };

      if (animateDetail && detailBar) {
        detailBar.classList.add("degisiyor");
        setTimeout(() => {
          applyDetails();
          detailBar.classList.remove("degisiyor");
        }, 160);
      } else {
        applyDetails();
      }
    }

    function goNext() {
      renderCoverflow(activeIdx + 1);
    }

    function goPrev() {
      renderCoverflow(activeIdx - 1);
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      autoTimer = window.setInterval(goNext, 6500);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    slides.forEach((slide, idx) => {
      slide.addEventListener("click", () => {
        stopAutoPlay();
        if (idx === activeIdx) {
          openProjectModal(getProjLocalized(activeIdx));
        } else {
          renderCoverflow(idx);
        }
      });

      slide.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          stopAutoPlay();
          if (idx === activeIdx) {
            openProjectModal(getProjLocalized(activeIdx));
          } else {
            renderCoverflow(idx);
          }
        }
      });
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        stopAutoPlay();
        renderCoverflow(idx);
      });
    });

    prevBtn?.addEventListener("click", () => {
      stopAutoPlay();
      goPrev();
    });

    nextBtn?.addEventListener("click", () => {
      stopAutoPlay();
      goNext();
    });

    mobilePrevBtn?.addEventListener("click", () => {
      stopAutoPlay();
      goPrev();
    });

    mobileNextBtn?.addEventListener("click", () => {
      stopAutoPlay();
      goNext();
    });

    openDetailBtn?.addEventListener("click", () => {
      stopAutoPlay();
      openProjectModal(getProjLocalized(activeIdx));
    });

    consultLink?.addEventListener("click", () => {
      bsModal?.hide();
    });

    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopAutoPlay();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stopAutoPlay();
        goNext();
      }
    });

    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
        stopAutoPlay();
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0]?.clientX || 0;
        const delta = touchEndX - touchStartX;
        if (Math.abs(delta) > 42) {
          if (delta < 0) goNext();
          else goPrev();
        }
      },
      { passive: true }
    );

    stageEl?.addEventListener("mouseenter", stopAutoPlay);
    stageEl?.addEventListener("mouseleave", startAutoPlay);
    modalEl?.addEventListener("show.bs.modal", stopAutoPlay);
    modalEl?.addEventListener("hidden.bs.modal", startAutoPlay);

    onLangChangeCallbacks.push(() => {
      renderSlideCaptions();
      renderCoverflow(activeIdx, false);
    });

    renderSlideCaptions();
    renderCoverflow(0, false);
    startAutoPlay();
  }

  function initHeroLiveClock() {
    const timeEl = document.getElementById("heroLiveTime");
    if (!timeEl) return;

    function updateClock() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("tr-TR", {
          timeZone: "Europe/Istanbul",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(now);
        timeEl.textContent = formatted;
      } catch {

      }
    }

    updateClock();
    window.setInterval(updateClock, 30000);
  }

  function initHeroSignatureWrite() {
    const svg = document.getElementById("heroSignatureSvg");
    if (!svg) return { play: () => {} };

    const sigGroup = document.getElementById("heroSigGroup");
    const revealRect = document.getElementById("heroSigRevealRect");
    const revealEdge = document.getElementById("heroSigRevealEdge");
    const textAna = svg.querySelector(".imza-yazi-ana");
    const flourish = document.getElementById("heroSigFlourish");
    const nibDot = document.getElementById("heroSigNib");
    const nibHalo = document.getElementById("heroSigNibHalo");
    if (!revealRect || !textAna) return { play: () => {} };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let flourishLen = 900;
    try {
      if (flourish && typeof flourish.getTotalLength === "function") {
        flourishLen = flourish.getTotalLength();
      }
    } catch {

    }

    if (flourish) {
      flourish.style.strokeDasharray = `${flourishLen}`;
      flourish.style.strokeDashoffset = prefersReducedMotion ? "0" : `${flourishLen}`;
    }

    let box = { x: 80, y: 80, width: 1280, height: 260 };
    let startX = 50;
    let endX = 1390;

    function fitSignatureText() {
      try {
        if (sigGroup) sigGroup.removeAttribute("transform");
        let bbox = textAna.getBBox();
        const maxSigWidth = 1180;
        if (bbox.width > maxSigWidth && sigGroup) {
          const scale = maxSigWidth / bbox.width;
          sigGroup.setAttribute("transform", `translate(720 0) scale(${scale.toFixed(4)}) translate(-720 0)`);
          bbox = textAna.getBBox();
          const scaledWidth = bbox.width * scale;
          const scaledX = 720 + (bbox.x - 720) * scale;
          const scaledY = bbox.y * scale;
          const scaledH = bbox.height * scale;
          box = { x: scaledX, y: scaledY, width: scaledWidth, height: scaledH };
        } else if (bbox.width > 0) {
          box = { x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height };
        }
      } catch {

      }
      startX = box.x - 50;
      endX = box.x + box.width + 50;
    }

    const fontWait = (document.fonts && typeof document.fonts.load === "function")
      ? Promise.race([
          document.fonts.load('250px "Great Vibes"'),
          new Promise((resolve) => window.setTimeout(resolve, 1500))
        ])
      : Promise.resolve();

    const fitReady = fontWait.then(() => {
      fitSignatureText();
    });

    if (prefersReducedMotion) {
      fitReady.then(() => {
        revealRect.setAttribute("x", "0");
        revealRect.setAttribute("width", "1440");
        if (revealEdge) revealEdge.setAttribute("opacity", "0");
        if (flourish) flourish.style.strokeDashoffset = "0";
        svg.classList.add("cizildi");
      });
      return { play: () => {} };
    }

    revealRect.setAttribute("x", `${startX}`);
    revealRect.setAttribute("width", "0");
    if (revealEdge) {
      revealEdge.setAttribute("x", `${startX}`);
      revealEdge.setAttribute("opacity", "0");
    }

    let hasPlayed = false;

    function easeInOutSine(t) {
      return -(Math.cos(Math.PI * t) - 1) / 2;
    }

    function play() {
      if (hasPlayed) return;
      hasPlayed = true;

      fitReady.then(() => {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            const writeDuration = 2800;
            const flourishDuration = 800;
            const span = Math.max(endX - startX, 100);
            const baseY = box.y + box.height * 0.55;
            const ampY = box.height * 0.18;

            revealRect.setAttribute("x", `${startX.toFixed(1)}`);
            revealRect.setAttribute("width", "0");
            if (revealEdge) {
              revealEdge.setAttribute("x", `${startX.toFixed(1)}`);
              revealEdge.setAttribute("opacity", "1");
            }

            const startTime = performance.now();
            svg.classList.add("yaziliyor");

            function frame(now) {
              const elapsed = now - startTime;

              if (elapsed <= writeDuration) {
                const raw = Math.min(Math.max(elapsed / writeDuration, 0), 1);
                const eased = easeInOutSine(raw);
                const width = span * eased;
                const penX = startX + width;
                const penY = baseY + Math.sin(raw * Math.PI * 16) * ampY;

                revealRect.setAttribute("width", width.toFixed(1));
                if (revealEdge) revealEdge.setAttribute("x", penX.toFixed(1));
                if (nibDot) {
                  nibDot.setAttribute("cx", penX.toFixed(1));
                  nibDot.setAttribute("cy", penY.toFixed(1));
                }
                if (nibHalo) {
                  nibHalo.setAttribute("cx", penX.toFixed(1));
                  nibHalo.setAttribute("cy", penY.toFixed(1));
                }
                window.requestAnimationFrame(frame);
                return;
              }

              revealRect.setAttribute("width", span.toFixed(1));
              if (revealEdge) revealEdge.setAttribute("opacity", "0");

              const fElapsed = elapsed - writeDuration;
              if (flourish && fElapsed < flourishDuration) {
                const rawF = Math.min(Math.max(fElapsed / flourishDuration, 0), 1);
                const easedF = easeInOutSine(rawF);
                flourish.style.strokeDashoffset = `${(flourishLen * (1 - easedF)).toFixed(2)}`;
                try {
                  const pt = flourish.getPointAtLength(easedF * flourishLen);
                  if (nibDot) {
                    nibDot.setAttribute("cx", pt.x.toFixed(1));
                    nibDot.setAttribute("cy", pt.y.toFixed(1));
                  }
                  if (nibHalo) {
                    nibHalo.setAttribute("cx", pt.x.toFixed(1));
                    nibHalo.setAttribute("cy", pt.y.toFixed(1));
                  }
                } catch {

                }
                window.requestAnimationFrame(frame);
                return;
              }

              if (flourish) flourish.style.strokeDashoffset = "0";
              revealRect.setAttribute("x", "0");
              revealRect.setAttribute("width", "1440");
              svg.classList.remove("yaziliyor");
              svg.classList.add("cizildi");
            }

            window.requestAnimationFrame(frame);
          }, 90);
        });
      });
    }

    return { play };
  }

  document.addEventListener("DOMContentLoaded", () => {
    initInteractiveControls();
    initVitruvianCanvas();
    initCursorAndTelemetry();
    initHeroLiveClock();
    const heroSigCtrl = initHeroSignatureWrite();
    initScrollNavigationAndReveals();
    initAboutSchematic();
    initStackingStations();
    initConsultancyHub();
    initProjectsCoverflow();
    initCodexBookArchive();
    initPreloader(() => {
      initMetricsCounters();
      heroSigCtrl?.play();
    });
  });
})();
