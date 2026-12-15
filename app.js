(function () {
  const DATA = window.PORTFOLIO_DATA;
  let currentLang = "ar";
  let currentFilter = "all";

  const I18N = {
    ar: {
      navWork: "الأعمال",
      navSmst: "شركة SMST TRADING",
      navSocial: "سوشيال WADG TECH",
      navServices: "الخدمات",
      navAbout: "عنّي",
      navFaq: "الأسئلة",
      navContact: "تواصل معي",
      heroBadge: "متاح لمشاريع جديدة — مواقع • موشن جرافيك • إعلانات",
      heroTitle: "نصمم مواقع، فيديوهات موشن جرافيك وبوستات إعلانية تتجاوز المألوف",
      heroSubtitle:
        "أساعد العلامات التجارية والشركات على بناء حضور بصري متكامل باللون الأسود والهوية الحديثة — من أول الموقع الإلكتروني حتى فيديوهات الموشن جرافيك والريلز والحملات الإعلانية.",
      reelEyebrow: "HUSSEIN STUDIO • 3D SHOWCASE",
      reelTitle: "معرض تفاعلي لكل أعمالي: مواقع، فيديوهات وبوستات",
      reelDesc:
        "استعرض أعمال حقيقية مثل موقع روزيتا (ROSSETTA)، حملات إعلانات ويدج (Wadg Tech)، وموقع الشهادات في مكان واحد.",
      reelCta: "معاينة المشروع ↗",
      whatIDoLabel: "WHAT I DO — ماذا أقدم",
      whatIDoLead:
        "بدل ما تتعامل مع مصمم مواقع لوحده ومونتير لوحده ومصمم إعلانات لوحده — بقدملك منظومة بصرية متكاملة بتخلي موقعك، فيديوهاتك، وبوستاتك بيتكلموا نفس اللغة الاحترافية.",
      workKicker: "SELECTED WORK",
      workTitle: "مختارات من أعمالي",
      filterAll: "الكل",
      filterWeb: "تصاميم مواقع",
      filterVideo: "فيديوهات وموشن جرافيك",
      filterAds: "بوستات إعلانية",
      whyLabel: "WHY HUSSEIN — ليه تختارني",
      whyHeading: "دمج الذوق الإعلاني مع دقة تصميم الويب وحركة الفيديو.",
      whyCopy:
        "هدفي إن العميل لما يدخل موقعك أو يشوف إعلانك أو الريل بتاعك، يحس فوراً إنه قدام براند تقيل وموثوق — من غير تعقيد وبتركيز كامل على النتائج.",
      stat1: "مواقع + فيديوهات + بوستات إعلانية بهوية واحدة",
      stat2: "تصميم مخصص يناسب كل براند من الصفر",
      stat3: "جودة عرض عالية للريلز والمواقع على كل الشاشات",
      stat4: "التزام تام بمواعيد التسليم وسرعة التنفيذ",
      faqTitle: "أسئلة شائعة",
      faqSub: "كل اللي محتاج تعرفه قبل ما نبدأ مشروعك الجاي.",
      outroKicker: "HAVE A PROJECT IN MIND?",
      outroTitle: "عندك موقع، فيديو، أو حملة إعلانية عاوز تبدأها؟",
      outroDesc:
        "ابعتلي تفاصيل فكرتك وهنحولها لتصميم أسود شيك وحديث يرفع قيمة شغلك قدام عملائك.",
      outroBtnWa1: "واتساب 01129107520",
      outroBtnWa2: "واتساب 01030853611",
      outroBtnIg: "انستجرام @7_s_s_e_i_n_",
      outroBtnFb: "فيسبوك",
      footerNote: "تصميم مواقع • فيديوهات وموشن • بوستات إعلانية",
      footerHint: "مصمم بهوية سوداء مستوحاة من الاستوديوهات العالمية",
      cursorView: "عرض",
      cursorPlay: "تشغيل",
      modalClient: "العميل",
      modalRole: "الدور",
      modalVisit: "معاينة الرابط",
      modalNote:
        "ملاحظة: يمكنك استبدال المعاينة بصورتك أو فيديوك الحقيقي عبر وضع الملف في مجلد assets وتحديث data/projects.js"
    },
    en: {
      navWork: "Projects",
      navSmst: "SMST TRADING",
      navSocial: "WADG Social",
      navServices: "Services",
      navAbout: "About",
      navFaq: "FAQ",
      navContact: "Contact",
      heroBadge: "Available for new projects — Web • Motion Graphics • Ads",
      heroTitle: "Designing websites, motion graphics & ad campaigns beyond the ordinary",
      heroSubtitle:
        "Helping brands build a cohesive dark-luxury digital presence — from interactive websites to full motion graphics explainers, reels, and high-converting ad posters.",
      reelEyebrow: "HUSSEIN STUDIO • 3D SHOWCASE",
      reelTitle: "Interactive 3D Showcase: Web, Video & Ad Campaigns",
      reelDesc:
        "Explore real work including ROSSETTA e-commerce, WADG Tech ad campaigns, reels, and the Certificates Platform.",
      reelCta: "View Project ↗",
      whatIDoLabel: "WHAT I DO",
      whatIDoLead:
        "Instead of juggling separate freelancers for web, video, and ads — I craft one unified visual system so your website, reels, and campaigns speak the same sharp language.",
      workKicker: "SELECTED WORK",
      workTitle: "Selected Work",
      filterAll: "All",
      filterWeb: "Web Design",
      filterVideo: "Motion Graphics & Video",
      filterAds: "Ad Posters",
      whyLabel: "WHY HUSSEIN",
      whyHeading: "Blending advertising punch with sharp web craft and video rhythm.",
      whyCopy:
        "Every touchpoint — whether a landing page, a 15-second reel, or a social poster — is built to earn instant trust and move customers to act.",
      stat1: "Websites, video reels & ad creatives under one roof",
      stat2: "Custom-tailored visual direction built from scratch",
      stat3: "Crisp 4K motion & responsive UI on every screen",
      stat4: "Fast turnaround with dependable delivery milestones",
      faqTitle: "FAQ",
      faqSub: "Everything you need to know before starting your next project.",
      outroKicker: "HAVE A PROJECT IN MIND?",
      outroTitle: "Have a website, video, or ad campaign to launch?",
      outroDesc:
        "Share your vision and let's craft a bold, dark-themed digital experience that elevates your brand.",
      outroBtnWa1: "WhatsApp 01129107520",
      outroBtnWa2: "WhatsApp 01030853611",
      outroBtnIg: "Instagram @7_s_s_e_i_n_",
      outroBtnFb: "Facebook",
      footerNote: "Web Design • Video & Motion • Ad Posters",
      footerHint: "Dark editorial portfolio inspired by top digital studios",
      cursorView: "View",
      cursorPlay: "Play",
      modalClient: "Client",
      modalRole: "Role",
      modalVisit: "Visit Link",
      modalNote:
        "Tip: Drop your real screenshot or video inside assets/ and set its path in data/projects.js to replace this preview."
    }
  };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
  }

  function renderArtwork(project) {
    const title = currentLang === "ar" ? project.titleAr : project.titleEn;
    const previewImg = project.thumb || project.media;

    if (project.media && project.category === "web") {
      const domainLabel = project.domain || "web-showcase";
      const slideList =
        project.galleryThumbs && project.galleryThumbs.length > 1
          ? project.galleryThumbs
          : project.gallery && project.gallery.length > 1
          ? project.gallery
          : [previewImg];

      if (slideList.length > 1) {
        return `
          <div class="studio-stage">
            <div class="studio-browser">
              <div class="studio-browser-bar">
                <div class="studio-dots"><span></span><span></span><span></span></div>
                <span class="studio-domain">${domainLabel}</span>
                <span style="font-size:11px; color:rgba(255,255,255,0.55);">↗</span>
              </div>
              <div class="studio-browser-screen has-slideshow">
                ${slideList
                  .map(
                    (src, idx) =>
                      `<img class="card-slide-img ${idx === 0 ? "is-active" : ""}" src="${src}" alt="${title}" loading="lazy" decoding="async" />`
                  )
                  .join("")}
                <div class="card-slide-dots" aria-hidden="true">
                  ${slideList
                    .map((_, idx) => `<span class="card-slide-dot ${idx === 0 ? "is-active" : ""}"></span>`)
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="studio-stage">
          <div class="studio-browser">
            <div class="studio-browser-bar">
              <div class="studio-dots"><span></span><span></span><span></span></div>
              <span class="studio-domain">${domainLabel}</span>
              <span style="font-size:11px; color:rgba(255,255,255,0.55);">↗</span>
            </div>
            <div class="studio-browser-screen">
              <img src="${previewImg}" alt="${title}" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      `;
    }

    if (project.media && project.category === "video") {
      return `
        <div class="studio-stage">
          <div class="studio-video-frame">
            <video src="${project.media}" ${project.poster ? `poster="${project.poster}"` : ""} preload="none" muted loop playsinline></video>
            <span class="studio-float-badge">▶ ${currentLang === "ar" ? "فيديو" : "VIDEO"}</span>
          </div>
        </div>
      `;
    }

    if (project.media && project.category === "ads") {
      const slideList =
        project.galleryThumbs && project.galleryThumbs.length > 1
          ? project.galleryThumbs
          : project.gallery && project.gallery.length > 1
          ? project.gallery
          : [previewImg];
      const countBadge =
        slideList.length > 1
          ? `${slideList.length} ${currentLang === "ar" ? "تصاميم" : "Creations"}`
          : currentLang === "ar"
          ? "إعلان"
          : "Ad";

      if (slideList.length > 1) {
        return `
          <div class="studio-stage">
            <div class="studio-poster-frame has-slideshow">
              ${slideList
                .map(
                  (src, idx) =>
                    `<img class="card-slide-img ${idx === 0 ? "is-active" : ""}" src="${src}" alt="${title}" loading="lazy" decoding="async" />`
                )
                .join("")}
              <span class="studio-float-badge" style="z-index:4;">${countBadge}</span>
              <div class="card-slide-dots" aria-hidden="true">
                ${slideList
                  .map((_, idx) => `<span class="card-slide-dot ${idx === 0 ? "is-active" : ""}"></span>`)
                  .join("")}
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="studio-stage">
          <div class="studio-poster-frame">
            <img src="${previewImg}" alt="${title}" loading="lazy" decoding="async" />
            <span class="studio-float-badge">${countBadge}</span>
          </div>
        </div>
      `;
    }

    if (project.media) {
      return `<img src="${previewImg}" alt="${title}" loading="lazy" decoding="async" />`;
    }

    if (project.mediaType === "mockup-wadg") {
      return `
        <div class="mockup-canvas mockup-wadg">
          <div class="mockup-topbar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>wadgtech.com</span>
          </div>
          <div class="mockup-browser-body">
            <div class="stage-chip">WADG TECH • PERSONAL CARE</div>
            <div class="mockup-headline">Stay FOREVER Young, with WADG</div>
            <div class="mockup-subbar"></div>
            <div class="mockup-cards-row">
              <div class="mockup-mini-box">Serum 01</div>
              <div class="mockup-mini-box">Care Kit</div>
              <div class="mockup-mini-box">Reviews</div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mediaType === "mockup-certificates") {
      return `
        <div class="mockup-canvas mockup-certificates">
          <div class="mockup-topbar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>certificates-hub</span>
          </div>
          <div class="mockup-browser-body">
            <div class="stage-chip cyan">VERIFIED CREDENTIALS</div>
            <div class="mockup-headline">منصة إصدار وتوثيق الشهادات الرقمية</div>
            <div class="mockup-subbar"></div>
            <div class="mockup-cards-row">
              <div class="mockup-mini-box">ID #8492</div>
              <div class="mockup-mini-box">QR Verify</div>
              <div class="mockup-mini-box">Export PDF</div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mediaType === "mockup-video-wadg" || project.mediaType === "mockup-video-promo") {
      const cls = project.mediaType === "mockup-video-wadg" ? "mockup-video-wadg" : "mockup-video-promo";
      const label = project.mediaType === "mockup-video-wadg" ? "WADG REEL • 9:16" : "LAUNCH FILM • 16:9";
      return `
        <div class="mockup-canvas ${cls}">
          <div class="mockup-topbar">
            <span>${label}</span>
            <span>60 FPS • 4K</span>
          </div>
          <div class="mockup-play-center">▶</div>
          <div class="mockup-topbar">
            <span>00:00 / 00:45</span>
            <span>MOTION + EDIT</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="mockup-canvas ${project.mediaType}">
        <div class="mockup-topbar">
          <span>CAMPAIGN VISUALS</span>
          <span>1:1 • 4:5</span>
        </div>
        <div class="mockup-poster-stack">
          <div class="poster-tile">
            <strong>NEW DROP</strong>
            <span>Social Ad Creative</span>
          </div>
          <div class="poster-tile">
            <strong>50% OFF</strong>
            <span>High-Contrast Poster</span>
          </div>
        </div>
        <div class="mockup-topbar">
          <span>@wadgtech</span>
          <span>AD SERIES</span>
        </div>
      </div>
    `;
  }

  function renderServices() {
    const container = document.getElementById("services-list");
    container.innerHTML = DATA.services
      .map(
        (srv) => `
      <article class="service-card reveal">
        <div class="service-top">
          <span class="service-num">${srv.num}</span>
          <span aria-hidden="true" style="color:var(--muted)">↗</span>
        </div>
        <h3 class="service-title">${currentLang === "ar" ? srv.titleAr : srv.titleEn}</h3>
        <p class="service-desc">${currentLang === "ar" ? srv.descAr : srv.descEn}</p>
        <div class="service-tags">
          ${srv.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const list =
      currentFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === currentFilter);

    grid.innerHTML = list
      .map((project) => {
        const title = currentLang === "ar" ? project.titleAr : project.titleEn;
        const catLabel = currentLang === "ar" ? project.categoryLabelAr : project.categoryLabelEn;
        const summary = currentLang === "ar" ? project.summaryAr : project.summaryEn;
        const cursorLabel = project.category === "video" ? t("cursorPlay") : t("cursorView");
        const projectHref = project.customPage || `project.html?id=${encodeURIComponent(project.id)}`;

        return `
        <a class="project-card reveal" href="${projectHref}" data-id="${project.id}" data-cursor-text="${cursorLabel}" aria-label="${title}">
          <div class="project-media-wrap" style="background: radial-gradient(circle at top center, ${project.accent}24, rgba(14,14,18,0.88) 72%);">
            <div class="project-media-inner">
              ${renderArtwork(project)}
            </div>
          </div>
          <div class="project-meta">
            <div class="project-meta-top">
              <span class="project-cat-badge">${catLabel}</span>
              <span class="project-year">${project.year}</span>
            </div>
            <h3 class="project-title">${title}</h3>
            <p class="project-summary">${summary}</p>
          </div>
        </a>
      `;
      })
      .join("");

    observeReveals();
    bindCursorTargets();
    bindVideoHoverPreview();
    initCardSlideshows();
  }

  let cardSlideshowTimers = [];
  let cardSlideshowObserver = null;

  function initCardSlideshows() {
    cardSlideshowTimers.forEach((id) => clearInterval(id));
    cardSlideshowTimers = [];
    if (cardSlideshowObserver) {
      cardSlideshowObserver.disconnect();
      cardSlideshowObserver = null;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = Array.from(document.querySelectorAll("#projects-grid .has-slideshow"));
    if (!frames.length) return;

    const visibleSet = new Set();
    cardSlideshowObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    frames.forEach((frame, cardIdx) => {
      const imgs = Array.from(frame.querySelectorAll(".card-slide-img"));
      const dots = Array.from(frame.querySelectorAll(".card-slide-dot"));
      if (imgs.length < 2) return;

      let active = 0;
      let paused = false;
      const card = frame.closest(".project-card");

      if (card) {
        card.addEventListener("mouseenter", () => { paused = true; });
        card.addEventListener("mouseleave", () => { paused = false; });
      }

      cardSlideshowObserver.observe(frame);

      const intervalMs = 2600 + (cardIdx % 3) * 450;
      const timerId = setInterval(() => {
        if (document.hidden || paused || !visibleSet.has(frame)) return;
        imgs[active].classList.remove("is-active");
        if (dots[active]) dots[active].classList.remove("is-active");
        active = (active + 1) % imgs.length;
        imgs[active].classList.add("is-active");
        if (dots[active]) dots[active].classList.add("is-active");
      }, intervalMs);

      cardSlideshowTimers.push(timerId);
    });
  }

  function bindVideoHoverPreview() {
    document.querySelectorAll(".project-card video").forEach((vid) => {
      const card = vid.closest(".project-card");
      if (!card) return;
      card.addEventListener("mouseenter", () => {
        vid.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        vid.pause();
      });
    });
  }

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    list.innerHTML = DATA.faqs
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button class="faq-trigger" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${currentLang === "ar" ? item.qAr : item.qEn}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">
          <p style="margin:0;">${currentLang === "ar" ? item.aAr : item.aEn}</p>
        </div>
      </div>
    `
      )
      .join("");

    list.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("open");
        list.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function openModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const content = document.getElementById("modal-content");
    const title = currentLang === "ar" ? project.titleAr : project.titleEn;
    const summary = currentLang === "ar" ? project.summaryAr : project.summaryEn;
    const role = currentLang === "ar" ? project.roleAr : project.roleEn;
    const cat = currentLang === "ar" ? project.categoryLabelAr : project.categoryLabelEn;

    const galleryHtml =
      project.gallery && project.gallery.length > 1
        ? `<div style="display:flex; gap:10px; margin-bottom:18px; overflow-x:auto; padding-bottom:4px;">
            ${project.gallery
              .map(
                (src, idx) => `
              <button type="button" class="modal-thumb-btn" data-src="${src}" style="flex:0 0 112px; height:68px; border-radius:12px; overflow:hidden; border:2px solid ${
                  idx === 0 ? "var(--accent-cyan)" : "var(--border)"
                }; padding:0; background:#000;">
                <img src="${src}" alt="" style="width:100%; height:100%; object-fit:cover; display:block;" />
              </button>
            `
              )
              .join("")}
          </div>`
        : "";

    content.innerHTML = `
      <div class="modal-preview" id="modal-main-preview">${renderArtwork(project, true)}</div>
      ${galleryHtml}
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
        <span class="project-cat-badge">${cat}</span>
        <span class="project-year">${project.year}</span>
      </div>
      <h2 style="margin:0 0 10px; font-size:clamp(1.4rem, 3vw, 2rem); font-weight:800;">${title}</h2>
      <p style="margin:0 0 16px; color:var(--muted); font-size:15px;">${summary}</p>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px,1fr)); gap:12px; padding:14px; border-radius:16px; background:rgba(255,255,255,0.03); border:1px solid var(--border); font-size:13px;">
        <div><strong style="color:var(--muted); display:block;">${t("modalClient")}</strong><span>${project.client}</span></div>
        <div><strong style="color:var(--muted); display:block;">${t("modalRole")}</strong><span>${role}</span></div>
      </div>
      <div class="modal-deliverables">
        ${project.deliverables.map((d) => `<span class="tag-chip">${d}</span>`).join("")}
      </div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; margin-top:18px; padding-top:14px; border-top:1px solid var(--border);">
        <span style="font-size:12px; color:var(--muted); max-width:440px;">${t("modalNote")}</span>
        ${
          project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-light">${t("modalVisit")} ↗</a>`
            : ""
        }
      </div>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    content.querySelectorAll(".modal-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preview = document.getElementById("modal-main-preview");
        if (preview) {
          preview.innerHTML = `<img src="${btn.dataset.src}" alt="${title}" />`;
        }
        content.querySelectorAll(".modal-thumb-btn").forEach((b) => {
          b.style.borderColor = b === btn ? "var(--accent-cyan)" : "var(--border)";
        });
      });
    });
  }

  function closeModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.getElementById("lang-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    renderServices();
    renderProjects();
    renderFaqs();
    if (typeof renderCoverflow === "function") renderCoverflow();
    observeReveals();
  }

  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.in-view)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        el.classList.add("in-view");
      } else {
        io.observe(el);
      }
    });
  }

  // Smooth Cuberto-style Magnetic Cursor
  const cursor = document.getElementById("cursor");
  const cursorLabel = document.getElementById("cursor-label");
  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && cursor) {
    let cursorRaf = false;
    function tickCursor() {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      cursor.style.left = curX + "px";
      cursor.style.top = curY + "px";
      if (Math.abs(mouseX - curX) > 0.3 || Math.abs(mouseY - curY) > 0.3) {
        requestAnimationFrame(tickCursor);
      } else {
        cursorRaf = false;
      }
    }

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add("visible");
      if (!cursorRaf) {
        cursorRaf = true;
        requestAnimationFrame(tickCursor);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
  }

  function bindCursorTargets() {
    if (!cursor) return;
    document.querySelectorAll("[data-cursor-text]").forEach((el) => {
      el.onmouseenter = () => {
        const text =
          currentLang === "en" && el.dataset.cursorTextEn
            ? el.dataset.cursorTextEn
            : el.dataset.cursorText;
        cursorLabel.textContent = text;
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

  // Filters
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  // Language Toggle
  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    applyTranslations();
  });

  // Mobile Menu
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
  });
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    });
  });

  // Modal Close
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Per-letter smooth proximity magnification for HUSSEIN neon hero
  const neonWrap = document.getElementById("neon-name-wrap");
  const neonChars = Array.from(document.querySelectorAll(".neon-char"));
  if (
    neonWrap &&
    neonChars.length &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const scales = new Array(neonChars.length).fill(1);
    const lifts = new Array(neonChars.length).fill(0);
    let pointerActive = false;
    let px = 0;
    let py = 0;
    let rafRunning = false;

    function tickLetters() {
      let needsMore = false;
      const radius = 165;

      neonChars.forEach((ch, idx) => {
        let targetScale = 1;
        let targetLift = 0;

        if (pointerActive) {
          const rect = ch.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(px - cx, py - cy);
          if (dist < radius) {
            const strength = Math.pow(1 - dist / radius, 1.5);
            targetScale = 1 + 0.36 * strength;
            targetLift = -10 * strength;
          }
        }

        scales[idx] += (targetScale - scales[idx]) * 0.22;
        lifts[idx] += (targetLift - lifts[idx]) * 0.22;

        if (Math.abs(targetScale - scales[idx]) > 0.001 || Math.abs(targetLift - lifts[idx]) > 0.02) {
          needsMore = true;
        } else {
          scales[idx] = targetScale;
          lifts[idx] = targetLift;
        }

        ch.style.transform = `translate3d(0, ${lifts[idx].toFixed(2)}px, 0) scale(${scales[idx].toFixed(3)})`;
      });

      if (pointerActive || needsMore) {
        requestAnimationFrame(tickLetters);
      } else {
        rafRunning = false;
      }
    }

    function ensureTick() {
      if (!rafRunning) {
        rafRunning = true;
        requestAnimationFrame(tickLetters);
      }
    }

    window.addEventListener("mousemove", (e) => {
      const box = neonWrap.getBoundingClientRect();
      const pad = 80;
      const inside =
        e.clientX >= box.left - pad &&
        e.clientX <= box.right + pad &&
        e.clientY >= box.top - pad &&
        e.clientY <= box.bottom + pad;

      if (inside) {
        pointerActive = true;
        px = e.clientX;
        py = e.clientY;
        ensureTick();
      } else if (pointerActive) {
        pointerActive = false;
        ensureTick();
      }
    });

    document.addEventListener("mouseleave", () => {
      if (pointerActive) {
        pointerActive = false;
        ensureTick();
      }
    });
  }

  // 3D Perspective Coverflow Showcase
  const CF_SLIDES = [
    {
      titleAr: "موقع روزيتا — ROSSETTA",
      titleEn: "Rosetta — Bouquets & Gifts Store",
      tagAr: "موقع ويب",
      tagEn: "Web Store",
      subAr: "متجر إلكتروني متكامل لبوكيهات الورد الستان واستوديو تصميم الهدية",
      subEn: "Full e-commerce store with live gift customizer & admin panel",
      img: "assets/thumbs/rosetta-web.webp",
      href: "project.html?id=rosetta-web",
      isVideo: false
    },
    {
      titleAr: "موقع ويدج تيك — WADG TECH",
      titleEn: "WADG TECH — Skincare Storefront",
      tagAr: "متجر ويب",
      tagEn: "Web Design",
      subAr: "متجر مستحضرات العناية بالبشرة ثنائي اللغة مع وضع ليلي وبناء روتين",
      subEn: "Bilingual skincare store with dark mode & AM/PM routine builder",
      img: "assets/thumbs/wadg-web.webp",
      href: "project.html?id=wadg-web",
      isVideo: false
    },
    {
      titleAr: "بروشور WADG TECH — تصميم ثلاثي الطيّات",
      titleEn: "WADG TECH — Trifold Print Brochure",
      tagAr: "بروشور ومطبوعات",
      tagEn: "Print Brochure",
      subAr: "تصميم بروشور مطبوع ثلاثي الطيّات بنسختين وموكاب عرض احترافي (8 لقطات)",
      subEn: "Double-sided trifold brochure design with realistic studio mockups",
      img: "assets/thumbs/wadg-brochure/01-green-mockup.webp",
      href: "project.html?id=wadg-brochure",
      isVideo: false
    },
    {
      titleAr: "دولاب المعمل 3D — SMST Lab Cabinet",
      titleEn: "SMST Lab Cabinet — 3D Lab Inventory",
      tagAr: "تطبيق ويب 3D",
      tagEn: "3D Web App",
      subAr: "محاكاة ثلاثية الأبعاد واقعية للمعمل بالكامل تضم 15 وحدة و503 مادة خام",
      subEn: "Interactive Three.js 3D digital twin of the lab indexing 503 raw materials",
      img: "assets/thumbs/smst-lab-hero.webp",
      href: "project.html?id=smst-lab-cabinet",
      isVideo: false
    },
    {
      titleAr: "تطبيق الشهادات — SMST Trading COA",
      titleEn: "SMST Trading — COA Archive App",
      tagAr: "تطبيق ويب",
      tagEn: "Web App",
      subAr: "تطبيق أوفلاين يضم 144 منتجاً للبحث الفوري عن شهادات التحليل",
      subEn: "Offline-first web app indexing 144 products with instant search",
      img: "assets/thumbs/smst-coa-hero.webp",
      href: "project.html?id=certificates-platform",
      isVideo: false
    },
    {
      titleAr: "أعمال شركة SMST TRADING — البورتفوليو",
      titleEn: "SMST TRADING — Company Portfolio",
      tagAr: "18 شريحة + PDF",
      tagEn: "Company Profile",
      subAr: "العرض التعريفي الكامل (18 شريحة + PDF)، 19 بوستر إعلاني و8 فيديوهات",
      subEn: "Full 18-slide corporate portfolio (+ PDF), 19 ad posters & 8 videos",
      img: "assets/thumbs/smst-trading/profile-01.webp",
      href: "smst-trading.html",
      isVideo: false
    },
    {
      titleAr: "إعلانات منتجات SMST — KOEL & Lipomize",
      titleEn: "SMST TRADING — Product Campaigns",
      tagAr: "19 بوستر إعلاني",
      tagEn: "B2B Ads",
      subAr: "حملات بصرية لمنتجات Lipomize وصبغات KOEL ومستخلصات Romat",
      subEn: "B2B ad campaigns for Lipomize actives, KOEL dyes & Romat botanicals",
      img: "assets/thumbs/smst-trading/ad-01-sunset-yellow.webp",
      href: "smst-trading.html",
      isVideo: false
    },
    {
      titleAr: "موشن جرافيك شركة SMST TRADING",
      titleEn: "SMST TRADING — B2B Motion Reels",
      tagAr: "8 فيديوهات موشن",
      tagEn: "Motion Reels",
      subAr: "فيديوهات موشن تقنية وعروض 3D بالعربي والإنجليزي لمنتجات SMST",
      subEn: "Technical motion explainers & 3D product reels for SMST Trading",
      img: "assets/thumbs/smst-trading/vid-01-romat-hair-growth-ar-poster.webp",
      href: "project.html?id=smst-motion-reels",
      isVideo: true
    },
    {
      titleAr: "تصاميم سوشيال ميديا WADG TECH",
      titleEn: "WADG TECH — Social Media Collection",
      tagAr: "20 بوستر + 6 ريلز",
      tagEn: "Social Gallery",
      subAr: "معرض مستقل يضم 26 تصميماً وفيديو ريلز لحملات العناية بالبشرة",
      subEn: "Dedicated gallery featuring 20 ad posters & 6 commercial reels",
      img: "assets/thumbs/wadg-social/01-serum-radiance.webp",
      href: "wadg-social.html",
      isVideo: false
    },
    {
      titleAr: "بروشور WADG TECH — النسخة الباستيل والموكاب",
      titleEn: "WADG TECH Brochure — Pastel Edition",
      tagAr: "موكاب مطبوعات",
      tagEn: "Brochure Mockup",
      subAr: "النسخة الباستيل الهادئة للبروشور الثلاثي مع موكاب العرض اليدوي",
      subEn: "Soft pastel trifold brochure edition with editorial hand-held mockup",
      img: "assets/thumbs/wadg-brochure/03-hands-front.webp",
      href: "project.html?id=wadg-brochure",
      isVideo: false
    },
    {
      titleAr: "كريم الليل — إعلان العناية الليلية",
      titleEn: "Night Cream — Moonlit Campaign",
      tagAr: "تصميم إعلاني",
      tagEn: "Ad Poster",
      subAr: "إخراج بصري ليلي فاخر ضمن باقة سوشيال ميديا WADG TECH",
      subEn: "Luxury nocturnal poster from the WADG TECH campaign",
      img: "assets/thumbs/wadg-social/02-night-moonlit.webp",
      href: "wadg-social.html",
      isVideo: false
    },
    {
      titleAr: "جل كريم العين — العناية المتقدمة",
      titleEn: "Eye Treatment Gel Cream Ad",
      tagAr: "سوشيال ميديا",
      tagEn: "Ad Poster",
      subAr: "تصميم تفصيلي لمحيط العين والمكونات النشطة",
      subEn: "Macro eye contour visual with active ingredient breakdown",
      img: "assets/thumbs/wadg-social/05-eye-luxury.webp",
      href: "wadg-social.html",
      isVideo: false
    },
    {
      titleAr: "فيديو دعائي وإعلانات WADG TECH",
      titleEn: "WADG TECH — Commercial Promo Film",
      tagAr: "فيديو دعائي",
      tagEn: "Promo Video",
      subAr: "فيديو دعائي احترافي مدمج داخل واجهة متجر WADG TECH",
      subEn: "Motion promo banner crafted for WADG TECH skincare",
      img: "assets/thumbs/wadg-promo-video-poster.webp",
      href: "project.html?id=wadg-promo-video",
      isVideo: true
    },
    {
      titleAr: "موشن جرافيك 3D — الإنسان في عصر التكنولوجيا",
      titleEn: "3D Motion Graphics — Humans in the Tech Era",
      tagAr: "موشن جرافيك 3D",
      tagEn: "Motion Graphics",
      subAr: "فيديو موشن جرافيك تعليمي متكامل بمشاهد 3D وخرائط ذهنية متحركة",
      subEn: "Full 2-minute HD educational motion graphics explainer in 3D style",
      img: "assets/thumbs/motion-graphics/mg-01-tech-human-3d-poster.webp",
      href: "project.html?id=motion-tech-human-3d",
      isVideo: true
    },
    {
      titleAr: "موشن جرافيك بتعليق صوتي — الإنسان في عصر التكنولوجيا",
      titleEn: "Voiceover Motion Graphics — Editorial Edition",
      tagAr: "موشن بتعليق صوتي",
      tagEn: "Motion + VO",
      subAr: "موشن جرافيك احترافي بتعليق صوتي عربي متزامن وهوية تحريرية راقية",
      subEn: "HD editorial motion graphics synced with Arabic voiceover narration",
      img: "assets/thumbs/motion-graphics/mg-02-tech-human-voiceover-poster.webp",
      href: "project.html?id=motion-tech-human-vo",
      isVideo: true
    }
  ];

  let cfIndex = 0;
  let cfPos = 0;
  let cfTarget = 0;
  let cfRaf = null;
  let cfSnapTimer = null;
  let cfSlidesEls = [];
  let cfAuto = true;
  let cfTimer = null;
  const cfViewport = document.getElementById("cf-viewport");
  const cfDots = document.getElementById("cf-dots");
  const cfCounter = document.getElementById("cf-counter");
  const cfActiveInfo = document.getElementById("cf-active-info");
  const cfPlayBtn = document.getElementById("cf-play-toggle");

  function wrapIndex(n) {
    const total = CF_SLIDES.length;
    return ((n % total) + total) % total;
  }

  function shortestDelta(from, to) {
    const total = CF_SLIDES.length;
    let d = ((to - from) % total + total) % total;
    if (d > total / 2) d -= total;
    return d;
  }

  function applyCoverflowTransforms(pos) {
    const total = CF_SLIDES.length;
    const isMobile = window.innerWidth <= 768;

    cfSlidesEls.forEach((el, i) => {
      let d = ((i - pos) % total + total) % total;
      if (d > total / 2) d -= total;
      const absD = Math.abs(d);
      const sign = d < 0 ? -1 : d > 0 ? 1 : 0;

      let shiftPct, tz, scale, rotY, opacity, visible;
      if (isMobile) {
        shiftPct = sign * (72 * Math.min(absD, 1) + 52 * Math.max(0, absD - 1));
        tz = -180 * Math.min(absD, 1.5);
        scale = Math.max(0.62, 1 - 0.2 * Math.min(absD, 1.5));
        rotY = -sign * 20 * Math.min(absD, 1.2);
        opacity = absD >= 1.55 ? 0 : Math.max(0, 1 - 0.28 * Math.min(absD, 1) - 1.3 * Math.max(0, absD - 1));
        visible = absD < 1.35;
      } else {
        shiftPct =
          sign *
          (68 * Math.min(absD, 1) +
            54 * Math.max(0, Math.min(absD - 1, 1)) +
            46 * Math.max(0, absD - 2));
        tz = -(
          140 * Math.min(absD, 1) +
          120 * Math.max(0, Math.min(absD - 1, 1)) +
          110 * Math.max(0, absD - 2)
        );
        scale = Math.max(
          0.48,
          1 -
            0.16 * Math.min(absD, 1) -
            0.13 * Math.max(0, Math.min(absD - 1, 1)) -
            0.11 * Math.max(0, absD - 2)
        );
        rotY =
          -sign *
          (22 * Math.min(absD, 1) +
            10 * Math.max(0, Math.min(absD - 1, 1)) +
            8 * Math.max(0, Math.min(absD - 2, 1)));
        opacity =
          absD >= 3.7
            ? 0
            : Math.max(
                0,
                1 -
                  0.22 * Math.min(absD, 1) -
                  0.28 * Math.max(0, Math.min(absD - 1, 1)) -
                  0.22 * Math.max(0, Math.min(absD - 2, 1)) -
                  0.4 * Math.max(0, absD - 3)
              );
        visible = absD < 3.45;
      }

      const tx = -50 + shiftPct;
      if (!visible && opacity <= 0.005) {
        if (el.dataset.cfHidden !== "1") {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          el.classList.remove("is-active");
          el.dataset.cfHidden = "1";
        }
        return;
      }
      if (el.dataset.cfHidden === "1") {
        el.style.visibility = "visible";
        el.dataset.cfHidden = "0";
      }
      el.style.transform = `translate3d(${tx.toFixed(2)}%, 0, ${tz.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg)`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(100 - absD * 15));
      el.style.pointerEvents = visible ? "auto" : "none";
      el.classList.toggle("is-active", absD < 0.45);
    });
  }

  function updateCoverflowUI(idx) {
    const total = CF_SLIDES.length;
    if (cfDots) {
      cfDots.querySelectorAll(".cf-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === idx);
      });
    }

    if (cfCounter) {
      cfCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    const active = CF_SLIDES[idx];
    if (cfActiveInfo && active) {
      const title = currentLang === "ar" ? active.titleAr : active.titleEn;
      const sub = currentLang === "ar" ? active.subAr : active.subEn;
      cfActiveInfo.innerHTML = `
        <a href="${active.href}" class="pill-btn pill-btn-light" style="padding:8px 18px; font-size:13px;">${t("reelCta")}</a>
        <div>
          <div class="cf-active-title">${title}</div>
          <div class="cf-active-sub">${sub}</div>
        </div>
      `;
    }
  }

  function tickCoverflow() {
    const diff = cfTarget - cfPos;
    if (Math.abs(diff) > 0.0008) {
      cfPos += diff * 0.095;
    } else {
      cfPos = cfTarget;
    }

    applyCoverflowTransforms(cfPos);

    const nearest = wrapIndex(Math.round(cfPos));
    if (nearest !== cfIndex) {
      cfIndex = nearest;
      updateCoverflowUI(cfIndex);
    }

    if (Math.abs(cfTarget - cfPos) > 0.0008) {
      cfRaf = requestAnimationFrame(tickCoverflow);
    } else {
      cfRaf = null;
    }
  }

  function ensureCfTick() {
    if (!cfRaf) {
      cfRaf = requestAnimationFrame(tickCoverflow);
    }
  }

  function renderCoverflow() {
    if (!cfViewport) return;
    const total = CF_SLIDES.length;
    const isMobile = window.innerWidth <= 900;
    cfViewport.innerHTML = CF_SLIDES.map((s, i) => {
      const title = currentLang === "ar" ? s.titleAr : s.titleEn;
      const tag = currentLang === "ar" ? s.tagAr : s.tagEn;
      const eager = isMobile ? i < 2 : i < 4 || i >= total - 3;
      return `
        <a class="cf-slide" href="${s.href}" data-cf-idx="${i}" aria-label="${title}" draggable="false">
          <div class="cf-slide-media">
            <img src="${s.img}" alt="${title}" loading="${eager ? "eager" : "lazy"}" decoding="async" draggable="false" />
            <span class="cf-slide-tag">${tag}</span>
            ${s.isVideo ? '<span class="cf-play-pill" aria-hidden="true">▶</span>' : ""}
          </div>
        </a>
      `;
    }).join("");

    cfSlidesEls = Array.from(cfViewport.querySelectorAll(".cf-slide"));

    cfSlidesEls.forEach((el) => {
      el.addEventListener("click", (e) => {
        const idx = Number(el.dataset.cfIdx);
        if (idx !== cfIndex) {
          e.preventDefault();
          cfGoTo(idx);
          resetCfTimer();
        }
      });
    });

    if (cfDots) {
      cfDots.innerHTML = CF_SLIDES.map(
        (_, i) => `<button type="button" class="cf-dot" data-cf-dot="${i}" aria-label="Slide ${i + 1}"></button>`
      ).join("");
      cfDots.querySelectorAll(".cf-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          cfGoTo(Number(dot.dataset.cfDot));
          resetCfTimer();
        });
      });
    }

    applyCoverflowTransforms(cfPos);
    updateCoverflowUI(cfIndex);
  }

  function cfGoTo(idx) {
    const targetWrapped = wrapIndex(idx);
    const delta = shortestDelta(wrapIndex(Math.round(cfTarget)), targetWrapped);
    cfTarget = Math.round(cfTarget) + delta;
    ensureCfTick();
  }

  function cfStep(delta) {
    cfTarget = Math.round(cfTarget) + delta;
    ensureCfTick();
  }

  let cfInViewport = true;
  function resetCfTimer() {
    if (cfTimer) clearInterval(cfTimer);
    if (cfAuto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cfTimer = setInterval(() => {
        if (!document.hidden && cfInViewport && !document.body.classList.contains("intro-active")) cfStep(1);
      }, 3600);
    }
  }

  const cfPrevBtn = document.getElementById("cf-prev");
  const cfNextBtn = document.getElementById("cf-next");
  if (cfPrevBtn) cfPrevBtn.addEventListener("click", () => { cfStep(-1); resetCfTimer(); });
  if (cfNextBtn) cfNextBtn.addEventListener("click", () => { cfStep(1); resetCfTimer(); });
  if (cfPlayBtn) {
    cfPlayBtn.addEventListener("click", () => {
      cfAuto = !cfAuto;
      cfPlayBtn.textContent = cfAuto ? "❚❚" : "▶";
      resetCfTimer();
    });
  }

  // Smooth Mouse-Follow Motion on Coverflow Viewport (move right -> slides move right, move left -> slides move left)
  if (cfViewport && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let lastMouseX = null;

    cfViewport.addEventListener("mouseenter", (e) => {
      lastMouseX = e.clientX;
      if (cfTimer) clearInterval(cfTimer);
    });

    cfViewport.addEventListener("mousemove", (e) => {
      if (lastMouseX === null) {
        lastMouseX = e.clientX;
        return;
      }
      const dx = e.clientX - lastMouseX;
      lastMouseX = e.clientX;
      if (Math.abs(dx) < 1) return;

      // Moving mouse right (dx > 0) shifts slides right (decreases cfTarget);
      // moving mouse left (dx < 0) shifts slides left (increases cfTarget).
      const pxPerSlide = Math.max(300, Math.min(440, cfViewport.clientWidth * 0.32));
      cfTarget -= dx / pxPerSlide;
      ensureCfTick();

      if (cfSnapTimer) clearTimeout(cfSnapTimer);
      cfSnapTimer = setTimeout(() => {
        cfTarget = Math.round(cfTarget);
        ensureCfTick();
      }, 260);
    });

    cfViewport.addEventListener("mouseleave", () => {
      lastMouseX = null;
      if (cfSnapTimer) clearTimeout(cfSnapTimer);
      cfTarget = Math.round(cfTarget);
      ensureCfTick();
    });
  }

  const heroShowcaseEl = document.getElementById("hero-showcase");
  if (heroShowcaseEl) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          cfInViewport = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      ).observe(heroShowcaseEl);
    }

    heroShowcaseEl.addEventListener("mouseenter", () => {
      if (cfTimer) clearInterval(cfTimer);
    });
    heroShowcaseEl.addEventListener("mouseleave", () => {
      resetCfTimer();
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchLastX = 0;
    let touchAxis = null;
    heroShowcaseEl.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
      touchLastX = touchStartX;
      touchAxis = null;
      if (cfTimer) clearInterval(cfTimer);
    }, { passive: true });
    heroShowcaseEl.addEventListener("touchmove", (e) => {
      const x = e.changedTouches[0].clientX;
      const y = e.changedTouches[0].clientY;
      if (!touchAxis) {
        const ax = Math.abs(x - touchStartX);
        const ay = Math.abs(y - touchStartY);
        if (ax < 6 && ay < 6) return;
        touchAxis = ax > ay ? "x" : "y";
      }
      if (touchAxis !== "x") return;
      const dx = x - touchLastX;
      touchLastX = x;
      cfTarget -= dx / 210;
      ensureCfTick();
    }, { passive: true });
    heroShowcaseEl.addEventListener("touchend", () => {
      if (touchAxis === "x") {
        cfTarget = Math.round(cfTarget);
        ensureCfTick();
      }
      touchAxis = null;
      resetCfTimer();
    }, { passive: true });
  }

  // Pause Hero Neon CSS animation when scrolled off-screen to save CPU/GPU
  if (neonWrap && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        neonWrap.classList.toggle("neon-paused", !entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    ).observe(neonWrap);
  }

  window.addEventListener("resize", () => {
    if (cfSlidesEls.length) applyCoverflowTransforms(cfPos);
  });

  // Full-Screen 10-Second Smoky Intro Splash Controller
  (function initIntroSplash() {
    const splash = document.getElementById("intro-splash");
    if (!splash) {
      document.body.classList.remove("intro-active");
      return;
    }

    if (window.location.hash && window.location.hash !== "#top") {
      splash.style.display = "none";
      splash.setAttribute("aria-hidden", "true");
      document.body.classList.remove("intro-active");
      return;
    }

    const countdownEl = document.getElementById("intro-countdown");
    const skipBtn = document.getElementById("intro-skip-btn");
    const DURATION_MS = 5000;
    let remainingSec = 5;
    let dismissed = false;

    const tickInterval = setInterval(() => {
      remainingSec = Math.max(1, remainingSec - 1);
      if (countdownEl) countdownEl.textContent = `${String(remainingSec).padStart(2, "0")}s`;
    }, 1000);

    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      clearInterval(tickInterval);
      clearTimeout(autoTimer);

      splash.classList.add("is-exiting");
      document.body.classList.remove("intro-active");

      setTimeout(() => {
        splash.style.display = "none";
        splash.setAttribute("aria-hidden", "true");
      }, 1050);
    }

    const autoTimer = setTimeout(dismissIntro, DURATION_MS);

    if (skipBtn) skipBtn.addEventListener("click", dismissIntro);
    document.addEventListener("keydown", (e) => {
      if (!dismissed && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
        dismissIntro();
      }
    });
  })();

  // Init
  applyTranslations();
  bindCursorTargets();
  resetCfTimer();
})();
