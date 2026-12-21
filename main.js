/* Clover Project — Minimal Vanilla JS (v10)
 * 1. Bilingual EN/EL switch (English default, equal meaning)
 * 2. Crisp sliding nav pill (distinct on hover, focus, click & active scroll section)
 * 3. Botanical Field Lens scroll & pointer depth (transform & opacity only)
 * 4. Data-driven Projects & Team renderers (reads projects-data.js & team-data.js)
 * 5. Calm editorial IntersectionObserver reveals
 */

(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );
  const mobileQuery = window.matchMedia("(max-width: 739px)");

  let currentLang = "en";

  /* ------------------------------------------------------------------------
     1. Join CTA Binding (External Google Form link + clean fallback)
     ------------------------------------------------------------------------ */
  const joinBtn = document.getElementById("join-form-cta");
  const joinNotice = document.getElementById("join-pending-notice");
  const config = window.CLOVER_CONFIG || {};

  if (joinBtn) {
    const formUrl = (config.googleFormUrl || "").trim();
    if (formUrl) {
      joinBtn.href = formUrl;
      joinBtn.target = "_blank";
      joinBtn.rel = "noopener noreferrer";
    } else {
      joinBtn.href = "#join";
      joinBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (joinNotice) {
          joinNotice.hidden = false;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Data-Driven Projects Renderer (reads site/projects-data.js)
     ------------------------------------------------------------------------ */
  function renderProjects(lang) {
    const section = document.getElementById("projects");
    const grid = document.getElementById("projects-grid");
    const navItem = document.getElementById("nav-projects-item");
    const mobileNavItem = document.getElementById("mobile-nav-projects-item");
    const dict = window.CLOVER_COPY && window.CLOVER_COPY[lang];
    if (!section || !grid || !dict) return;

    const list = Array.isArray(window.CLOVER_PROJECTS)
      ? window.CLOVER_PROJECTS
      : [];

    if (list.length === 0) {
      section.hidden = true;
      if (navItem) navItem.hidden = true;
      if (mobileNavItem) mobileNavItem.hidden = true;
      return;
    }

    section.hidden = false;
    if (navItem) navItem.hidden = false;
    if (mobileNavItem) mobileNavItem.hidden = false;
    grid.innerHTML = "";

    list.forEach((proj) => {
      const titleText =
        typeof proj.title === "string"
          ? proj.title
          : (proj.title && (proj.title[lang] || proj.title.en)) || "";
      const statusText =
        typeof proj.status === "string"
          ? proj.status
          : (proj.status && (proj.status[lang] || proj.status.en)) || "";
      const summaryText =
        typeof proj.summary === "string"
          ? proj.summary
          : (proj.summary && (proj.summary[lang] || proj.summary.en)) || "";
      const disciplines = Array.isArray(proj.disciplines)
        ? proj.disciplines
        : (proj.disciplines &&
            (proj.disciplines[lang] || proj.disciplines.en)) ||
          [];

      const card = document.createElement("article");
      card.className = "project-card";

      const media = document.createElement("div");
      media.className = "project-media";

      if (proj.photo && proj.photo.trim()) {
        const img = document.createElement("img");
        img.className = "project-media-img";
        img.src = proj.photo.trim();
        img.alt = titleText;
        img.loading = "lazy";
        media.appendChild(img);
      } else {
        const bp = document.createElement("div");
        bp.className = "project-blueprint";
        bp.setAttribute("aria-hidden", "true");
        bp.innerHTML = `<svg viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="84" cy="70" r="44" stroke="rgba(22,176,122,0.55)" stroke-width="1.3" stroke-dasharray="4 5"/>
          <circle cx="84" cy="70" r="24" fill="rgba(22,176,122,0.18)" stroke="#16B07A" stroke-width="1.5"/>
          <path d="M128 70 H196 M164 40 V100" stroke="rgba(244,247,243,0.35)" stroke-width="1.2"/>
          <rect x="196" y="46" width="52" height="48" rx="6" fill="rgba(22,176,122,0.14)" stroke="#8CE6C0" stroke-width="1.4"/>
          <circle cx="84" cy="70" r="4" fill="#F4F7F3"/>
          <circle cx="222" cy="70" r="4" fill="#16B07A"/>
        </svg>`;
        media.appendChild(bp);
      }

      if (statusText) {
        const pill = document.createElement("span");
        pill.className = "project-status-pill";
        pill.textContent = statusText;
        media.appendChild(pill);
      }

      const body = document.createElement("div");
      body.className = "project-body";

      if (disciplines.length > 0) {
        const discWrap = document.createElement("div");
        discWrap.className = "project-disciplines";
        disciplines.forEach((d) => {
          const tag = document.createElement("span");
          tag.className = "project-discipline-tag";
          tag.textContent = d;
          discWrap.appendChild(tag);
        });
        body.appendChild(discWrap);
      }

      const h3 = document.createElement("h3");
      h3.className = "project-title";
      h3.textContent = titleText;
      const p = document.createElement("p");
      p.className = "project-summary";
      p.textContent = summaryText;
      body.appendChild(h3);
      body.appendChild(p);

      const members = Array.isArray(proj.members) ? proj.members : [];
      if (members.length > 0) {
        const contrib = document.createElement("div");
        contrib.className = "project-contributors";
        const lbl = document.createElement("span");
        lbl.className = "project-contributors-label";
        lbl.textContent = dict.projects.teamLabel;
        contrib.appendChild(lbl);

        members.forEach((m) => {
          const mName =
            typeof m.name === "string"
              ? m.name
              : (m.name && (m.name[lang] || m.name.en)) || "";
          const chip = document.createElement("span");
          chip.className = "contributor-chip";
          const init = document.createElement("span");
          init.className = "contributor-initials";
          init.textContent = m.initials || "--";
          const nm = document.createElement("span");
          nm.textContent = mName;
          chip.appendChild(init);
          chip.appendChild(nm);
          contrib.appendChild(chip);
        });
        body.appendChild(contrib);
      }

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     3. Data-Driven Team Roster Renderer (reads site/team-data.js)
     ------------------------------------------------------------------------ */
  const SOCIAL_ICONS = {
    linkedin: {
      label: "LinkedIn",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h3.96v12H3V9Zm7.24 0H14v1.64h.06c.53-.98 1.82-2.02 3.74-2.02 4 0 4.74 2.63 4.74 6.05V21h-3.96v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-3.96V9Z"/></svg>`
    },
    email: {
      label: "Email",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.75A2.75 2.75 0 0 1 5.75 3h12.5A2.75 2.75 0 0 1 21 5.75v12.5A2.75 2.75 0 0 1 18.25 21H5.75A2.75 2.75 0 0 1 3 18.25V5.75Zm2.3-.75L12 10.17 18.7 5H5.3Zm13.7 2.13-6.4 4.94a1 1 0 0 1-1.2 0L5 7.13V18.25c0 .41.34.75.75.75h12.5c.41 0 .75-.34.75-.75V7.13Z"/></svg>`
    },
    github: {
      label: "GitHub",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.36-1.18-3.36-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`
    },
    instagram: {
      label: "Instagram",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.35-2.75a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg>`
    }
  };

  function buildMemberCard(member, lang, isPreviewSlot) {
    const nameText =
      typeof member.name === "string"
        ? member.name
        : (member.name && (member.name[lang] || member.name.en)) || "";
    const roleText =
      typeof member.role === "string"
        ? member.role
        : (member.role && (member.role[lang] || member.role.en)) || "";

    const card = document.createElement("article");
    card.className = isPreviewSlot
      ? "member-card member-card--preview-slot"
      : "member-card";

    const media = document.createElement("div");
    media.className = "member-media";

    const photoLayer = document.createElement("div");
    photoLayer.className = "member-photo-layer";

    if (member.photo && member.photo.trim()) {
      const img = document.createElement("img");
      img.className = "member-photo-img";
      img.src = member.photo.trim();
      img.alt = nameText;
      img.loading = "lazy";
      if (member.photoPosition) {
        img.style.setProperty("--photo-pos", String(member.photoPosition));
      }
      if (typeof member.photoZoom === "number" && member.photoZoom > 0) {
        img.style.setProperty("--photo-zoom", String(member.photoZoom));
      }
      photoLayer.appendChild(img);
    } else {
      const monoFrame = document.createElement("div");
      monoFrame.className = "member-monogram-frame";
      monoFrame.setAttribute("aria-hidden", "true");
      const circle = document.createElement("span");
      circle.className = "member-monogram-circle";
      circle.textContent = member.initials || "--";
      monoFrame.appendChild(circle);
      photoLayer.appendChild(monoFrame);
    }
    media.appendChild(photoLayer);

    const links = member.links || {};
    const validKeys = ["linkedin", "email", "github", "instagram"].filter(
      (k) => links[k] && String(links[k]).trim()
    );

    if (validKeys.length > 0) {
      const overlay = document.createElement("div");
      overlay.className = "member-overlay";
      const socialsWrap = document.createElement("div");
      socialsWrap.className = "member-socials";

      validKeys.forEach((key) => {
        const meta = SOCIAL_ICONS[key];
        const url = String(links[key]).trim();
        const a = document.createElement("a");
        a.className = "social-icon-btn";
        a.href = url;
        a.setAttribute("aria-label", nameText + " " + meta.label);
        a.title = meta.label;
        if (!url.startsWith("mailto:") && !url.startsWith("#")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = meta.svg;
        socialsWrap.appendChild(a);
      });

      overlay.appendChild(socialsWrap);
      media.appendChild(overlay);

      media.addEventListener("click", (e) => {
        if (e.target.closest(".social-icon-btn")) return;
        card.classList.toggle("is-open");
      });
    }

    const metaWrap = document.createElement("div");
    metaWrap.className = "member-meta";
    const h3 = document.createElement("h3");
    h3.className = "member-name";
    h3.textContent = nameText;
    const p = document.createElement("p");
    p.className = "member-role";
    p.textContent = roleText;
    metaWrap.appendChild(h3);
    metaWrap.appendChild(p);

    const memberProjects = Array.isArray(member.projects) ? member.projects : [];
    if (memberProjects.length > 0) {
      const projWrap = document.createElement("div");
      projWrap.className = "member-projects";
      memberProjects.forEach((proj) => {
        const label =
          typeof proj === "string"
            ? proj
            : (proj && (proj[lang] || proj.en)) || "";
        if (!label) return;
        const pill = document.createElement("span");
        pill.className = "member-project-pill";
        pill.textContent = label;
        projWrap.appendChild(pill);
      });
      if (projWrap.childElementCount > 0) {
        metaWrap.appendChild(projWrap);
      }
    }

    card.appendChild(media);
    card.appendChild(metaWrap);
    return card;
  }

  function renderTeamRoster(lang) {
    const cardsGrid = document.getElementById("team-cards-grid");
    if (!cardsGrid) return;
    cardsGrid.innerHTML = "";

    const roster = Array.isArray(window.CLOVER_TEAM) ? window.CLOVER_TEAM : [];
    roster.forEach((member) => {
      cardsGrid.appendChild(buildMemberCard(member, lang, false));
    });
  }

  /* ------------------------------------------------------------------------
     4. Crisp Sliding Active/Hover Nav Pill (Smooth tap/hover/scroll glide)
     ------------------------------------------------------------------------ */
  const navList = document.getElementById("nav-links");
  const navSlider = document.getElementById("nav-slider");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNavMenu = document.getElementById("mobile-nav-menu");
  let activeNavHref = "";
  let hoveredNavLink = null;
  let sliderVisible = false;
  let scrollLockUntil = 0;

  function syncMobileMenuAria() {
    if (!mobileMenuToggle || !mobileNavMenu) return;
    const isOpen = mobileNavMenu.classList.contains("is-open");
    const dict = window.CLOVER_COPY && window.CLOVER_COPY[currentLang];
    const openLabel = (dict && dict.nav && dict.nav.menuOpen) || "Open navigation menu";
    const closeLabel = (dict && dict.nav && dict.nav.menuClose) || "Close navigation menu";
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenuToggle.setAttribute("aria-label", isOpen ? closeLabel : openLabel);
  }

  function closeMobileMenu() {
    if (!mobileNavMenu || !mobileNavMenu.classList.contains("is-open")) return;
    mobileNavMenu.classList.remove("is-open");
    syncMobileMenuAria();
  }

  function syncMobileActiveLink() {
    if (!mobileNavMenu) return;
    mobileNavMenu.querySelectorAll("a").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === activeNavHref);
    });
  }

  if (mobileMenuToggle && mobileNavMenu) {
    mobileMenuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileNavMenu.classList.toggle("is-open");
      syncMobileMenuAria();
    });

    document.addEventListener("click", (e) => {
      if (
        mobileNavMenu.classList.contains("is-open") &&
        !mobileNavMenu.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  function getVisibleNavLinks() {
    if (!navList) return [];
    return Array.from(navList.querySelectorAll("li:not([hidden]) > a"));
  }

  function moveNavSliderTo(linkEl) {
    const links = getVisibleNavLinks();
    links.forEach((a) => {
      a.classList.toggle("is-highlighted", a === linkEl);
    });

    if (!navList || !navSlider) return;
    if (!linkEl || linkEl.offsetParent === null) {
      sliderVisible = false;
      navSlider.style.opacity = "0";
      return;
    }

    const sliderRect = navSlider.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const leftInset = Math.max(0, linkRect.left - sliderRect.left);
    const rightInset = Math.max(0, sliderRect.right - linkRect.right);
    const targetClip = `inset(0px ${rightInset.toFixed(1)}px 0px ${leftInset.toFixed(1)}px round 999px)`;

    // When appearing from hidden, place cleanly at the target button first, then glide smoothly between buttons
    if (!sliderVisible) {
      navSlider.classList.add("is-instant");
      navSlider.style.clipPath = targetClip;
      void navSlider.offsetWidth;
      navSlider.classList.remove("is-instant");
      navSlider.style.opacity = "1";
      sliderVisible = true;
    } else {
      navSlider.style.clipPath = targetClip;
      navSlider.style.opacity = "1";
    }
  }

  function updateNavSliderToActive() {
    const links = getVisibleNavLinks();
    const target =
      hoveredNavLink ||
      links.find((a) => a.getAttribute("href") === activeNavHref) ||
      null;
    moveNavSliderTo(target);
    syncMobileActiveLink();
  }

  /* ------------------------------------------------------------------------
     4b. Smooth Programmatic Anchor Jump (never gets stuck on sticky Mission)
     ------------------------------------------------------------------------ */
  let jumpRafId = null;
  let isJumping = false;

  function cancelJump() {
    if (jumpRafId) {
      window.cancelAnimationFrame(jumpRafId);
      jumpRafId = null;
    }
    if (isJumping) {
      isJumping = false;
      root.classList.remove("is-fast-jumping");
      scrollLockUntil = 0;
      updateScrollVariables();
    }
  }

  window.addEventListener("wheel", cancelJump, { passive: true });
  window.addEventListener("touchstart", cancelJump, { passive: true });

  function smoothJumpToHash(href) {
    const targetId = href.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl && href !== "#arrival") return;

    cancelJump();

    const headerEl = document.querySelector(".site-header");
    const headerOffset = headerEl ? headerEl.offsetHeight : 72;
    let targetY = 0;
    if (href !== "#arrival" && targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const rawTop = rect.top + window.scrollY;
      targetY =
        href === "#mission"
          ? rawTop
          : Math.max(0, rawTop - headerOffset);
    }

    const startY = window.scrollY;
    const distance = targetY - startY;

    // Update nav highlight cleanly right away
    hoveredNavLink = null;
    if (href === "#arrival") {
      activeNavHref = "";
      moveNavSliderTo(null);
      syncMobileActiveLink();
    } else {
      activeNavHref = href;
      const matchingNavLink = getVisibleNavLinks().find(
        (link) => link.getAttribute("href") === href
      );
      if (matchingNavLink) {
        moveNavSliderTo(matchingNavLink);
      }
      syncMobileActiveLink();
    }

    if (reducedMotionQuery.matches || Math.abs(distance) < 4) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      updateScrollVariables();
      syncActiveNavOnScroll();
      return;
    }

    // Only un-pin Mission sticky when flying past Mission to another section
    const bypassMissionSticky = href !== "#mission";
    isJumping = true;
    scrollLockUntil = Date.now() + 700;
    if (bypassMissionSticky) {
      root.classList.add("is-fast-jumping");
    }

    const duration = 520;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Crisp cubic ease-in-out for smooth takeoff and soft landing
      const eased =
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const nextY = startY + distance * eased;
      window.scrollTo({ top: nextY, behavior: "instant" });

      if (t < 1 && isJumping) {
        jumpRafId = window.requestAnimationFrame(step);
      } else {
        jumpRafId = null;
        isJumping = false;
        root.classList.remove("is-fast-jumping");
        scrollLockUntil = 0;
        updateScrollVariables();
        if (href === "#arrival") {
          activeNavHref = "";
          moveNavSliderTo(null);
        } else {
          syncActiveNavOnScroll();
        }
      }
    }

    jumpRafId = window.requestAnimationFrame(step);
  }

  if (navList) {
    navList.addEventListener("pointerover", (e) => {
      const a = e.target.closest("a");
      if (a && navList.contains(a)) {
        hoveredNavLink = a;
        moveNavSliderTo(a);
      }
    });

    navList.addEventListener("pointerleave", () => {
      hoveredNavLink = null;
      updateNavSliderToActive();
    });

    navList.addEventListener("focusin", (e) => {
      const a = e.target.closest("a");
      if (a && navList.contains(a)) {
        hoveredNavLink = a;
        moveNavSliderTo(a);
      }
    });

    navList.addEventListener("focusout", () => {
      hoveredNavLink = null;
      updateNavSliderToActive();
    });
  }

  /* Intercept all in-page anchor clicks (#arrival, #mission, #snfcc, #projects, #team, #join)
     for silky jump without Mission sticky stall. Manual scrolling stays 100% native. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href === "#" || href === "#main-content") return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    closeMobileMenu();
    smoothJumpToHash(href);
  });

  function syncActiveNavOnScroll() {
    if (Date.now() < scrollLockUntil) return;
    const sections = ["mission", "snfcc", "projects", "team", "join"]
      .map((id) => document.getElementById(id))
      .filter((el) => el && !el.hidden);

    const scrollMid = window.scrollY + window.innerHeight * 0.35;
    let found = "";
    for (const sec of sections) {
      if (scrollMid >= sec.offsetTop) {
        found = "#" + sec.id;
      }
    }
    if (found !== activeNavHref) {
      activeNavHref = found;
      updateNavSliderToActive();
    }
  }

  /* ------------------------------------------------------------------------
     5. Bilingual Language Switch (English default, Greek via switch)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const dict = window.CLOVER_COPY && window.CLOVER_COPY[lang];
    if (!dict) return;

    currentLang = lang;
    root.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let value = dict;
      for (const key of path) {
        value = value && value[key];
      }
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    const heroLogo = document.getElementById("hero-logo-img");
    if (heroLogo) heroLogo.alt = dict.hero.logoAlt;

    const snfccMark = document.getElementById("snfcc-mark-img");
    if (snfccMark && dict.snfcc.markAlt) {
      snfccMark.alt = dict.snfcc.markAlt;
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = dict.langLabel;
      langBtn.setAttribute("aria-label", dict.langAria);
    }

    renderProjects(lang);
    renderTeamRoster(lang);
    syncMobileMenuAria();
    window.requestAnimationFrame(() => updateNavSliderToActive());
  }

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "el" : "en");
    });
  }

  /* ------------------------------------------------------------------------
     6. Botanical Field Lens Scroll & Pointer Depth (transform & opacity only)
     ------------------------------------------------------------------------ */
  const heroEl = document.getElementById("arrival");
  const missionTrackEl = document.getElementById("mission");
  const missionLines = Array.from(document.querySelectorAll(".mission-line"));
  const disciplinesEl = document.getElementById("mission-disciplines");
  const principlesLineEl = document.getElementById("mission-principles-line");

  let targetPx = 0;
  let targetPy = 0;
  let currentPx = 0;
  let currentPy = 0;
  let rafId = null;

  function clamp01(n) {
    return Math.max(0, Math.min(1, n));
  }

  function updateScrollVariables() {
    if (reducedMotionQuery.matches) {
      root.style.setProperty("--hero-p", "0");
      root.style.setProperty("--mission-p", "1");
      missionLines.forEach((line) => line.classList.add("is-active"));
      if (disciplinesEl) disciplinesEl.classList.add("is-visible");
      if (principlesLineEl) principlesLineEl.classList.add("is-visible");
      return;
    }

    const vh = window.innerHeight || 1;

    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      const heroProgress = clamp01(-rect.top / Math.max(rect.height * 0.85, 1));
      root.style.setProperty("--hero-p", heroProgress.toFixed(4));
    }

    if (missionTrackEl && !mobileQuery.matches) {
      const rect = missionTrackEl.getBoundingClientRect();
      const scrollable = Math.max(rect.height - vh, 1);
      const p = clamp01(-rect.top / scrollable);
      root.style.setProperty("--mission-p", p.toFixed(4));

      const thresholds = [0.05, 0.34, 0.62];
      missionLines.forEach((line, idx) => {
        const activeStart = thresholds[idx];
        const nextStart = thresholds[idx + 1] ?? 1.05;
        if (p >= activeStart && p < nextStart) {
          line.classList.add("is-active");
          line.classList.remove("is-settled");
        } else if (p >= nextStart) {
          line.classList.remove("is-active");
          line.classList.add("is-settled");
        } else {
          if (idx === 0) {
            line.classList.add("is-active");
          } else {
            line.classList.remove("is-active", "is-settled");
          }
        }
      });

      if (disciplinesEl) {
        disciplinesEl.classList.toggle("is-visible", p >= 0.66);
      }
      if (principlesLineEl) {
        principlesLineEl.classList.toggle("is-visible", p >= 0.72);
      }
    } else if (mobileQuery.matches) {
      root.style.setProperty("--mission-p", "1");
      missionLines.forEach((line) => line.classList.add("is-active"));
      if (disciplinesEl) disciplinesEl.classList.add("is-visible");
      if (principlesLineEl) principlesLineEl.classList.add("is-visible");
    }
  }

  function tickPointer() {
    currentPx += (targetPx - currentPx) * 0.08;
    currentPy += (targetPy - currentPy) * 0.08;
    root.style.setProperty("--px", currentPx.toFixed(4));
    root.style.setProperty("--py", currentPy.toFixed(4));

    if (
      Math.abs(targetPx - currentPx) > 0.001 ||
      Math.abs(targetPy - currentPy) > 0.001
    ) {
      rafId = window.requestAnimationFrame(tickPointer);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (reducedMotionQuery.matches || mobileQuery.matches) return;
      targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPy = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tickPointer);
      }
    },
    { passive: true }
  );

  let scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateScrollVariables();
        syncActiveNavOnScroll();
        scrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      if (!mobileQuery.matches) closeMobileMenu();
      updateScrollVariables();
      updateNavSliderToActive();
    },
    { passive: true }
  );
  reducedMotionQuery.addEventListener("change", updateScrollVariables);
  mobileQuery.addEventListener("change", updateScrollVariables);

  /* ------------------------------------------------------------------------
     7. Calm Editorial Reveals (IntersectionObserver + immediate viewport sync)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function revealVisibleNow() {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("is-in");
      }
    });
  }

  if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -8px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener("hashchange", () => {
      window.setTimeout(revealVisibleNow, 60);
    });
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    revealVisibleNow();
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  applyLanguage("en");
  updateScrollVariables();
  syncActiveNavOnScroll();
})();
