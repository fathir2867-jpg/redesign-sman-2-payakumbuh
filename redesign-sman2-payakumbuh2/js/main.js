/* =====================================================================
   SMA Negeri 2 Payakumbuh — Interaksi halaman (JavaScript murni)
   ===================================================================== */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Navbar sticky + shadow saat scroll ---------- */
  const header = $(".site-header");
  const backToTop = $("[data-back-to-top]");
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Back to top ---------- */
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      const skip = $("#atas .brand");
      if (skip) skip.focus({ preventScroll: true });
    });
  }

  /* ---------- 3. Dropdown menu Profil (mouse + keyboard) ---------- */
  $$("[data-dropdown]").forEach((item) => {
    const btn = $("button", item);
    const links = $$(".dropdown a", item);
    const open = () => { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); };
    const close = () => { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); };
    const isOpen = () => item.classList.contains("is-open");

    btn.addEventListener("click", () => (isOpen() ? close() : open()));
    item.addEventListener("mouseenter", () => { if (window.matchMedia("(hover: hover)").matches) open(); });
    item.addEventListener("mouseleave", () => { if (window.matchMedia("(hover: hover)").matches) close(); });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); open(); links[0] && links[0].focus(); }
    });
    item.addEventListener("keydown", (e) => {
      const i = links.indexOf(document.activeElement);
      if (e.key === "Escape") { close(); btn.focus(); }
      if (i > -1 && e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
      if (i > -1 && e.key === "ArrowUp") { e.preventDefault(); (i === 0 ? btn : links[i - 1]).focus(); }
    });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) close(); });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) close(); });
  });

  /* ---------- 4. Mobile drawer (hamburger) ---------- */
  const drawer = $("#drawer");
  const overlay = $(".drawer-overlay");
  const openBtn = $("[data-drawer-open]");
  let lastFocus = null;

  function trapFocus(container, e) {
    const items = $$(FOCUSABLE, container).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    const closeBtn = $("[data-drawer-close]", drawer);
    setTimeout(() => closeBtn && closeBtn.focus(), 50);
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }
  if (drawer && openBtn) {
    openBtn.addEventListener("click", openDrawer);
    $$("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
    $$("a", drawer).forEach((a) => a.addEventListener("click", closeDrawer));
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
      if (e.key === "Tab") trapFocus(drawer, e);
    });
    // Accordion submenu
    $$(".drawer__toggle", drawer).forEach((t) => {
      t.addEventListener("click", () => {
        const sub = document.getElementById(t.getAttribute("aria-controls"));
        const expanded = t.getAttribute("aria-expanded") === "true";
        t.setAttribute("aria-expanded", String(!expanded));
        sub.hidden = expanded;
      });
    });
    // Tutup drawer jika layar diperbesar ke desktop
    window.matchMedia("(min-width: 1100px)").addEventListener("change", (m) => {
      if (m.matches && drawer.classList.contains("is-open")) closeDrawer();
    });
  }

  /* ---------- 5. Pencarian sederhana (client-side) ---------- */
  const SEARCH_INDEX = [
    { t: "Aturan Berpakaian & Berpenampilan", d: "Seragam Senin–Jumat, olahraga, ketentuan umum", u: "index.html#aturan", k: "seragam baju pakaian aturan cafla batik pramuka muslim olahraga rambut sepatu" },
    { t: "Standar Rambut Siswa", d: "Potongan rambut 3-2-1", u: "index.html#aturan", k: "rambut potongan 321 cukur" },
    { t: "Info SPMB", d: "Tanyakan penerimaan siswa baru lewat form", u: "index.html?kategori=SPMB#kontak", k: "spmb ppdb pendaftaran penerimaan siswa baru daftar" },
    { t: "PPID – Informasi Publik", d: "Ajukan permintaan informasi publik", u: "index.html?kategori=PPID#kontak", k: "ppid informasi publik keterbukaan" },
    { t: "Berita & Pengumuman", d: "Pengumuman terbaru sekolah", u: "index.html#berita", k: "berita pengumuman humas info kegiatan" },
    { t: "Agenda & Kalender Akademik", d: "Jadwal kegiatan sekolah", u: "index.html#agenda", k: "agenda kalender jadwal akademik ujian libur" },
    { t: "Kontak & Lokasi", d: "Jl. Meranti No. 20, (0752) 92349", u: "index.html#kontak", k: "kontak alamat telepon email lokasi peta maps hubungi" },
    { t: "Empat Pilar Karakter", d: "Berkarakter Mulia, Berprestasi, Berbudaya, Peduli Lingkungan", u: "profil.html#nilai", k: "nilai visi misi karakter pilar" },
    { t: "Profil Sekolah", d: "Identitas, NPSN, akreditasi", u: "profil.html", k: "profil identitas npsn akreditasi sekolah tentang" },
    { t: "Sarana & Prasarana", d: "Luas lahan dan fasilitas sekolah", u: "profil.html#sarpras", k: "sarpras sarana prasarana fasilitas gedung lab perpustakaan" },
    { t: "Prestasi: 31 Medali Porprov XVI Sumbar 2026", d: "Berita prestasi siswa", u: "index.html#berita", k: "prestasi medali porprov olahraga juara lomba" },
    { t: "Prestasi: Sekolah Pilihan Terbaik Indonesia Inspiring Teacher", d: "Penghargaan sekolah", u: "index.html#berita", k: "prestasi penghargaan inspiring teacher sekolah terbaik" },
    { t: "Hari Guru Nasional", d: "Guru Hebat, Indonesia Kuat", u: "index.html#berita", k: "hari guru nasional hgn kegiatan guru" },
    { t: "Galeri Kegiatan", d: "Foto kegiatan dan prestasi sekolah", u: "index.html#galeri", k: "galeri foto dokumentasi kegiatan" },
    { t: "Struktur Organisasi", d: "Struktur sekolah, guru, dan tenaga kependidikan", u: "profil.html#struktur", k: "struktur organisasi guru tendik kepala sekolah staf" },
  ];
  const searchToggle = $("[data-search-toggle]");
  const searchBar = $("#searchbar");
  const searchForm = $("[data-search-form]");
  const searchResults = $("[data-search-results]");
  const searchInput = $("#q");

  function renderSearch(q) {
    const term = q.trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!term) return;
    const words = term.split(/\s+/);
    const hits = SEARCH_INDEX.filter((it) => {
      const hay = (it.t + " " + it.d + " " + it.k).toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    if (!hits.length) {
      const p = document.createElement("p");
      p.textContent = `Tidak ada hasil untuk "${q.trim()}". Coba kata lain, misalnya "seragam" atau "kontak".`;
      searchResults.appendChild(p);
      return;
    }
    hits.forEach((it) => {
      const a = document.createElement("a");
      a.href = it.u;
      const s = document.createElement("strong"); s.textContent = it.t;
      const sm = document.createElement("small"); sm.textContent = it.d;
      a.append(s, sm);
      a.addEventListener("click", () => closeSearch());
      searchResults.appendChild(a);
    });
  }
  function openSearch() {
    searchBar.hidden = false;
    searchToggle.setAttribute("aria-expanded", "true");
    searchToggle.setAttribute("aria-label", "Tutup pencarian");
    searchInput.focus();
  }
  function closeSearch() {
    searchBar.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.setAttribute("aria-label", "Buka pencarian");
  }
  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => (searchBar.hidden ? openSearch() : closeSearch()));
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      renderSearch(searchInput.value);
      const first = $("a", searchResults);
      if (first) first.focus();
    });
    searchBar.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeSearch(); searchToggle.focus(); } });
  }

  /* ---------- 6. Tab aturan berpakaian ---------- */
  $$("[data-tabs]").forEach((wrap) => {
    const tabs = $$('[role="tab"]', wrap);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t, false));
      t.addEventListener("keydown", (e) => {
        let n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    wrap._select = (key) => { const t = $("#tab-" + key, wrap); if (t) select(t, false); };
  });
  // Kartu akses cepat yang membuka tab tertentu (mis. Ekstrakurikuler → Olahraga)
  $$("[data-open-tab]").forEach((a) => {
    a.addEventListener("click", () => {
      const wrap = $("[data-tabs]");
      if (wrap && wrap._select) wrap._select(a.dataset.openTab);
    });
  });

  /* ---------- 7. Modal poster ---------- */
  let modalReturn = null;
  /* ---------- 7a. Embed Instagram (dimuat saat modal pertama kali dibuka) ----------
     Link postingan diatur di satu tempat: atribut data-ig-post pada <body> index.html */
  const IG_POST = document.body.dataset.igPost || "";
  $$("[data-ig-link]").forEach((a) => { if (IG_POST) a.href = IG_POST; });
  let igLoaded = false;
  function loadInstagram() {
    const box = $("[data-ig-embed]");
    if (igLoaded || !box || !IG_POST) return;
    igLoaded = true;
    const fallback = $("[data-ig-fallback]");
    const showFallback = () => { box.hidden = true; if (fallback) fallback.hidden = false; };
    const bq = document.createElement("blockquote");
    bq.className = "instagram-media";
    bq.setAttribute("data-instgrm-permalink", IG_POST + (IG_POST.includes("?") ? "&" : "?") + "utm_source=ig_embed");
    bq.setAttribute("data-instgrm-version", "14");
    const a = document.createElement("a");
    a.href = IG_POST; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Lihat postingan ini di Instagram";
    bq.appendChild(a);
    box.appendChild(bq);
    const render = () => {
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
        const loading = $("[data-ig-loading]", box); if (loading) loading.remove();
      }
    };
    if (window.instgrm) { render(); return; }
    const sc = document.createElement("script");
    sc.src = "https://www.instagram.com/embed.js";
    sc.async = true;
    sc.onload = render;
    sc.onerror = showFallback;
    document.body.appendChild(sc);
    // Jika dalam 8 detik embed belum tampil (mis. diblokir jaringan), tampilkan poster lokal
    setTimeout(() => { if (!box.querySelector("iframe")) showFallback(); }, 8000);
  }

  function openModal(modal) {
    if (modal.id === "modal-poster") loadInstagram();
    modalReturn = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    const closeBtn = $(".modal__head [data-modal-close]", modal) || $("button[data-modal-close]", modal);
    closeBtn && closeBtn.focus();
  }
  function closeModal(modal) {
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    if (modalReturn) modalReturn.focus();
  }
  // Tutup modal: tombol X, klik overlay, tombol Esc, dan jaga fokus di dalam modal
  $$(".modal").forEach((modal) => {
    $$("[data-modal-close]", modal).forEach((c) => c.addEventListener("click", () => closeModal(modal)));
    modal.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal(modal);
      if (e.key === "Tab") trapFocus($(".modal__dialog", modal) || modal, e);
    });
  });
  $$("[data-modal-open]").forEach((btn) => {
    const modal = document.getElementById(btn.dataset.modalOpen);
    if (modal) btn.addEventListener("click", () => openModal(modal));
  });

  /* ---------- 7b. Detail berita (isi modal diambil dari atribut data-*) ---------- */
  const newsModal = $("#modal-berita");
  if (newsModal) {
    $$("[data-news]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = btn.dataset;
        $("[data-news-title]", newsModal).textContent = d.title;
        $("[data-news-text]", newsModal).textContent = d.text;
        $("[data-news-badge]", newsModal).textContent = d.badge;
        const date = $("[data-news-date]", newsModal); date.textContent = d.date || ""; date.hidden = !d.date;
        const img = $("[data-news-img]", newsModal); img.src = d.img; img.alt = d.alt;
        openModal(newsModal);
      });
    });
  }

  /* ---------- 7c. Lightbox galeri (panah kiri/kanan, Esc, swipe) ---------- */
  const lb = $("#modal-galeri");
  if (lb) {
    const items = $$("[data-lightbox]");
    const img = $("[data-lb-img]", lb), cap = $("[data-lb-caption]", lb), count = $("[data-lb-count]", lb);
    let idx = 0;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const it = items[idx];
      img.classList.remove("is-in");
      img.src = it.dataset.src; img.alt = it.dataset.caption;
      cap.textContent = it.dataset.caption;
      count.textContent = `${idx + 1} / ${items.length}`;
      requestAnimationFrame(() => img.classList.add("is-in"));
    };
    items.forEach((it, i) => it.addEventListener("click", () => { show(i); openModal(lb); }));
    $("[data-lb-prev]", lb).addEventListener("click", () => show(idx - 1));
    $("[data-lb-next]", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- 8. Form pertanyaan: validasi ---------- */
  const form = $("[data-contact-form]");
  if (form) {
    const success = $("[data-form-success]", form);
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const rules = {
      nama: (el) => el.value.trim().length >= 2,
      email: (el) => emailRe.test(el.value.trim()),
      kategori: (el) => el.value !== "",
      pesan: (el) => el.value.trim().length >= 10,
      setuju: (el) => el.checked,
    };
    const setState = (el, ok) => {
      const field = el.closest(".field");
      field.classList.toggle("has-error", !ok);
      el.setAttribute("aria-invalid", String(!ok));
    };
    const validate = (el) => {
      const ok = rules[el.name](el);
      setState(el, ok);
      return ok;
    };
    // Validasi ulang saat pengguna memperbaiki isian
    Object.keys(rules).forEach((name) => {
      const el = form.elements[name];
      const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => { if (el.closest(".field").classList.contains("has-error")) validate(el); });
      if (el.type !== "checkbox") el.addEventListener("blur", () => { if (el.value) validate(el); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      success.hidden = true;
      let firstBad = null;
      Object.keys(rules).forEach((name) => {
        const el = form.elements[name];
        if (!validate(el) && !firstBad) firstBad = el;
      });
      if (firstBad) {
        // Getaran halus pada field yang salah (dilewati jika reduce motion)
        if (!reduceMotion) {
          $$(".field.has-error", form).forEach((f) => {
            f.classList.remove("is-shaking");
            void f.offsetWidth; // restart animasi
            f.classList.add("is-shaking");
            setTimeout(() => f.classList.remove("is-shaking"), 450);
          });
        }
        firstBad.focus();
        return;
      }
      // Tanpa backend: tampilkan pesan sukses lalu reset form
      form.reset();
      $$(".field", form).forEach((f) => f.classList.remove("has-error"));
      success.hidden = false;
      success.focus();
    });

    // Kategori otomatis dari tautan (mis. index.html?kategori=SPMB#kontak)
    const kat = new URLSearchParams(location.search).get("kategori");
    if (kat) {
      const sel = form.elements.kategori;
      const opt = Array.from(sel.options).find((o) => o.value.toLowerCase() === kat.toLowerCase());
      if (opt) sel.value = opt.value;
    }
    $$('a[href*="kategori="]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname) return;
        const k = url.searchParams.get("kategori");
        const sel = form.elements.kategori;
        const opt = Array.from(sel.options).find((o) => o.value.toLowerCase() === (k || "").toLowerCase());
        if (opt) sel.value = opt.value;
        e.preventDefault();
        history.replaceState(null, "", url.search + url.hash);
        $("#kontak").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }

  /* ---------- 9. Animasi reveal saat scroll ---------- */
  const reveals = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();
