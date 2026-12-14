(function () {
  const DATA = window.PORTFOLIO_DATA;
  const root = document.getElementById("project-page-root");
  const langBtn = document.getElementById("lang-toggle");
  let currentLang = "ar";

  const LABELS = {
    ar: {
      navWork: "الأعمال",
      navSmst: "شركة SMST TRADING",
      navSocial: "سوشيال WADG TECH",
      navServices: "الخدمات",
      navAbout: "عنّي",
      navFaq: "الأسئلة",
      navContact: "تواصل معي",
      back: "← العودة لجميع الأعمال",
      visitLive: "زيارة الموقع مباشرة ↗",
      offlineBadge: "تطبيق داخلي يعمل أوفلاين بدون إنترنت",
      motionBadge: "إنتاج وموشن جرافيك أصلي — HD 720p",
      client: "العميل",
      role: "الدور والتنفيذ",
      year: "السنة",
      deliverables: "المخرجات والتقنيات",
      highlights: "أبرز مميزات المشروع",
      nextProject: "المشروع التالي",
      notFound: "المشروع غير موجود",
      previewTab: "معاينة حية"
    },
    en: {
      navWork: "Projects",
      navSmst: "SMST TRADING",
      navSocial: "WADG Social",
      navServices: "Services",
      navAbout: "About",
      navFaq: "FAQ",
      navContact: "Contact",
      back: "← Back to All Work",
      visitLive: "Visit Live Website ↗",
      offlineBadge: "Offline Desktop & Internal Web App",
      motionBadge: "Original Motion Graphics Production — HD 720p",
      client: "Client",
      role: "Role & Scope",
      year: "Year",
      deliverables: "Deliverables",
      highlights: "Key Project Highlights",
      nextProject: "Next Project",
      notFound: "Project not found",
      previewTab: "Live Preview"
    }
  };

  function getSelectedProject() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const projects = DATA.projects || [];
    const idx = projects.findIndex((p) => p.id === id);
    if (idx === -1) return { project: projects[0], next: projects[1] || projects[0] };
    return {
      project: projects[idx],
      next: projects[(idx + 1) % projects.length]
    };
  }

  function renderStageContent(project, activeSrc) {
    const title = currentLang === "ar" ? project.titleAr : project.titleEn;
    if (project.category === "video" && /\.(mp4|webm|mov)$/i.test(activeSrc)) {
      return `<video src="${activeSrc}" controls autoplay playsinline></video>`;
    }
    if (project.category === "web" && activeSrc) {
      return `
        <div class="studio-browser-bar">
          <div class="studio-dots"><span></span><span></span><span></span></div>
          <span class="studio-domain">${project.domain || "showcase"}</span>
          <span style="font-size:11px; color:rgba(255,255,255,0.55);">↗</span>
        </div>
        <div class="studio-browser-screen">
          <img src="${activeSrc}" alt="${title}" />
        </div>
      `;
    }
    return `<img src="${activeSrc}" alt="${title}" />`;
  }

  function renderPage() {
    const L = LABELS[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    langBtn.textContent = currentLang === "ar" ? "EN" : "عربي";

    document.querySelectorAll("[data-nav]").forEach((el) => {
      const k = el.getAttribute("data-nav");
      const map = {
        work: L.navWork,
        smst: L.navSmst,
        social: L.navSocial,
        services: L.navServices,
        about: L.navAbout,
        faq: L.navFaq,
        contact: L.navContact
      };
      if (map[k]) el.textContent = map[k];
    });
    const footerBack = document.getElementById("footer-back-link");
    if (footerBack) footerBack.textContent = L.back;

    const { project, next } = getSelectedProject();
    if (!project) {
      root.innerHTML = `<p>${L.notFound}</p>`;
      return;
    }

    const title = currentLang === "ar" ? project.titleAr : project.titleEn;
    const summary = currentLang === "ar" ? project.summaryAr : project.summaryEn;
    const role = currentLang === "ar" ? project.roleAr : project.roleEn;
    const cat = currentLang === "ar" ? project.categoryLabelAr : project.categoryLabelEn;
    const highlights = currentLang === "ar" ? project.highlightsAr || [] : project.highlightsEn || [];
    const nextTitle = currentLang === "ar" ? next.titleAr : next.titleEn;

    document.title = `${title} — HUSSEIN`;

    const projectUrl = `https://7ssein-portfolio.pages.dev/project.html?id=${encodeURIComponent(project.id)}`;
    const canonicalEl = document.getElementById("canonical-link") || document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", projectUrl);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && summary) metaDesc.setAttribute("content", summary);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${title} — HUSSEIN`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && summary) ogDesc.setAttribute("content", summary);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", projectUrl);

    let ldEl = document.getElementById("project-jsonld");
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.type = "application/ld+json";
      ldEl.id = "project-jsonld";
      document.head.appendChild(ldEl);
    }
    const imgPath = project.thumb || (project.mediaType === "image" ? project.media : "assets/og-preview-v2.jpg");
    ldEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "name": title,
          "description": summary,
          "url": projectUrl,
          "image": `https://7ssein-portfolio.pages.dev/${imgPath.replace(/^\/+/, "")}`,
          "creator": { "@type": "Person", "name": "HUSSEIN", "url": "https://7ssein-portfolio.pages.dev/" },
          "datePublished": project.year || "2026"
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "الرئيسية — HUSSEIN", "item": "https://7ssein-portfolio.pages.dev/" },
            { "@type": "ListItem", "position": 2, "name": title, "item": projectUrl }
          ]
        }
      ]
    });

    const gallery = project.gallery && project.gallery.length ? project.gallery : project.media ? [project.media] : [];

    root.innerHTML = `
      <a href="index.html#work" class="back-link-pill">${L.back}</a>

      <section class="project-case-header">
        <div class="project-case-top">
          <span class="project-cat-badge">${cat}</span>
          <span class="project-year">${project.year}</span>
          ${project.domain ? `<span class="project-url-chip">${project.domain}</span>` : ""}
        </div>

        <h1 class="project-case-title">${title}</h1>
        <p class="project-case-summary">${summary}</p>

        <div class="project-case-actions">
          ${
            project.liveUrl
              ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-light magnetic" data-cursor="pill">${L.visitLive}</a>`
              : `<span class="project-url-chip">${project.category === "video" ? L.motionBadge : L.offlineBadge}</span>`
          }
          <a href="index.html#contact" class="pill-btn pill-btn-ghost magnetic" data-cursor="pill">${L.navContact}</a>
        </div>
      </section>

      <section class="project-case-stage">
        <div class="project-case-frame" id="case-main-frame">
          ${renderStageContent(project, project.media)}
        </div>
        ${
          gallery.length > 1
            ? `<div class="project-gallery-strip">
                ${gallery
                  .map(
                    (src, idx) => {
                      const thumbSrc = (project.galleryThumbs && project.galleryThumbs[idx]) || src;
                      return `
                  <button type="button" class="gallery-thumb-btn ${idx === 0 ? "active" : ""}" data-src="${src}" aria-label="Preview ${idx + 1}">
                    <img src="${thumbSrc}" alt="" />
                  </button>
                `;
                    }
                  )
                  .join("")}
              </div>`
            : ""
        }
      </section>

      <section class="project-details-grid">
        <div class="detail-panel">
          <div class="detail-meta-list">
            <div class="detail-meta-item">
              <strong>${L.client}</strong>
              <span>${project.client}</span>
            </div>
            <div class="detail-meta-item">
              <strong>${L.role}</strong>
              <span>${role}</span>
            </div>
            <div class="detail-meta-item">
              <strong>${L.year}</strong>
              <span>${project.year}</span>
            </div>
            <div class="detail-meta-item">
              <strong>${L.deliverables}</strong>
              <div class="service-tags" style="margin-top:8px;">
                ${project.deliverables.map((d) => `<span class="tag-chip">${d}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="detail-panel">
          <h2 style="margin:0; font-size:20px; font-weight:800;">${L.highlights}</h2>
          <ul class="highlights-list">
            ${highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          ${
            project.liveUrl
              ? `<div style="margin-top:24px; padding-top:18px; border-top:1px solid var(--border); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
                  <span style="font-family:'Space Grotesk',monospace; font-size:13px; color:var(--muted);">${project.liveUrl}</span>
                  <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-light">${L.visitLive}</a>
                </div>`
              : ""
          }
        </div>
      </section>

      <a href="project.html?id=${encodeURIComponent(next.id)}" class="next-project-bar">
        <div>
          <span class="section-kicker" style="margin-bottom:4px;">${L.nextProject}</span>
          <strong style="font-size:20px;">${nextTitle}</strong>
        </div>
        <span class="pill-btn pill-btn-ghost">→</span>
      </a>
    `;

    root.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const frame = document.getElementById("case-main-frame");
        if (frame) frame.innerHTML = renderStageContent(project, btn.dataset.src);
        root.querySelectorAll(".gallery-thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  // Smooth Cursor
  const cursor = document.getElementById("cursor");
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

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    renderPage();
  });

  renderPage();
})();
