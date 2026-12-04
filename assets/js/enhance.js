"use strict";

/**
 * Motion + multi-screen enhancements for Coffee Coast Curves.
 * Depends on: Lenis (optional), GSAP, ScrollTrigger, SplitType, Swiper, PhotoSwipe.
 * Expects window.currentTrip from trips.js / app.js.
 */

(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const mobileMq = window.matchMedia("(max-width: 860px)");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
      fn();
    }
  }

  function tripData() {
    return typeof currentTrip !== "undefined" ? currentTrip : window.currentTrip;
  }

  function waitForTrip(fn) {
    if (tripData()?.days?.length) {
      fn();
      return;
    }
    let tries = 0;
    const tick = () => {
      if (tripData()?.days?.length || tries > 40) {
        fn();
        return;
      }
      tries += 1;
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ── Lenis + GSAP ScrollTrigger sync ── */
  function createLenis() {
    if (reduced || typeof Lenis !== "function") return null;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.1,
      syncTouch: false
    });
    window.__cccLenis = lenis;

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -12 });
      });
    });

    return lenis;
  }

  function startLenisLoop(lenis) {
    if (!lenis) return;
    if (typeof gsap !== "undefined") {
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
      return;
    }
    const tick = (time) => {
      lenis.raf(time);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function bindGsap(lenis) {
    if (reduced) return;
    if (typeof gsap === "undefined") {
      startLenisLoop(lenis);
      return;
    }
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      if (lenis) lenis.on("scroll", ScrollTrigger.update);
    }
    startLenisLoop(lenis);

    // Hero entrance
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.55 }, 0.05)
      .from(".hero-intro, .hero-actions", { y: 22, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.25)
      .from(".hero-note", { y: 28, opacity: 0, duration: 0.7 }, 0.2)
      .from(".ridge-back", { y: 40, opacity: 0.4, duration: 1.1 }, 0.1)
      .from(".ridge-front", { y: 56, opacity: 0.35, duration: 1.15 }, 0.18);

    // Section reveals (skip headings handled by SplitType)
    $$(".section-heading > p, .overview-grid, .journal-spread, .desk-surface, .map-shell").forEach(
      (el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none none"
          },
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out"
        });
      }
    );

    $$(".overview-item, .overview-lead").forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 90%"
        },
        y: 24,
        opacity: 0,
        duration: 0.55,
        delay: i * 0.05,
        ease: "power2.out"
      });
    });
  }

  /* ── SplitType headlines ── */
  function bindSplitType() {
    if (reduced || typeof SplitType === "undefined") return;

    const targets = [
      ".hero-copy h1",
      "#journey-title",
      "#plan-title",
      "#route-title",
      "#map-title"
    ];

    targets.forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      const split = new SplitType(el, { types: "words, chars", tagName: "span" });
      if (typeof gsap === "undefined") return;

      const chars = split.chars || [];
      if (!chars.length) return;

      const isHero = sel.includes("hero");
      gsap.from(chars, {
        yPercent: isHero ? 110 : 80,
        opacity: 0,
        rotateZ: isHero ? 4 : 0,
        stagger: isHero ? 0.018 : 0.012,
        duration: isHero ? 0.85 : 0.55,
        ease: "power3.out",
        delay: isHero ? 0.12 : 0,
        scrollTrigger: isHero
          ? undefined
          : {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none"
            }
      });
    });
  }

  /* ── Swiper: mobile day index + map tabs ── */
  let daySwiper = null;
  let mapSwiper = null;

  function destroySwiper(instance) {
    if (instance && !instance.destroyed) instance.destroy(true, true);
  }

  function ensureSwiperHost(listEl, hostClass) {
    if (listEl.parentElement?.classList.contains(hostClass)) return listEl.parentElement;
    const host = document.createElement("div");
    host.className = `swiper ${hostClass}`;
    listEl.parentElement.insertBefore(host, listEl);
    host.append(listEl);
    return host;
  }

  function unwrapSwiperHost(listEl, hostClass) {
    const host = listEl.parentElement;
    if (!host?.classList.contains(hostClass)) return;
    host.parentElement.insertBefore(listEl, host);
    host.remove();
  }

  function bindDaySwiper() {
    destroySwiper(daySwiper);
    daySwiper = null;
    const index = $("#journalIndex");
    if (!index || typeof Swiper === "undefined") return;

    if (!mobileMq.matches) {
      index.classList.remove("swiper-wrapper");
      [...index.children].forEach((li) => li.classList.remove("swiper-slide"));
      unwrapSwiperHost(index, "journal-index-swiper");
      return;
    }

    const host = ensureSwiperHost(index, "journal-index-swiper");
    index.classList.add("swiper-wrapper");
    [...index.children].forEach((li) => li.classList.add("swiper-slide"));

    daySwiper = new Swiper(host, {
      slidesPerView: "auto",
      spaceBetween: 8,
      freeMode: true,
      resistanceRatio: 0.65,
      grabCursor: true
    });
  }

  function bindMapSwiper() {
    destroySwiper(mapSwiper);
    mapSwiper = null;
    const tabs = $("#mapTabs");
    if (!tabs || typeof Swiper === "undefined") return;

    if (!mobileMq.matches) {
      tabs.classList.remove("swiper-wrapper");
      [...tabs.children].forEach((el) => el.classList.remove("swiper-slide"));
      unwrapSwiperHost(tabs, "map-tabs-swiper");
      return;
    }

    const host = ensureSwiperHost(tabs, "map-tabs-swiper");
    tabs.classList.add("swiper-wrapper");
    [...tabs.children].forEach((el) => el.classList.add("swiper-slide"));

    mapSwiper = new Swiper(host, {
      slidesPerView: "auto",
      spaceBetween: 8,
      freeMode: true,
      resistanceRatio: 0.7,
      grabCursor: true
    });
  }

  function bindOverviewSwiper() {
    const grid = $(".overview-grid");
    if (!grid || typeof Swiper === "undefined") return;

    if (!mobileMq.matches || !coarse) {
      if (grid._overviewSwiper) {
        destroySwiper(grid._overviewSwiper);
        grid._overviewSwiper = null;
      }
      grid.classList.remove("swiper", "overview-swiper");
      const wrap = $(".overview-swiper-track", grid);
      if (wrap) {
        [...wrap.children].forEach((child) => {
          child.classList.remove("swiper-slide");
          grid.append(child);
        });
        wrap.remove();
      }
      return;
    }

    if (grid._overviewSwiper) return;

    grid.classList.add("swiper", "overview-swiper");
    const track = document.createElement("div");
    track.className = "swiper-wrapper overview-swiper-track";
    [...grid.children].forEach((child) => {
      child.classList.add("swiper-slide");
      track.append(child);
    });
    grid.append(track);

    grid._overviewSwiper = new Swiper(grid, {
      slidesPerView: 1.12,
      spaceBetween: 12,
      centeredSlides: false,
      resistanceRatio: 0.7,
      grabCursor: true
    });
  }

  /* ── PhotoSwipe day postcard gallery ── */
  function dayPostcardDataUrl(day) {
    const w = 1200;
    const h = 800;
    const via = (day.via || []).slice(0, 3).join(" · ") || day.title;
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a221c"/>
      <stop offset="55%" stop-color="#243028"/>
      <stop offset="100%" stop-color="#3a5a63"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect x="48" y="48" width="${w - 96}" height="${h - 96}" fill="none" stroke="#dd8067" stroke-opacity="0.45" stroke-width="2"/>
  <text x="80" y="140" fill="#dd8067" font-family="IBM Plex Mono, monospace" font-size="28" letter-spacing="6">DAY ${String(day.day).padStart(2, "0")}</text>
  <text x="80" y="230" fill="#f5f1e7" font-family="Georgia, serif" font-size="64" font-weight="700">${escapeXml(day.title)}</text>
  <text x="80" y="300" fill="#b2aea3" font-family="IBM Plex Mono, monospace" font-size="26">${escapeXml(day.date)} · ${day.km} km · ${escapeXml(day.hrs || "")}</text>
  <text x="80" y="380" fill="#e8e2d4" font-family="Manrope, sans-serif" font-size="30">${escapeXml(via)}</text>
  <text x="80" y="700" fill="#dd8067" font-family="IBM Plex Mono, monospace" font-size="22" letter-spacing="4">${escapeXml(day.tag || "ROAD NOTE")}</text>
  <text x="80" y="748" fill="#8f8a80" font-family="IBM Plex Mono, monospace" font-size="18">COFFEE · COAST · CURVES</text>
</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function escapeXml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindPhotoSwipe() {
    if (typeof PhotoSwipeLightbox === "undefined" || typeof PhotoSwipe === "undefined") return;
    const trip = tripData();
    if (!trip?.days?.length) return;

    const mapShell = $(".map-shell");
    if (!mapShell || $("#dayGalleryBtn")) return;

    const toolbar = $(".map-toolbar", mapShell) || mapShell;
    const btn = document.createElement("button");
    btn.id = "dayGalleryBtn";
    btn.type = "button";
    btn.className = "gallery-button";
    btn.textContent = "Open day gallery";
    toolbar.append(btn);

    const items = trip.days.map((day) => ({
      src: dayPostcardDataUrl(day),
      width: 1200,
      height: 800,
      alt: `Day ${day.day}: ${day.title}`
    }));

    const lightbox = new PhotoSwipeLightbox({
      dataSource: items,
      pswpModule: PhotoSwipe,
      padding: { top: 24, bottom: 24, left: 16, right: 16 },
      bgOpacity: 0.92,
      wheelToZoom: true
    });
    lightbox.init();

    btn.addEventListener("click", () => {
      lightbox.loadAndOpen(0);
    });

    window.__cccDayGallery = lightbox;
  }

  function onViewportChange() {
    bindDaySwiper();
    bindMapSwiper();
    bindOverviewSwiper();
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  }

  ready(() => {
    waitForTrip(() => {
      const lenis = createLenis();
      bindGsap(lenis);
      // Split after a frame so layout fonts settle
      requestAnimationFrame(() => {
        bindSplitType();
        bindDaySwiper();
        bindMapSwiper();
        bindOverviewSwiper();
        bindPhotoSwipe();
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      });

      mobileMq.addEventListener("change", onViewportChange);
    });
  });
})();
