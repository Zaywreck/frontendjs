// Single source of truth for the portfolio content.
// Any text field can be a plain string (same in both languages)
// or an object: { en: "...", tr: "..." }.

export const profile = {
  name: "Mert Gülle",
  role: {
    en: "IT Network & Technology Project Manager | AI Software Engineer",
    tr: "BT Ağ ve Teknoloji Proje Yöneticisi | Yapay Zekâ Yazılım Mühendisi",
  },
  location: { en: "Ankara, Türkiye", tr: "Ankara, Türkiye" },
  email: "mgulle35@gmail.com",
  cv: "/cv/Mert_Gulle_CV.pdf",
  photo: "/profile.jpg",
  currently: {
    en: "Solution Development Assistant Expert at Türk Telekom · M.Sc. in Computer Science at Gazi University",
    tr: "Türk Telekom'da Çözüm Geliştirme Uzman Yardımcısı · Gazi Üniversitesi'nde Bilgisayar Bilimleri Yüksek Lisansı",
  },
  intro: {
    en: "At Türk Telekom I work where software meets network infrastructure: GIS, data integration and automation, alongside project and product management across Wi-Fi, fiber and network topology design, including the nationwide Smart Prisons Project (ACEP). In parallel, my M.Sc. research at Gazi University focuses on graph neural networks, neural architecture search and AI-based cybersecurity, built in Python and PyTorch with rigorous, leakage-audited evaluation.",
    tr: "Türk Telekom'da yazılım ile ağ altyapısının kesiştiği noktada çalışıyorum: CBS (GIS), veri entegrasyonu ve otomasyonun yanında Wi-Fi, fiber ve ağ topolojisi tasarımında proje ve ürün yönetimi yürütüyorum; ülke çapındaki Akıllı Cezaevleri Projesi (ACEP) de bunlardan biri. Paralelde Gazi Üniversitesi'ndeki yüksek lisans araştırmam graf sinir ağları, nöral mimari arama ve yapay zekâ tabanlı siber güvenlik üzerine; Python ve PyTorch ile, sızıntıya karşı denetlenmiş titiz bir değerlendirmeyle çalışıyorum.",
  },
  socials: {
    github: "https://github.com/Zaywreck",
    linkedin: "https://www.linkedin.com/in/mertgulle/",
    kaggle: "https://www.kaggle.com/zaywreck",
  },
};

export const stats = [
  { value: "1.5+", label: { en: "years at Türk Telekom", tr: "yıl Türk Telekom deneyimi" } },
  { value: "2", label: { en: "research papers in preparation", tr: "hazırlanan araştırma makalesi" } },
  { value: "4", label: { en: "TEKNOFEST categories, finalist in several", tr: "TEKNOFEST kategorisi, birçoğunda finalist" } },
  { value: "4.00", label: { en: "M.Sc. GPA", tr: "Yüksek lisans GNO" } },
];

