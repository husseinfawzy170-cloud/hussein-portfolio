(function () {
  const PROFILE_TITLES = [
    ["01 — نبذة عن SMST TRADING", "01 — About SMST TRADING", "ربط الموارد النباتية المصرية بالصناعات العالمية — الصفحة الافتتاحية للعرض التعريفي.", "Connecting Egyptian Botanical Resources with Global Industries."],
    ["02 — مجالات العمل الأربعة", "02 — More Than an Essential Oils Supplier", "استعراض محاور التوريد، الدعم الفني، البحث والتطوير، والتصدير الدولي.", "Operating across sourcing, technical support, R&D, and global export."],
    ["03 — محفظة الزيوت العطرية المختارة", "03 — Selected Egyptian Essential Oils", "تقسيم الزيوت العطرية الزهرية والعشبية والنعناع والبهارات والبذور.", "Floral, herbal, mint, seed, and spice essential oil portfolio."],
    ["04 — الزيوت والمستخلصات الزهرية", "04 — Nature's Finest Floral Ingredients", "زيت العتر، الكاموميل الأزرق والألماني، الياسمين، والآذريون.", "Geranium, Blue & German Chamomile, Jasmine Absolute, and Calendula."],
    ["05 — الأعشاب وزيوت النعناع", "05 — Herbal & Mint Oils", "الريحان، البردقوش، الروزماري، الزعتر، النعناع الفلفلي، والشبت.", "Basil, Marjoram, Rosemary, Thyme, Peppermint, Spearmint, and Dill Weed."],
    ["06 — زيوت البذور والتوابل", "06 — Seed & Spice Oils", "زيت الكزبرة، الكمون، الشمر، اليانسون، الكراوية، وحبة البركة.", "Coriander, Cumin, Fennel, Anise, Caraway, and Black Seed Oils."],
    ["07 — التطبيقات الدوائية والطبية", "07 — Pharmaceutical & Healthcare", "مكونات نباتية مخصصة للشركات الدوائية ومستحضرات الرعاية الصحية.", "Botanical ingredients supporting pharmaceutical and healthcare manufacturers."],
    ["08 — مستحضرات التجميل والعناية الشخصية", "08 — Cosmetics & Personal Care", "حلول طبيعية للعناية بالبشرة، الشعر، الجسم، والعطور الفاخرة.", "Natural ingredients tailored for skincare, haircare, body care, and fragrance."],
    ["09 — الأغذية والنكهات والعطور", "09 — Food, Flavour, Fragrance & Wellness", "تطبيقات متعددة في النكهات الغذائية، صناعة العطور، والعلاج العطري.", "Multi-industry botanical applications for F&F and wellness brands."],
    ["10 — الدعم الفني للعملاء", "10 — Technical Support", "مساعدة الشركات من مرحلة اختيار المادة الخام ومطابقة المواصفات حتى التطبيق.", "Supporting ingredient selection, specifications, COAs, and comparative analysis."],
    ["11 — البحث والتطوير (R&D)", "11 — Research & Development", "أبحاث المكونات النباتية وتطوير تركيبات جديدة بالتعاون مع شركائنا.", "Ingredient research, application testing, and collaborative product development."],
    ["12 — التوريد والبحث المخصص", "12 — Custom Research & Sourcing", "رحلة العمل من طلب العميل حتى الفحص والتوثيق والشحن التجاري.", "End-to-end 6-step custom sourcing workflow from brief to shipment."],
    ["13 — الجودة والوثائق (COA & Specs)", "13 — Quality & Documentation", "توفير شهادات التحليل COA، نشرات المواصفات، ومنشأ المادة بشفافية كاملة.", "Transparent B2B supply backed by COAs, specs, and export documents."],
    ["14 — التوريد والتصدير الدولي", "14 — Sourcing & International Export", "سلسلة إمداد متكاملة من المزارع المصرية إلى المصانع حول العالم.", "Seven-stage sourcing, documentation, packaging, and global export logistics."],
    ["15 — لماذا SMST TRADING؟", "15 — Why Partner With SMST Trading?", "شريك واحد يجمع التوريد المصري والدعم الفني والتصدير والشهادات.", "One partner combining Egyptian sourcing, R&D, documentation, and export."],
    ["16 — القيمة المضافة لشركائنا", "16 — Our Value Proposition", "مصدر — بحث — دعم — تطوير — توريد مستدام عالي الكفاءة.", "Source. Research. Support. Develop. Supply — together naturally."],
    ["17 — رؤية الشركة المستقبلية", "17 — Bringing Egyptian Botanicals Global", "تحويل SMST إلى الشريك الدولي الأول للموارد النباتية المصرية.", "Developing SMST into a trusted international partner for Egyptian botanicals."],
    ["18 — صفحة التواصل والشراكة", "18 — Partner With Us CTA Slide", "دعوة للشراكة الصناعية مع رمز QR وبيانات التواصل الرسمية للشركة.", "B2B contact and inquiry summary slide with QR code."]
  ];

  const PROFILE_ITEMS = PROFILE_TITLES.map((meta, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `smst-profile-${num}`,
      category: "profile",
      type: "image",
      wide: true,
      src: `assets/smst-trading/profile-${num}.webp`,
      thumb: `assets/thumbs/smst-trading/profile-${num}.webp`,
      titleAr: meta[0],
      titleEn: meta[1],
      tagAr: `شريحة ${num}`,
      tagEn: `Slide ${num}`,
      descAr: meta[2],
      descEn: meta[3]
    };
  });

  const AD_ITEMS = [
    {
      id: "ad-sunset-yellow",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-01-sunset-yellow.webp",
      thumb: "assets/thumbs/smst-trading/ad-01-sunset-yellow.webp",
      titleAr: "KOELOW-851 Sunset Yellow — صبغة غذائية وتجميلية",
      titleEn: "Sunset Yellow KOELOW-851 (C.I. 15985)",
      tagAr: "ألوان KOEL",
      tagEn: "KOEL Colors",
      descAr: "بوستر إعلاني ديناميكي يبرز برميل الصبغة ومسحوق اللون الذهبي والمميزات الفنية.",
      descEn: "High-impact B2B poster showcasing industrial drum packaging, powder burst, and specs."
    },
    {
      id: "ad-quinizarine-green",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-02-quinizarine-green.webp",
      thumb: "assets/thumbs/smst-trading/ad-02-quinizarine-green.webp",
      titleAr: "KOELOS-650 Quinizarine Green — صبغة زيتية خضراء",
      titleEn: "KOELOS-650 Quinizarine Green (D&C Green 6)",
      tagAr: "ألوان KOEL",
      tagEn: "KOEL Colors",
      descAr: "تصميم منتج كيميائي مع بطاقة البيانات والمواصفات وشرائط الحرير الأخضر.",
      descEn: "Oil-soluble green dye ad featuring technical drum details and fluid ribbon graphics."
    },
    {
      id: "ad-phloxine-b",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-03-phloxine-b.webp",
      thumb: "assets/thumbs/smst-trading/ad-03-phloxine-b.webp",
      titleAr: "KOELOS-041 Phloxine B — لون وردي زيتي متألق",
      titleEn: "KOELOS-041 Phloxine B (D&C Red 27)",
      tagAr: "ألوان KOEL",
      tagEn: "KOEL Colors",
      descAr: "إعلان صبغة D&C Red 27 مع إبراز ثبات اللون والاستخدام في مستحضرات الشفاه والتجميل.",
      descEn: "Oil-soluble pink colorant campaign designed for cosmetic and lip care formulators."
    },
    {
      id: "ad-iron-oxide-black",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-04-iron-oxide-black.webp",
      thumb: "assets/thumbs/smst-trading/ad-04-iron-oxide-black.webp",
      titleAr: "KOELIN-999 Iron Oxide Black — أكسيد الحديد الأسود",
      titleEn: "Iron Oxide Black KOELIN-999 (C.I. 77495)",
      tagAr: "أكاسيد KOEL",
      tagEn: "Pigments",
      descAr: "تكوين بصري أبيض وأسود يبرز نقاء المسحوق ودرجة السواد العميقة.",
      descEn: "Crisp monochrome-contrast pigment poster spotlighting deep uniform shade and purity."
    },
    {
      id: "ad-iron-oxide-brown",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-05-iron-oxide-brown.webp",
      thumb: "assets/thumbs/smst-trading/ad-05-iron-oxide-brown.webp",
      titleAr: "KOELIN-115 Iron Oxide Brown — أكسيد الحديد البني",
      titleEn: "KOELIN-115 Iron Oxide Brown Pigment",
      tagAr: "أكاسيد KOEL",
      tagEn: "Pigments",
      descAr: "عرض تفاعلي للصبغة الترابية الناعمة بحجم جزيئات 10–15 ميكرون ومجالات التطبيق.",
      descEn: "Industrial pigment campaign highlighting 10-15 micron fineness and multi-sector use."
    },
    {
      id: "ad-kosperse-003",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-06-kosperse-003.webp",
      thumb: "assets/thumbs/smst-trading/ad-06-kosperse-003.webp",
      titleAr: "KOSPERSE-003 Tan Paste — جل تشتيت جاهز للخلط",
      titleEn: "KOSPERSE-003 Pre-Dispersed CCTG Gel",
      tagAr: "معاجين KOEL",
      tagEn: "Pre-Dispersed",
      descAr: "تصميم يوضح ملمس المعجون الكريمي وسهولة دمجه في تركيبات التجميل والواقي الشمسي.",
      descEn: "Visual highlighting creamy tan paste texture and ready-to-mix dispersion stability."
    },
    {
      id: "ad-oil-soluble-ar",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-07-oil-soluble-colors-ar.webp",
      thumb: "assets/thumbs/smst-trading/ad-07-oil-soluble-colors-ar.webp",
      titleAr: "وصل حديثاً: ألوان قابلة للذوبان في الزيوت (عربي)",
      titleEn: "New Arrival: Oil-Soluble Colors (Arabic B2B)",
      tagAr: "حملة عربية",
      tagEn: "Arabic Campaign",
      descAr: "بوستر عربي متكامل يضم ثلاثة براميل KOEL مع درجات الألوان والدعم الفني المعملي.",
      descEn: "Arabic B2B product sheet featuring three KOEL oil-soluble colorant drums and lab support."
    },
    {
      id: "ad-lipomize-trio",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-08-lipomize-trio.webp",
      thumb: "assets/thumbs/smst-trading/ad-08-lipomize-trio.webp",
      titleAr: "مجموعة Lipomize — ثلاث مواد فعالة بتقنية الليبوسوم",
      titleEn: "LIPOMIZE Trio — Advanced Liposomal Actives",
      tagAr: "ليبوميز",
      tagEn: "Lipomize",
      descAr: "إعلان مختبري يجمع فيتامين C وDMAE وجوتو كولا الليبوسومية على منصة إضاءة مستقبلية.",
      descEn: "Laboratory showcase pairing Liposomal Vitamin C, DMAE, and Gotu Kola Extract."
    },
    {
      id: "ad-niacinamide-b100",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-09-niacinamide-b100.webp",
      thumb: "assets/thumbs/smst-trading/ad-09-niacinamide-b100.webp",
      titleAr: "Lipomize B100 — نياسيناميد ليبوسومي 20%",
      titleEn: "Niacinamide, Delivered Deeper — 20% Liposomal Active",
      tagAr: "ليبوميز B100",
      tagEn: "Lipomize B100",
      descAr: "إنفوجرافيك علمي يوضح الاختراق العميق والفسفوليبيدات النباتية وتقوية حاجز البشرة.",
      descEn: "Infographic showcasing B100 Liposomal Niacinamide 20% and 8 cosmetic applications."
    },
    {
      id: "ad-hyaluronic-b04",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-10-hyaluronic-b04.webp",
      thumb: "assets/thumbs/smst-trading/ad-10-hyaluronic-b04.webp",
      titleAr: "Lipomize B04 — حمض الهيالورونيك الليبوسومي 3%",
      titleEn: "Liposomal Hyaluronic Acid 3% (B04)",
      tagAr: "ليبوميز B04",
      tagEn: "Lipomize B04",
      descAr: "تصميم مائي منتعش يبرز الترطيب العميق والروابط الجزيئية على قاعدة صخرية.",
      descEn: "Aquatic splash product ad illustrating hydration retention and liposomal structure."
    },
    {
      id: "ad-dmae-b39",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-11-dmae-b39.webp",
      thumb: "assets/thumbs/smst-trading/ad-11-dmae-b39.webp",
      titleAr: "Lipomize B39 — مادة DMAE الليبوسومية 5%",
      titleEn: "Liposomal DMAE 5% Active Ingredient (B39)",
      tagAr: "ليبوميز B39",
      tagEn: "Lipomize B39",
      descAr: "بوستر تقني يستعرض خصائص الشد ومقاومة التجاعيد وخلو التركيبة من البارابين والسيليكون.",
      descEn: "Clinical formulation poster highlighting skin firming and clean-label compliance."
    },
    {
      id: "ad-gotu-kola-b27",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-12-gotu-kola-b27.webp",
      thumb: "assets/thumbs/smst-trading/ad-12-gotu-kola-b27.webp",
      titleAr: "Lipomize B27 — مستخلص جوتو كولا 15%",
      titleEn: "Liposomal Gotu Kola Extract 15% (B27)",
      tagAr: "ليبوميز B27",
      tagEn: "Lipomize B27",
      descAr: "دمج طبيعي للعبوة مع أوراق السينتيلا الخضراء الندية لإبراز التهدئة وتجديد البشرة.",
      descEn: "Botanical studio composition blending dewy Centella leaves with B27 lab packaging."
    },
    {
      id: "ad-liposomal-lineup",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-13-liposomal-lineup.webp",
      thumb: "assets/thumbs/smst-trading/ad-13-liposomal-lineup.webp",
      titleAr: "مجموعة المواد الفعالة الليبوسومية الكاملة",
      titleEn: "Liposomal Active Ingredients Lineup (4-Bottle Ad)",
      tagAr: "المجموعة",
      tagEn: "Full Lineup",
      descAr: "عرض شمولي لأربع عبوات Lipomize مع إبراز الدعم الفني المحلي وثبات الأداء.",
      descEn: "Multi-SKU laboratory display connecting R&D quality with SMST local lab support."
    },
    {
      id: "ad-niacinamide-b100-alt",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-14-niacinamide-b100-alt.webp",
      thumb: "assets/thumbs/smst-trading/ad-14-niacinamide-b100-alt.webp",
      titleAr: "نياسيناميد 20% — الإصدار الجزيئي الهادئ",
      titleEn: "Liposomal Niacinamide 20% — Molecular Edition",
      tagAr: "ليبوميز B100",
      tagEn: "Minimal Lab",
      descAr: "نسخة نظيفة وبسيطة تركز على 3 فوائد رئيسية ومنصة إضاءة سماوية.",
      descEn: "Minimal glowing podium visual centered on deep delivery, barrier, and skin tone."
    },
    {
      id: "ad-romat-brightening",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-15-romat-brightening.webp",
      thumb: "assets/thumbs/smst-trading/ad-15-romat-brightening.webp",
      titleAr: "ROMAT — مزيج تفتيح البشرة النباتي",
      titleEn: "ROMAT Skin Brightening Botanical Blend",
      tagAr: "مستخلصات Romat",
      tagEn: "Romat Extracts",
      descAr: "بوستر نباتي أنيق مع زهور الياسمين والعبوة الزجاجية العنبرية على حجر طبيعي.",
      descEn: "Botanical amber-bottle composition framed with jasmine flowers and dewy leaves."
    },
    {
      id: "ad-romat-hydrating",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-16-romat-hydrating.webp",
      thumb: "assets/thumbs/smst-trading/ad-16-romat-hydrating.webp",
      titleAr: "ROMAT — مزيج الترطيب النباتي بالقطرات المائية",
      titleEn: "ROMAT Hydrating Botanical Blend",
      tagAr: "مستخلصات Romat",
      tagEn: "Romat Extracts",
      descAr: "لقطة دعائية لامعة مع تموجات المياه والروابط الذهبية لإبراز الترطيب النباتي.",
      descEn: "Fluid water-ripple macro composition highlighting hydrating botanical extract blend."
    },
    {
      id: "ad-ecocraft-gotukola",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-17-ecocraft-gotukola.webp",
      thumb: "assets/thumbs/smst-trading/ad-17-ecocraft-gotukola.webp",
      titleAr: "ROMAT EcoCraft — مستخلص جوتو كولا الطبيعي",
      titleEn: "ROMAT EcoCraft Gotukola Extract",
      tagAr: "مستخلصات Romat",
      tagEn: "EcoCraft",
      descAr: "تصميم مضاء بالشمس الطبيعية يدمج المختبر مع أوراق الجوتو كولا الطازجة.",
      descEn: "Sunlit greenhouse editorial merging apothecary glassware with fresh botanical leaves."
    },
    {
      id: "ad-agricultural-sulfur",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-18-agricultural-sulfur.webp",
      thumb: "assets/thumbs/smst-trading/ad-18-agricultural-sulfur.webp",
      titleAr: "الكبريت الزراعي متوفر الآن — حملة التوريد الزراعي",
      titleEn: "Agricultural Sulfur Now Available",
      tagAr: "التجارة الزراعية",
      tagEn: "Agri-Trading",
      descAr: "إعلان زراعي يبرز حبيبات وكتل الكبريت النقي وسط الحقول الخضراء المشرقة.",
      descEn: "Commercial agricultural supply creative showcasing granular & lump pure sulfur."
    },
    {
      id: "ad-sulfur-growth",
      category: "ads",
      type: "image",
      src: "assets/smst-trading/ad-19-sulfur-growth.webp",
      thumb: "assets/thumbs/smst-trading/ad-19-sulfur-growth.webp",
      titleAr: "الكبريت الزراعي لنمو صحي ومكافحة الآفات",
      titleEn: "Agricultural Sulfur — Pure Growth & Soil Health",
      tagAr: "التجارة الزراعية",
      tagEn: "Agri-Trading",
      descAr: "تصميم يجمع الفوائد الزراعية الأربعة مع لقطة ماكرو لحبيبات الكبريت في التربة.",
      descEn: "Infographic field poster detailing four key soil-health and crop-growth benefits."
    }
  ];

  const VIDEO_ITEMS = [
    {
      id: "vid-01-romat-hair-growth",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-01-romat-hair-growth-ar.mp4",
      thumb: "assets/thumbs/smst-trading/vid-01-romat-hair-growth-ar-poster.webp",
      titleAr: "فيديو موشن: صحة الشعر تبدأ من البصيلة — ROMAT Hair Blend",
      titleEn: "Motion Video: Hair Health Starts at the Follicle (ROMAT)",
      tagAr: "موشن جرافيك 33ث",
      tagEn: "Motion 33s",
      descAr: "فيديو موشن جرافيك عربي متكامل يوضح تغذية البصيلة وتقوية الجذور بمزيج ROMAT.",
      descEn: "Arabic motion graphics explainer illustrating follicle nutrition and ROMAT blend efficacy."
    },
    {
      id: "vid-02-lipomize-b100",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-02-lipomize-b100-ar.mp4",
      thumb: "assets/thumbs/smst-trading/vid-02-lipomize-b100-ar-poster.webp",
      titleAr: "فيديو موشن: الفرق في التوصيل لا في التركيز — Lipomize B100",
      titleEn: "Motion Video: Delivery Over Concentration (Lipomize 20%)",
      tagAr: "موشن جرافيك 45ث",
      tagEn: "Motion 45s",
      descAr: "عرض موشن تقني يشرح كيف تنقل تقنية الليبوسوم 20% نياسيناميد لعمق طبقات البشرة.",
      descEn: "Technical explainer animation breaking down Liposomal B100 20% dermal penetration."
    },
    {
      id: "vid-03-koelex-hm",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-03-koelex-hm.mp4",
      thumb: "assets/thumbs/smst-trading/vid-03-koelex-hm-poster.webp",
      titleAr: "فيديو منتج: KOELEX HM — عامل إطفاء طبيعي للتجميل",
      titleEn: "Product Motion: KOELEX HM Alumina Mattifying Agent",
      tagAr: "موشن منتج 20ث",
      tagEn: "Product 20s",
      descAr: "فيديو دعائي هندسي نظيف يستعرض خامة KOELEX HM لمنح ملمس ناعم غير لامع.",
      descEn: "Clean grid-based motion commercial presenting KOELEX HM matte finish properties."
    },
    {
      id: "vid-04-lipomize-gotukola-short",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-04-lipomize-gotukola-short.mp4",
      thumb: "assets/thumbs/smst-trading/vid-04-lipomize-gotukola-short-poster.webp",
      titleAr: "فيديو ريلز سريع: Lipomize B27 Gotu Kola 15%",
      titleEn: "Short Reel: Lipomize B27 Gotu Kola Extract 15%",
      tagAr: "ريلز 10ث",
      tagEn: "Short 10s",
      descAr: "لقطة حركة ثلاثية الأبعاد تستعرض عبوة B27 داخل المختبر وسط أوراق السينتيلا.",
      descEn: "Punchy 10-second 3D laboratory reveal featuring Lipomize B27 and Centella leaves."
    },
    {
      id: "vid-05-romat-hydrating-reel",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-05-romat-hydrating-reel.mp4",
      thumb: "assets/thumbs/smst-trading/vid-05-romat-hydrating-reel-poster.webp",
      titleAr: "فيديو دعائي: مزيج ROMAT للترطيب النباتي",
      titleEn: "Commercial Reel: ROMAT Hydrating Botanical Blend",
      tagAr: "إعلان 25ث",
      tagEn: "Promo 25s",
      descAr: "فيديو دعائي يجمع لقطات القطارة الزجاجية والموجات المائية والجزيئات الذهبية.",
      descEn: "Botanical commercial blending amber glass visuals, golden molecules, and water ripples."
    },
    {
      id: "vid-06-koel-oil-dyes",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-06-koel-oil-dyes-motion.mp4",
      thumb: "assets/thumbs/smst-trading/vid-06-koel-oil-dyes-motion-poster.webp",
      titleAr: "إعلان موشن: مجموعة صبغات KOEL الزيتية (KOELOS Series)",
      titleEn: "Motion Ad: KOEL Oil-Soluble Dyes Showcase",
      tagAr: "إعلان B2B",
      tagEn: "B2B Ad 17s",
      descAr: "استعراض سريع لأنواع صبغات KOELOS القابلة للذوبان في الزيوت والدعم المعملي المحلي.",
      descEn: "Dynamic B2B motion ad presenting the KOELOS oil-soluble dye range and specs."
    },
    {
      id: "vid-07-lipomize-tech-reel",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-07-lipomize-tech-reel.mp4",
      thumb: "assets/thumbs/smst-trading/vid-07-lipomize-tech-reel-poster.webp",
      titleAr: "شرح تقني متحرك: Lipomize B27 بنظام التوصيل الليبوسومي",
      titleEn: "Technical Motion Breakdown: Liposomal Gotu Kola 15%",
      tagAr: "إنفوجرافيك متحرك",
      tagEn: "Tech Motion 23s",
      descAr: "موشن إنفوجرافيك يشرح طبقة الفوسفوليبيد وتأثير الكولاجين ومضادات الأكسدة.",
      descEn: "Animated infographic demonstrating phospholipid layers and active skin absorption."
    },
    {
      id: "vid-08-romat-follicle-3d",
      category: "video",
      type: "video",
      wide: true,
      src: "assets/smst-trading/vid-08-romat-follicle-3d.mp4",
      thumb: "assets/thumbs/smst-trading/vid-08-romat-follicle-3d-poster.webp",
      titleAr: "فيديو 3D: Romat Hair Growth Blend — تقوية الجذور",
      titleEn: "3D Motion Edit: ROMAT Hair Growth Blend",
      tagAr: "موشن 3D",
      tagEn: "3D Edit 14s",
      descAr: "مؤثرات بصرية ثلاثية الأبعاد تبرز امتصاص المستخلصات النباتية داخل بصيلة الشعر.",
      descEn: "Luminous 3D cellular visualization of botanical actives revitalizing hair follicles."
    }
  ];

  const ITEMS = [...PROFILE_ITEMS, ...AD_ITEMS, ...VIDEO_ITEMS];

  const I18N = {
    ar: {
      navWork: "الأعمال",
      navSmst: "شركة SMST TRADING",
      navSocial: "سوشيال WADG TECH",
      navServices: "الخدمات",
      navContact: "تواصل معي",
      back: "← العودة لجميع الأعمال",
      badge: "الهوية البصرية • البورتفوليو • الحملات",
      title: "أعمال شركة SMST TRADING",
      subtitle:
        "تغطية بصرية متكاملة لشركة SMST TRADING للكيماويات التجميلية والزيوت العطرية والمستخلصات النباتية — تشمل عرض تقديمي احترافي (Company Portfolio من 18 صفحة + PDF)، حملات سوشيال ميديا لمنتجات Lipomize وKOEL وRomat والكبريت الزراعي، و8 فيديوهات موشن دعائية.",
      statProfile: "18 شريحة بورتفوليو للشركة",
      statPosters: "19 بوستر وتصميم إعلاني",
      statVideos: "8 فيديوهات موشن وريلز",
      statBrands: "Lipomize • KOEL • Romat • Sulfur",
      ctaPdf: "عرض بورتفوليو الشركة PDF ↗",
      ctaCoa: "تطبيق شهادات SMST COA ↗",
      filterAll: "الكل (45)",
      filterProfile: "بورتفوليو الشركة (18)",
      filterAds: "البوستات والإعلانات (19)",
      filterVideo: "الفيديوهات والموشن (8)",
      cursorView: "تكبير",
      cursorPlay: "تشغيل"
    },
    en: {
      navWork: "Projects",
      navSmst: "SMST TRADING",
      navSocial: "WADG Social",
      navServices: "Services",
      navContact: "Contact",
      back: "← Back to All Work",
      badge: "COMPANY PROFILE • CAMPAIGNS • MOTION",
      title: "SMST TRADING — Creative Portfolio",
      subtitle:
        "Complete visual production for SMST TRADING (Botanical Extracts, Essential Oils & Cosmetic Actives) — featuring an 18-slide widescreen Company Portfolio (+ PDF), 19 B2B product ad posters across Lipomize, KOEL, Romat & Sulfur, and 8 motion reels.",
      statProfile: "18 Company Portfolio Slides",
      statPosters: "19 B2B Product Posters",
      statVideos: "8 Motion Videos & Reels",
      statBrands: "Lipomize • KOEL • Romat • Sulfur",
      ctaPdf: "Open Company Portfolio PDF ↗",
      ctaCoa: "Explore SMST COA Web App ↗",
      filterAll: "All (45)",
      filterProfile: "Company Portfolio (18)",
      filterAds: "Ad Posters (19)",
      filterVideo: "Motion Videos (8)",
      cursorView: "Zoom",
      cursorPlay: "Play"
    }
  };

  let currentLang = "ar";
  let currentFilter = "all";
  let visibleItems = ITEMS;
  let activeIndex = 0;

  const grid = document.getElementById("smst-grid");
  const lightbox = document.getElementById("social-lightbox");
  const lbMedia = document.getElementById("lb-media");
  const lbMeta = document.getElementById("lb-meta");
  const lbCaption = document.getElementById("lb-caption");
  const langBtn = document.getElementById("lang-toggle");

  function t(k) {
    return (I18N[currentLang] && I18N[currentLang][k]) || k;
  }

  function renderGrid() {
    visibleItems =
      currentFilter === "all" ? ITEMS : ITEMS.filter((item) => item.category === currentFilter);

    grid.innerHTML = visibleItems
      .map((item, idx) => {
        const title = currentLang === "ar" ? item.titleAr : item.titleEn;
        const tag = currentLang === "ar" ? item.tagAr : item.tagEn;
        const desc = currentLang === "ar" ? item.descAr : item.descEn;
        const cursorTxt = item.type === "video" ? t("cursorPlay") : t("cursorView");
        const frameCls = item.wide ? "social-card-frame aspect-wide" : "social-card-frame";

        return `
        <article class="social-card" data-idx="${idx}" data-cursor-text="${cursorTxt}" tabindex="0" role="button" aria-label="${title}">
          <div class="${frameCls}">
            ${
              item.type === "video"
                ? `<video src="${item.src}" poster="${item.thumb}" preload="none" muted loop playsinline></video>
                   <span class="studio-float-badge">▶ ${tag}</span>`
                : `<img src="${item.thumb}" alt="${title}" loading="lazy" decoding="async" />
                   <span class="studio-float-badge">${tag}</span>`
            }
          </div>
          <div class="social-card-body">
            <h2 class="social-card-title">${title}</h2>
            <p class="social-card-desc">${desc}</p>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".social-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(Number(card.dataset.idx));
        }
      });
      const vid = card.querySelector("video");
      if (vid) {
        card.addEventListener("mouseenter", () => vid.play().catch(() => {}));
        card.addEventListener("mouseleave", () => vid.pause());
      }
    });

    bindCursorTargets();
  }

  function renderLightboxItem() {
    const item = visibleItems[activeIndex];
    if (!item) return;
    const title = currentLang === "ar" ? item.titleAr : item.titleEn;
    const tag = currentLang === "ar" ? item.tagAr : item.tagEn;
    const desc = currentLang === "ar" ? item.descAr : item.descEn;

    lbMeta.innerHTML = `<span class="project-cat-badge">${tag}</span> <span class="project-year">${activeIndex + 1} / ${visibleItems.length}</span>`;
    lbMedia.innerHTML =
      item.type === "video"
        ? `<video src="${item.src}" controls autoplay playsinline></video>`
        : `<img src="${item.src}" alt="${title}" />`;
    lbCaption.innerHTML = `<strong style="display:block; font-size:17px; margin-bottom:4px;">${title}</strong><span style="color:var(--muted); font-size:14px;">${desc}</span>`;
  }

  function openLightbox(idx) {
    activeIndex = idx;
    renderLightboxItem();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lbMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!visibleItems.length) return;
    activeIndex = (activeIndex + delta + visibleItems.length) % visibleItems.length;
    renderLightboxItem();
  }

  function applyLang() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    langBtn.textContent = currentLang === "ar" ? "EN" : "عربي";
    document.title = `${t("title")} — HUSSEIN`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
    });

    renderGrid();
  }

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderGrid();
    });
  });

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    applyLang();
  });

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-backdrop").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(currentLang === "ar" ? 1 : -1);
    if (e.key === "ArrowRight") stepLightbox(currentLang === "ar" ? -1 : 1);
  });

  const cursor = document.getElementById("cursor");
  const cursorLabel = document.getElementById("cursor-label");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && cursor) {
    let mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add("visible");
    });
    document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
    (function loop() {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.left = cx + "px";
      cursor.style.top = cy + "px";
      requestAnimationFrame(loop);
    })();
  }

  function bindCursorTargets() {
    if (!cursor) return;
    document.querySelectorAll("[data-cursor-text]").forEach((el) => {
      el.onmouseenter = () => {
        cursorLabel.textContent = el.dataset.cursorText;
        cursor.classList.add("is-label");
      };
      el.onmouseleave = () => {
        cursor.classList.remove("is-label");
        cursorLabel.textContent = "";
      };
    });
    document.querySelectorAll("[data-cursor='pill']").forEach((el) => {
      el.onmouseenter = () => cursor.classList.add("is-pill");
      el.onmouseleave = () => cursor.classList.remove("is-pill");
    });
  }

  applyLang();
})();
