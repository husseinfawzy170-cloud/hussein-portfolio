(function () {
  const ITEMS = [
    {
      id: "serum-radiance",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/01-serum-radiance.png",
      titleAr: "بوستر سيروم الوجه — إشراقة ونضارة فورية",
      titleEn: "Facial Serum — Radiance & Luminosity Ad",
      tagAr: "سيروم الوجه",
      tagEn: "Facial Serum",
      descAr: "تصميم إعلاني يبرز قطرات السيروم والمكونات النشطة (الهيالورونيك، فيتامين C، والببتيدات) مع توزيع أيقونات الفوائد.",
      descEn: "Hero bottle visual highlighting active droplets, Hyaluronic Acid, Vitamin C, and Peptides with crisp benefit callouts."
    },
    {
      id: "night-moonlit",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/02-night-moonlit.png",
      titleAr: "كريم الليل — إعلان العناية الليلية الفاخرة",
      titleEn: "Night Cream — Moonlit Overnight Repair",
      tagAr: "كريم الليل",
      tagEn: "Night Cream",
      descAr: "إخراج بصري ليلي فاخر بإضاءة قمرية دافئة يركز على تجديد البشرة أثناء النوم وتقنية الليبوسوم.",
      descEn: "Dramatic nocturnal campaign visual pairing moonlit ambiance with liposomal sphere callouts."
    },
    {
      id: "eye-luxury",
      category: "eye",
      type: "image",
      src: "assets/wadg-social/05-eye-luxury.png",
      titleAr: "جل كريم العين — العناية المتقدمة لمحيط العين",
      titleEn: "Eye Treatment Gel Cream — Brightening Care",
      tagAr: "جل العين",
      tagEn: "Eye Cream",
      descAr: "بوستر تفصيلي يدمج لقطة قريبة لمحيط العين مع رسوم توضيحية للكافيين الليبوسومي والببتيدات.",
      descEn: "Close-up eye contour visual integrated with Liposomal Caffeine and Peptides breakdown."
    },
    {
      id: "day-spf50",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/07-day-spf50.png",
      titleAr: "كريم النهار +SPF 50 — حماية وإشراقة يومية",
      titleEn: "Day Cream SPF 50+ — Daily Sun Protection",
      tagAr: "كريم النهار",
      tagEn: "Day Cream",
      descAr: "تصميم مشرق بإضاءة شمسية ذهبية ودرع الحماية +SPF 50 لإبراز مقاومة علامات التقدم في السن نهاراً.",
      descEn: "Sunlit editorial composition spotlighting UVA/UVB SPF 50+ shield and daily hydration."
    },
    {
      id: "range-lab",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/10-range-lab.png",
      titleAr: "المجموعة الكاملة — مختبر WADG المستقبلي",
      titleEn: "Complete Range — Futuristic Skincare Lab",
      tagAr: "المجموعة الكاملة",
      tagEn: "Full Range",
      descAr: "عرض فني يجمع مستحضرات WADG TECH الأربعة على منصات زجاجية وسط جزيئات طبية ثلاثية الأبعاد.",
      descEn: "3D-inspired glass lab showcase presenting all four WADG TECH formulations together."
    },
    {
      id: "night-arabic-moon",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/17-night-arabic-moon.png",
      titleAr: "تجديد ليلي لبشرة أكثر شباباً — كريم الليل (عربي)",
      titleEn: "Night Cream — Arabic Radiant Renewal",
      tagAr: "عربي • كريم الليل",
      tagEn: "Arabic Night Cream",
      descAr: "تصميم عربي متكامل لكريم الليل يجمع العبوة المفتوحة تحت ضوء الهلال مع أيقونات الفوائد والهيالورونيك.",
      descEn: "Arabic social ad pairing open cream jar under moonlight with clear benefit bullets."
    },
    {
      id: "serum-younger-you",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/16-serum-younger-you.png",
      titleAr: "Reveal a Younger Brighter You — سيروم الوجه",
      titleEn: "Reveal a Younger Brighter You — Serum Ad",
      tagAr: "سيروم الوجه",
      tagEn: "Facial Serum",
      descAr: "بوستر نظيف يبرز قطرات الندى وشرائح البرتقال مع 5 أيقونات للفوائد العلمية للسيروم.",
      descEn: "Fresh botanical serum layout featuring citrus accents, dew droplets, and 5 key benefits."
    },
    {
      id: "eye-brightening",
      category: "eye",
      type: "image",
      src: "assets/wadg-social/18-eye-brightening.png",
      titleAr: "جل العين — إشراقة وتفتيح محيط العين",
      titleEn: "Eye Cream — Anti-Aging & Brightening Care",
      tagAr: "جل العين",
      tagEn: "Eye Care",
      descAr: "تكوين بصري متوازن يوضح تقليل الهالات السوداء والانتفاخ مع مكونات الكافيين والببتيدات.",
      descEn: "Balanced product & macro eye photography showcasing Liposomal Caffeine and Peptides."
    },
    {
      id: "serum-model-editorial",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/19-serum-model-editorial.png",
      titleAr: "سيروم الوجه — إعلان الموديل والمكونات النشطة",
      titleEn: "Facial Serum — Model & Botanical Editorial",
      tagAr: "إعلان موديل",
      tagEn: "Model Editorial",
      descAr: "تصميم 4:5 يجمع لقطة تطبيق السيروم مع الفيتامينات والمستخلصات الطبيعية على قاعدة رخامية.",
      descEn: "4:5 campaign editorial combining serum application portrait with active molecular spheres."
    },
    {
      id: "day-luminous-spf50",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/15-day-luminous-spf50.png",
      titleAr: "كريم النهار — عناية يومية وحماية من الشمس",
      titleEn: "Luminous Day Cream — SPF 50+ Botanical Care",
      tagAr: "كريم النهار",
      tagEn: "Day Cream",
      descAr: "لقطة مشرقة مع زهور الياسمين وقوام الكريم الحريري وشارة الحماية SPF 50+.",
      descEn: "Luminous sunlit showcase featuring jasmine blossoms, silky swatch, and SPF 50+ badge."
    },
    {
      id: "night-bilingual",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/04-night-bilingual.png",
      titleAr: "كريم الليل — تصميم ثنائي اللغة (عربي / إنجليزي)",
      titleEn: "Night Cream — Bilingual AR/EN Campaign",
      tagAr: "عربي / إنجليزي",
      tagEn: "Bilingual Ad",
      descAr: "بوست إعلاني مزدوج اللغة يجمع المكونات البحرية وزبدة الشيا مع أيقونات عربية واضحة.",
      descEn: "Bilingual product visual pairing Arabic benefits with Marine Collagen and Shea Butter callouts."
    },
    {
      id: "eye-splash",
      category: "eye",
      type: "image",
      src: "assets/wadg-social/06-eye-splash.png",
      titleAr: "جل العين — لقطة انتعاش وقطرات المياه",
      titleEn: "Eye Gel Cream — High-Speed Water Splash",
      tagAr: "إخراج إعلاني",
      tagEn: "Product Splash",
      descAr: "تصميم بصري مينيمال يعتمد على ديناميكية اندفاع المياه لإبراز خفة وترطيب جل العين.",
      descEn: "Clean minimalist visual using dynamic water splash physics to express lightweight hydration."
    },
    {
      id: "serum-minimal",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/09-serum-minimal.png",
      titleAr: "Radiance, Bottled — تصميم مينيمال للسيروم",
      titleEn: "Facial Serum — Radiance, Bottled.",
      tagAr: "سيروم الوجه",
      tagEn: "Minimal Ad",
      descAr: "بوستر هادئ بظلال ناعمة وخامة حجرية طبيعية يبرز بساطة وفخامة عبوة السيروم.",
      descEn: "Editorial minimal lighting on travertine stone emphasizing clean luxury packaging."
    },
    {
      id: "day-botanical",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/08-day-botanical.png",
      titleAr: "كريم النهار — إعلان الموديل والمستخلصات النباتية",
      titleEn: "Day Cream — Botanical Model Editorial",
      tagAr: "كريم النهار",
      tagEn: "Model Editorial",
      descAr: "دمج احترافي بين بورتريه الموديل والعبوة وشرائح البرتقال وفيتامين C في تصميم 4:5 للانستجرام.",
      descEn: "4:5 Instagram feed composition blending portrait photography with Vitamin C and botanical actives."
    },
    {
      id: "night-editorial",
      category: "creams",
      type: "image",
      src: "assets/wadg-social/03-night-editorial.png",
      titleAr: "كريم الليل — روتين ما قبل النوم (4:5)",
      titleEn: "Night Cream — Evening Ritual 4:5",
      tagAr: "انستجرام 4:5",
      tagEn: "Instagram 4:5",
      descAr: "تصميم دافئ للانستجرام يبرز ملمس الكريم الحريري وشعار الحملة المسائية.",
      descEn: "Warm editorial 4:5 feed layout highlighting rich cream texture and overnight repair."
    },
    {
      id: "daily-routine",
      category: "eye",
      type: "image",
      src: "assets/wadg-social/11-daily-routine.png",
      titleAr: "إنفوجرافيك الروتين اليومي — 4 خطوات متكاملة",
      titleEn: "Daily Skincare Routine — 4-Step Guide",
      tagAr: "إنفوجرافيك",
      tagEn: "Routine Guide",
      descAr: "دليل بصري متسلسل من 4 خطوات يوضح ترتيب استخدام جل العين والسيروم وكريم النهار والليل.",
      descEn: "Step-by-step visual guide organizing Eye Care, Serum, Day Cream, and Night Cream."
    },
    {
      id: "range-4steps-bilingual",
      category: "eye",
      type: "image",
      src: "assets/wadg-social/22-range-4steps-bilingual.png",
      titleAr: "روتين متكامل من أربع خطوات — بوست ثنائي اللغة",
      titleEn: "Four-Step Routine — Bilingual Carousel Cover",
      tagAr: "عربي / إنجليزي",
      tagEn: "Bilingual Guide",
      descAr: "تصميم منسق يعرض المنتجات الأربعة مع شرح مختصر لكل خطوة بالعربي والإنجليزي.",
      descEn: "Clean bilingual product-line breakdown pairing editorial photography with four routine steps."
    },
    {
      id: "serum-arabic-emerald",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/12-serum-arabic-emerald.png",
      titleAr: "إشراقة فورية لبشرتك — هوية WADG الزمردية",
      titleEn: "Instant Glow — Arabic Emerald Edition",
      tagAr: "عربي • زمردي",
      tagEn: "Arabic Feed",
      descAr: "بوست عربي باللون الأخضر الزمردي الداكن لهوية WADG TECH مع تايبوجرافي عربي واضح.",
      descEn: "Arabic Instagram creative styled in signature deep emerald green for high feed contrast."
    },
    {
      id: "serum-dark-luxury-ar",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/20-serum-dark-luxury-ar.png",
      titleAr: "نتائج ملحوظة خلال 15–28 يوماً — بوست عربي",
      titleEn: "Visible Results in 15–28 Days — Arabic Dark Luxury",
      tagAr: "عربي • داكن",
      tagEn: "Arabic Luxury",
      descAr: "تصميم غامق فاخر يوضح الجدول الزمني لنتائج السيروم ومميزاته في 4 بطاقات واضحة.",
      descEn: "Dark emerald luxury Arabic infographic detailing 15–28 day skin luminosity results."
    },
    {
      id: "serum-dark-luxury-en",
      category: "serum",
      type: "image",
      src: "assets/wadg-social/21-serum-dark-luxury-en.png",
      titleAr: "15–28 Days Results — Dark Luxury English",
      titleEn: "15–28 Days Results — Dark Luxury Feed",
      tagAr: "إنجليزي • داكن",
      tagEn: "English Luxury",
      descAr: "النسخة الإنجليزية الموحدة باللون الزمردي الداكن لإبراز الهيالورونيك وفيتامين C والكولاجين.",
      descEn: "Matching English dark emerald feed design spotlighting key clinical ingredients."
    },
    {
      id: "wadg-promo-reel-01",
      category: "video",
      type: "video",
      src: "assets/wadg-social/13-wadg-promo-20s.mp4",
      titleAr: "ريلز 01 — فيديو دعائي لمجموعة WADG TECH (20 ثانية)",
      titleEn: "Reel 01 — WADG TECH Collection Promo (20s)",
      tagAr: "ريلز 01",
      tagEn: "Reel 01",
      descAr: "فيديو إعلاني سريع الإيقاع يستعرض منتجات مجموعة WADG TECH ومميزاتها في 20 ثانية.",
      descEn: "Fast-paced 20-second social promo reel showcasing the WADG TECH skincare collection."
    },
    {
      id: "wadg-promo-reel-02",
      category: "video",
      type: "video",
      src: "assets/wadg-social/14-daycream-promo-20s.mp4",
      titleAr: "ريلز 02 — فيديو دعائي لكريم النهار (20 ثانية)",
      titleEn: "Reel 02 — Day Cream Promo (20s)",
      tagAr: "ريلز 02",
      tagEn: "Reel 02",
      descAr: "إعلان ريلز مخصص لكريم النهار بحماية +SPF 50 لإبراز القوام الخفيف والنضارة اليومية.",
      descEn: "Dedicated 20-second promo reel highlighting SPF 50+ Day Cream lightweight glow."
    },
    {
      id: "wadg-promo-reel-03",
      category: "video",
      type: "video",
      src: "assets/wadg-social/23-wadg-reel-03.mp4",
      titleAr: "ريلز 03 — حملة ديسمبر الإعلانية (مقطع 1)",
      titleEn: "Reel 03 — December Social Campaign Cut 1",
      tagAr: "ريلز 03",
      tagEn: "Reel 03",
      descAr: "مقطع ريلز ترويجي جاهز للنشر يعرض فوائد المنتجات بحركة جذابة وإيقاع سوشيال سريع.",
      descEn: "Ready-to-publish social media reel highlighting product benefits with dynamic pacing."
    },
    {
      id: "wadg-promo-reel-04",
      category: "video",
      type: "video",
      src: "assets/wadg-social/24-wadg-reel-04.mp4",
      titleAr: "ريلز 04 — حملة ديسمبر الإعلانية (مقطع 2)",
      titleEn: "Reel 04 — December Social Campaign Cut 2",
      tagAr: "ريلز 04",
      tagEn: "Reel 04",
      descAr: "مقطع ريلز إعلاني مصمم للفت الانتباه في أول ثانيتين على إنستجرام وتيك توك.",
      descEn: "Short-form vertical reel engineered with a high-retention opening hook."
    },
    {
      id: "wadg-promo-reel-05",
      category: "video",
      type: "video",
      src: "assets/wadg-social/25-wadg-reel-05.mp4",
      titleAr: "ريلز 05 — حملة ديسمبر الإعلانية (مقطع 3)",
      titleEn: "Reel 05 — December Social Campaign Cut 3",
      tagAr: "ريلز 05",
      tagEn: "Reel 05",
      descAr: "فيديو دعائي قصير لإبراز روتين العناية بالبشرة ونتائج الاستخدام المستمر.",
      descEn: "Short commercial edit focused on skincare routine storytelling and visual polish."
    },
    {
      id: "wadg-promo-reel-06",
      category: "video",
      type: "video",
      src: "assets/wadg-social/26-wadg-reel-06.mp4",
      titleAr: "ريلز 06 — حملة ديسمبر الإعلانية (مقطع 4)",
      titleEn: "Reel 06 — December Social Campaign Cut 4",
      tagAr: "ريلز 06",
      tagEn: "Reel 06",
      descAr: "مقطع ريلز ختامي ضمن سلسلة الحملة الشهرية لمنتجات WADG TECH.",
      descEn: "Final social reel in the monthly WADG TECH skincare video campaign series."
    }
  ];

  const I18N = {
    ar: {
      navWork: "الأعمال",
      navSmst: "شركة SMST TRADING",
      navSocial: "سوشيال WADG TECH",
      navServices: "الخدمات",
      navContact: "تواصل معي",
      back: "← العودة لجميع الأعمال",
      badge: "حملات سوشيال ميديا & إعلانات",
      title: "تصاميم سوشيال ميديا لشركة WADG TECH",
      subtitle:
        "باقة موسّعة ومختارة بعناية من أقوى تصاميم السوشيال ميديا، البوستات الإعلانية، إنفوجرافيك الروتين اليومي، و6 مقاطع ريلز دعائية لشركة WADG TECH.",
      statPosters: "20 تصميم إعلاني مختار",
      statVideos: "6 مقاطع ريلز دعائية",
      statLangs: "حملات عربي وإنجليزي",
      statProducts: "السيروم • العين • كريم النهار والليل",
      ctaIg: "حساب إنستجرام @wadgtech ↗",
      ctaStore: "زيارة متجر WADG TECH ↗",
      filterAll: "الكل (26)",
      filterSerum: "السيروم والمجموعة",
      filterCreams: "كريم الليل والنهار",
      filterEye: "جل العين والروتين",
      filterVideo: "فيديوهات وريلز (6)",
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
      badge: "SOCIAL MEDIA & AD CAMPAIGNS",
      title: "Social Media Designs for WADG TECH",
      subtitle:
        "An expanded handpicked showcase of 20 social media ad posters, bilingual product visuals, routine infographics, and 6 promo reels crafted for WADG TECH Skincare.",
      statPosters: "20 Curated Ad Posters",
      statVideos: "6 Promo Reels",
      statLangs: "Arabic & English Campaigns",
      statProducts: "Serum • Eye • Day & Night Creams",
      ctaIg: "Instagram @wadgtech ↗",
      ctaStore: "Visit WADG TECH Store ↗",
      filterAll: "All (26)",
      filterSerum: "Serum & Range",
      filterCreams: "Day & Night Creams",
      filterEye: "Eye & Routine",
      filterVideo: "Videos & Reels (6)",
      cursorView: "Zoom",
      cursorPlay: "Play"
    }
  };

  let currentLang = "ar";
  let currentFilter = "all";
  let visibleItems = ITEMS;
  let activeIndex = 0;

  const grid = document.getElementById("wadg-social-grid");
  const lightbox = document.getElementById("social-lightbox");
  const lbMedia = document.getElementById("lb-media");
  const lbMeta = document.getElementById("lb-meta");
  const lbCaption = document.getElementById("lb-caption");
  const langBtn = document.getElementById("lang-toggle");

  function t(k) {
    return (I18N[currentLang] && I18N[currentLang][k]) || k;
  }

  function getThumbUrl(item) {
    const file = item.src.split("/").pop();
    const stem = file.replace(/\.[^.]+$/, "");
    if (item.type === "video") {
      return `assets/thumbs/wadg-social/${stem}-poster.webp`;
    }
    return `assets/thumbs/wadg-social/${stem}.webp`;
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
        const thumbSrc = getThumbUrl(item);

        return `
        <article class="social-card" data-idx="${idx}" data-cursor-text="${cursorTxt}" tabindex="0" role="button" aria-label="${title}">
          <div class="social-card-frame">
            ${
              item.type === "video"
                ? `<video src="${item.src}" poster="${thumbSrc}" preload="none" muted loop playsinline></video>
                   <span class="studio-float-badge">▶ ${tag}</span>`
                : `<img src="${thumbSrc}" alt="${title}" loading="lazy" decoding="async" />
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