export const experience = [
  {
    company: "Türk Telekom",
    location: { en: "Ankara, Türkiye", tr: "Ankara" },
    roles: [
      {
        title: { en: "Solution Development Assistant Expert", tr: "Çözüm Geliştirme Uzman Yardımcısı" },
        period: { start: "2025-08", end: null },
        bullets: [
          {
            en: "Contribute to project and product management across communication technologies, Wi-Fi infrastructure, fiber networks and network topology design.",
            tr: "Haberleşme teknolojileri, Wi-Fi altyapısı, fiber ağlar ve ağ topolojisi tasarımı alanlarında proje ve ürün yönetimine katkı sağlıyorum.",
          },
          {
            en: "ACEP – Integration of Smart Technologies into Prisons: on this nationwide, large-scale project I work on issue tracking and resolution, data and system integrations, infrastructure expansion, testing and the onboarding of new products and technologies.",
            tr: "ACEP – Akıllı Teknolojilerin Cezaevlerine Entegrasyonu: ülke çapındaki bu büyük ölçekli projede sorun takibi ve çözümü, veri ve sistem entegrasyonları, altyapı genişletme, test süreçleri ve yeni ürün/teknolojilerin devreye alınmasında görev alıyorum.",
          },
          {
            en: "Coordinate technical and business stakeholders to translate operational requirements into scalable solutions.",
            tr: "Operasyonel gereksinimleri ölçeklenebilir çözümlere dönüştürmek için teknik ve iş paydaşları arasında koordinasyon sağlıyorum.",
          },
          {
            en: "Develop and maintain GIS-based solutions, data analysis workflows and automation systems that support operational processes.",
            tr: "Operasyonel süreçleri destekleyen CBS (GIS) tabanlı çözümler, veri analizi iş akışları ve otomasyon sistemleri geliştiriyor ve sürdürüyorum.",
          },
          {
            en: "Support the design, testing, integration and deployment of new products, with hands-on work in network infrastructure management, technical testing and process improvement.",
            tr: "Yeni ürünlerin tasarım, test, entegrasyon ve devreye alınmasını destekliyor; ağ altyapısı yönetimi, teknik testler ve süreç iyileştirme konularında uygulamalı çalışıyorum.",
          },
        ],
        tags: ["Project Management", "Product Management", "Network Topology", "Wi-Fi & Fiber", "GIS", "Automation"],
      },
      {
        title: {
          en: "Long-Term Intern — Resource Planning & Management",
          tr: "Uzun Dönem Stajyer — Kaynak Planlama ve Yönetimi",
        },
        period: { start: "2025-03", end: "2025-07" },
        bullets: [
          {
            en: "Worked on resource planning and management processes; helped organize internal workflows, optimize allocation strategies and improve project timelines.",
            tr: "Kaynak planlama ve yönetimi süreçlerinde çalıştım; iç iş akışlarının düzenlenmesine, tahsis stratejilerinin iyileştirilmesine ve proje takvimlerinin geliştirilmesine katkı sağladım.",
          },
        ],
      },
      {
        title: { en: "Full-Stack Developer Intern", tr: "Full-Stack Geliştirici Stajyer" },
        period: { start: "2024-07", end: "2024-09" },
        bullets: [
          {
            en: "Built a full-stack inventory management system with React, Next.js, Python, FastAPI and MySQL; developed responsive interfaces and REST APIs during a 30-workday internship.",
            tr: "30 iş günlük stajımda React, Next.js, Python, FastAPI ve MySQL ile full-stack bir envanter yönetim sistemi geliştirdim; duyarlı arayüzler ve REST API'ler yazdım.",
          },
        ],
        tags: ["React", "Next.js", "FastAPI", "MySQL"],
        links: [
          { label: "Frontend", href: "https://github.com/Zaywreck/frontend" },
          { label: "Backend", href: "https://github.com/Zaywreck/backend" },
        ],
      },
    ],
  },
  {
    company: { en: "Adapha AI R&D & Software Inc.", tr: "Adapha Yapay Zekâ Ar-Ge ve Yazılım A.Ş." },
    location: { en: "Samsun, Türkiye", tr: "Samsun" },
    roles: [
      {
        title: { en: "Mobile Developer Intern", tr: "Mobil Geliştirici Stajyer" },
        period: { start: "2023-07", end: "2023-08" },
        bullets: [
          {
            en: "Developed a mobile application for Multiple Sclerosis (MS) patients with Flutter and Firebase, delivered production-ready for Google Play and the App Store.",
            tr: "Multipl Skleroz (MS) hastaları için Flutter ve Firebase ile bir mobil uygulama geliştirdim; uygulama Google Play ve App Store yayınına hazır hale getirildi.",
          },
        ],
        tags: ["Flutter", "Firebase"],
      },
    ],
  },
  {
    company: { en: "İkarus S7 — TEKNOFEST Combat UAV Team", tr: "İkarus S7 — TEKNOFEST Savaşan İHA Takımı" },
    location: { en: "Samsun, Türkiye", tr: "Samsun" },
    roles: [
      {
        title: { en: "AI Software Developer", tr: "Yapay Zekâ Yazılım Geliştirici" },
        period: { start: "2022-09", end: "2023-05" },
        bullets: [
          {
            en: "Prepared datasets and trained YOLOv5 models for real-time UAV detection and tracking, contributing to the team reaching the TEKNOFEST finals.",
            tr: "Gerçek zamanlı İHA tespiti ve takibi için veri setleri hazırladım ve YOLOv5 modelleri eğittim; takımın TEKNOFEST finaline kalmasına katkı sağladım.",
          },
        ],
        tags: ["Python", "YOLOv5", "Computer Vision"],
      },
    ],
  },
  {
    company: "CUBICL",
    location: { en: "Ankara, Türkiye", tr: "Ankara" },
    roles: [
      {
        title: { en: "Mobile Developer Intern (Volunteer)", tr: "Mobil Geliştirici Stajyer (Gönüllü)" },
        period: { start: "2022-02", end: "2022-05" },
        bullets: [
          {
            en: "Learned React Native and solved mobile-related issues as part of the development team of a large-scale project, working in a real-world agile team.",
            tr: "Büyük ölçekli bir projenin geliştirme ekibinde React Native öğrenerek mobil sorunlara çözümler geliştirdim; gerçek bir çevik (agile) ekipte çalışma deneyimi kazandım.",
          },
        ],
        tags: ["React Native", "Agile"],
      },
    ],
  },
  {
    company: "Ecom Switzerland",
    location: { en: "Remote", tr: "Uzaktan" },
    roles: [
      {
        title: { en: "Freelance Web Designer & Product Manager", tr: "Serbest Web Tasarımcı ve Ürün Yöneticisi" },
        period: { start: "2021-09", end: "2022-09" },
        bullets: [
          {
            en: "Designed and managed e-commerce websites for clients, improving the user experience and visual design of digital products.",
            tr: "Müşteriler için e-ticaret siteleri tasarlayıp yönettim; dijital ürünlerin kullanıcı deneyimini ve görsel tasarımını iyileştirdim.",
          },
        ],
        tags: ["Product Management", "Web Design", "E-commerce"],
      },
    ],
  },
];

export const research = [
  {
    title: {
      en: "Neural Architecture Search for Network Intrusion Detection",
      tr: "Ağ Saldırı Tespiti için Nöral Mimari Arama",
    },
    status: { en: "Paper in preparation", tr: "Makale hazırlanıyor" },
    summary: {
      en: "A controlled study testing whether GNN and FAISS-retrieval hybrids found via Optuna-based NAS outperform tuned tree ensembles (XGBoost, LightGBM, Random Forest) on CIC-IDS2017, CIC-IDS2018, UNSW-NB15 and CICIoT2023.",
      tr: "Optuna tabanlı NAS ile bulunan GNN ve FAISS-retrieval hibritlerinin, ayarlanmış ağaç topluluklarını (XGBoost, LightGBM, Random Forest) CIC-IDS2017, CIC-IDS2018, UNSW-NB15 ve CICIoT2023 üzerinde geçip geçmediğini test eden kontrollü bir çalışma.",
    },
    points: [
      {
        en: "Leakage-audited pipeline with multi-seed evaluation, bootstrap confidence intervals, ablations and grouped, temporal and leave-one-host-out splits.",
        tr: "Çoklu tohum değerlendirmesi, bootstrap güven aralıkları, ablasyonlar ve gruplu, zamansal ve leave-one-host-out ayrımlarıyla sızıntıya karşı denetlenmiş bir pipeline.",
      },
      {
        en: "Finding: hybrids match trees on binary detection but trail on fine-grained multi-class classification.",
        tr: "Bulgu: hibritler ikili tespitte ağaç modelleriyle başa baş, ince taneli çok sınıflı sınıflandırmada ise geride.",
      },
    ],
    tags: ["PyTorch", "PyTorch Geometric", "FAISS", "Optuna", "GNN"],
  },
  {
    title: {
      en: "Hybrid AI Model for Emergency Department Triage Prioritization",
      tr: "Acil Servis Triyaj Önceliklendirmesi için Hibrit Yapay Zekâ Modeli",
    },
    status: { en: "Paper in preparation", tr: "Makale hazırlanıyor" },
    summary: {
      en: "Combining a transformer-based NLP branch (BioBERT) and a CNN branch with a type-2 fuzzy logic decision layer on the MIMIC-IV-ED dataset; the best branch variants are selected through ablation.",
      tr: "MIMIC-IV-ED veri seti üzerinde transformer tabanlı bir NLP kolu (BioBERT) ile bir CNN kolunu tip-2 bulanık mantık karar katmanında birleştiren model; en iyi kol varyantları ablasyonla seçiliyor.",
    },
    tags: ["PyTorch", "BioBERT", "CNN", "Type-2 Fuzzy Logic"],
  },
];

export const projects = [
  {
    title: {
      en: "Semantic Retrieval & Recommendation over 3.6M Reviews",
      tr: "3.6M Yorum Üzerinde Anlamsal Arama ve Öneri Sistemi",
    },
    description: {
      en: "Encoded 3.6M product reviews with sentence-transformers, indexed them in FAISS and retrieved the most relevant reviews for free-text queries. Sentiment classifiers reached 91.95% (Logistic Regression) and 87.64% (Random Forest) accuracy on 360K validation samples, served via FastAPI and React.",
      tr: "3.6M ürün yorumunu sentence-transformers ile vektörleştirip FAISS'te indeksledim ve serbest metin sorgularına en ilgili yorumları getiren bir sistem kurdum. Duygu sınıflandırıcıları 360K doğrulama örneğinde %91,95 (Lojistik Regresyon) ve %87,64 (Random Forest) doğruluğa ulaştı; sonuçlar FastAPI ve React ile sunuldu.",
    },
    tags: ["Sentence-Transformers", "FAISS", "FastAPI", "React"],
    links: [{ label: "Kaggle", href: "https://www.kaggle.com/code/zaywreck/faiss-classificafition-reviews" }],
    featured: true,
  },
  {
    title: { en: "Oral Cancer Detection App (TÜSEB)", tr: "Ağız Kanseri Tespit Uygulaması (TÜSEB)" },
    description: {
      en: "An AI-based system that detects oral cancer from histopathological and standard images, delivered on mobile and web platforms.",
      tr: "Histopatolojik ve standart görüntülerden ağız kanserini tespit eden, mobil ve web platformlarında sunulan yapay zekâ tabanlı sistem.",
    },
    tags: ["Deep Learning", "Computer Vision", "Mobile", "Web"],
    links: [{ label: "GitHub", href: "https://github.com/Zaywreck/MouthCancerDetectionApp" }],
    featured: true,
  },
  {
    title: { en: "UAV Detection and Tracking", tr: "İHA Tespiti ve Takibi" },
    description: {
      en: "Real-time detection and tracking of unmanned aerial vehicles for the İkarus S7 Combat UAV team — TEKNOFEST finalist.",
      tr: "İkarus S7 Savaşan İHA takımı için insansız hava araçlarının gerçek zamanlı tespiti ve takibi — TEKNOFEST finalisti.",
    },
    tags: ["Python", "YOLOv5"],
    links: [{ label: "GitHub", href: "https://github.com/Zaywreck/ikarusS7" }],
    badge: { en: "TEKNOFEST Finalist", tr: "TEKNOFEST Finalisti" },
    featured: true,
  },
  {
    title: {
      en: "Medicine Tracking & Stock Management for Hospitals",
      tr: "Hastaneler için İlaç Takip ve Stok Yönetim Sistemi",
    },
    description: {
      en: "TÜBİTAK 2209 research project for tracking and managing medical stock in hospitals.",
      tr: "Hastanelerde ilaç stoklarının takibi ve yönetimi için TÜBİTAK 2209 araştırma projesi.",
    },
    tags: ["TÜBİTAK 2209"],
    links: [],
    featured: true,
  },
  {
    title: { en: "Barcode-Based Stock Management System", tr: "Barkodlu Stok Yönetim Sistemi" },
    description: {
      en: "Inventory management with barcode scanning, in active use by two users.",
      tr: "Barkod okutmalı envanter yönetim sistemi; iki aktif kullanıcı tarafından kullanılıyor.",
    },
    tags: ["Inventory", "Barcode"],
    links: [{ label: "GitHub", href: "https://github.com/Zaywreck/Stock_System_With_Barcode_Scanner" }],
  },
  {
    title: { en: "Inventory Management System", tr: "Envanter Yönetim Sistemi" },
    description: {
      en: "Full-stack internship project at Türk Telekom.",
      tr: "Türk Telekom'daki stajımda geliştirdiğim full-stack proje.",
    },
    tags: ["Next.js", "FastAPI", "MySQL"],
    links: [
      { label: "Frontend", href: "https://github.com/Zaywreck/frontend" },
      { label: "Backend", href: "https://github.com/Zaywreck/backend" },
    ],
  },
  {
    title: { en: "MS Patient Companion App", tr: "MS Hastaları için Mobil Uygulama" },
    description: {
      en: "Flutter + Firebase app built during my internship at Adapha AI.",
      tr: "Adapha AI stajımda Flutter + Firebase ile geliştirilen uygulama.",
    },
    tags: ["Flutter", "Firebase"],
    links: [],
  },
  {
    title: { en: "Air Guitar with Webcam", tr: "Web Kamerasıyla Hava Gitarı" },
    description: {
      en: "Play a virtual guitar with hand gestures tracked from a webcam.",
      tr: "Web kamerasından takip edilen el hareketleriyle sanal gitar çalma.",
    },
    tags: ["MediaPipe", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/Zaywreck/Hand_Guitar_with_Mediapipe" }],
  },
];

export const skills = [
  {
    group: { en: "AI / Machine Learning", tr: "Yapay Zekâ / Makine Öğrenmesi" },
    items: [
      "PyTorch", "PyTorch Geometric", "Optuna", "XGBoost", "LightGBM", "Transformers", "BERT / BioBERT",
      "GNN", "CNN / ResNet", "RNN / LSTM", "GAN / VAE", "Deep RL (DDQN, DDPG)", "Neural Architecture Search",
    ],
  },
  {
    group: { en: "NLP & Information Retrieval", tr: "NLP ve Bilgi Erişimi" },
    items: [
      "Sentence-Transformers", "Text Embeddings", "Semantic Search", "FAISS", "Recommendation Systems",
      "Sentiment Classification",
    ],
  },
  {
    group: { en: "Computer Vision", tr: "Bilgisayarlı Görü" },
    items: ["Image Classification", "Segmentation", "Object Detection", "YOLOv5", "MediaPipe"],
  },
  {
    group: { en: "Software", tr: "Yazılım" },
    items: [
      "Python", "JavaScript", "SQL", "FastAPI", ".NET", "REST APIs", "React", "Next.js", "React Native",
      "Flutter", "MySQL", "Oracle", "Firebase", "Git",
    ],
  },
  {
    group: { en: "Data & Infrastructure", tr: "Veri ve Altyapı" },
    items: [
      "GIS", "Data Analysis", "Data Integration", "Process Automation", "Network Topology Design",
      "Wi-Fi & Fiber Infrastructure",
    ],
  },
  {
    group: { en: "Methods", tr: "Yöntemler" },
    items: ["Agile", "ITIL", "Project Management", "Product Management", "Requirements Analysis", "Risk Analysis"],
  },
];

export const education = [
  {
    school: { en: "Gazi University", tr: "Gazi Üniversitesi" },
    degree: { en: "M.Sc. in Computer Science", tr: "Bilgisayar Bilimleri Yüksek Lisans" },
    detail: { en: "GPA 4.00 / 4.00", tr: "GNO 4.00 / 4.00" },
    period: { start: "2026-02", end: null },
    location: "Ankara",
    note: {
      en: "Research: graph neural networks, neural architecture search, AI-based IoT and Android security.",
      tr: "Araştırma: graf sinir ağları, nöral mimari arama, yapay zekâ tabanlı IoT ve Android güvenliği.",
    },
  },
  {
    school: { en: "Samsun University", tr: "Samsun Üniversitesi" },
    degree: { en: "B.Sc. in Software Engineering", tr: "Yazılım Mühendisliği Lisans" },
    detail: { en: "GPA 3.32 / 4.00", tr: "GNO 3.32 / 4.00" },
    period: { start: "2021-09", end: "2025" },
    location: "Samsun",
  },
  {
    school: { en: "Częstochowa University of Technology", tr: "Częstochowa Teknoloji Üniversitesi" },
    degree: { en: "Erasmus+ Exchange Student", tr: "Erasmus+ Değişim Öğrencisi" },
    period: { start: "2024-10", end: "2025-02" },
    location: { en: "Częstochowa, Poland", tr: "Częstochowa, Polonya" },
  },
];

export const leadership = [
  {
    title: { en: "Software and Innovation Community", tr: "Yazılım ve İnovasyon Topluluğu" },
    role: {
      en: "Founder & President → Chair of the Supervisory Board",
      tr: "Kurucu ve Başkan → Denetim Kurulu Başkanı",
    },
    period: { start: "2024-01", end: null },
    text: {
      en: "Founded a student club that mentors 1st- and 2nd-year students for TEKNOFEST and TÜBİTAK projects; led software development and AI workshops and organized technical and social events.",
      tr: "1. ve 2. sınıf öğrencilerine TEKNOFEST ve TÜBİTAK projelerinde mentorluk yapan bir öğrenci topluluğu kurdum; yazılım geliştirme ve yapay zekâ atölyeleri yürüttüm, teknik ve sosyal etkinlikler düzenledim.",
    },
  },
  {
    title: { en: "TEKNOFEST", tr: "TEKNOFEST" },
    role: { en: "Finalist in multiple categories", tr: "Birden fazla kategoride finalist" },
    text: {
      en: "Competed in AI in Transportation, AI in Healthcare, Agricultural Technologies and Combat UAV.",
      tr: "Ulaşımda Yapay Zekâ, Sağlıkta Yapay Zekâ, Tarım Teknolojileri ve Savaşan İHA kategorilerinde yarıştım.",
    },
  },
];

export const languages = [
  { name: { en: "Turkish", tr: "Türkçe" }, level: { en: "Native", tr: "Ana dil" } },
  { name: { en: "English", tr: "İngilizce" }, level: { en: "Advanced (C1)", tr: "İleri (C1)" } },
];
