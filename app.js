/* Naeinaa recitation platform.
   Audio is never stored here: every recitation is built from AUDIO_SOURCES
   in data/catalogue.js, which is the single place a recording set is swapped. */
(function () {
  "use strict";

  var SOURCES = window.AUDIO_SOURCES;
  var CATALOGUE = window.CATALOGUE;
  var SU = CATALOGUE.surahs;

  var AR_D = "٠١٢٣٤٥٦٧٨٩";

  var STR = {
    ar: {
      navRecitations: "التلاوات", navAbout: "عن الموقع",
      title: "الشيخ الدكتور",
      verseRef: "المزمل ٤",
      ctaListen: "استمع إلى المصحف", ctaMujawwad: "المصحف المجود",
      photoCaption: "الشيخ الدكتور أحمد نعينع",
      libTitle: "المصحف الشريف", libSub: "التلاوات · ١١٤ سورة برواية حفص عن عاصم",
      segMurattal: "المرتل", segMujawwad: "المجود",
      search: "ابحث عن سورة...",
      count: function (n) { return "يُعرض " + num(n) + " من ١١٤ سورة"; },
      noResults: "لا توجد سورة بهذا الاسم.",
      aboutTitle: "عن الموقع",
      aboutP1: "هذا الموقع يجمع تلاوات الشيخ الدكتور أحمد نعينع المتاحة: المصحف المرتل كاملاً، والمصحف المجود كاملاً، برواية حفص عن عاصم.",
      aboutP2: "ملفات الصوت ليست محفوظة على هذا الموقع. كل تلاوة تُشغَّل من المصدر الذي يستضيفها، حتى يبقى الموقع خفيفاً وسريعاً.",
      backAll: "كل التلاوات", play: "تشغيل", pause: "إيقاف", download: "تحميل", share: "نسخ الرابط",
      copied: "تم نسخ الرابط", footerNote: "تلاوات الشيخ الدكتور أحمد نعينع",
      metaType: "النوع", metaRiwayah: "الرواية", metaDuration: "المدة", metaVerses: "الآيات",
      metaRevelation: "النزول", metaQuality: "الجودة",
      makki: "مكية", madani: "مدنية", surah: "سورة",
      qualityMurattal: "المصحف المرتل بجودة ١٢٨ كيلوبت من mp3quran.net، وهي نسخة نقية.",
      qualityMujawwad: "المصحف المجود كامل، لكن أفضل نسخة متاحة منه بجودة ٢٤–٣٢ كيلوبت، فصوته أقل نقاءً من المرتل.",
      sourceLine: function (t) { return "المصدر: " + t + "."; },
      prev: "السابق", next: "التالي",
      sleep: function (m) { return m ? "النوم: " + num(m) + " د" : "مؤقت النوم"; }
    },
    en: {
      navRecitations: "Recitations", navAbout: "About",
      title: "Sheikh Dr.",
      verseRef: "Al-Muzzammil 73:4",
      ctaListen: "Listen to the mushaf", ctaMujawwad: "Mujawwad mushaf",
      photoCaption: "Sheikh Dr. Ahmed Naeinaa",
      libTitle: "The Holy Quran", libSub: "Recitations · 114 surahs, Hafs from 'Asim",
      segMurattal: "Murattal", segMujawwad: "Mujawwad",
      search: "Search a surah...",
      count: function (n) { return "Showing " + n + " of 114 surahs"; },
      noResults: "No surah by that name.",
      aboutTitle: "About this site",
      aboutP1: "This site gathers the available recitations of Sheikh Dr. Ahmed Naeinaa: the complete murattal mushaf and the complete mujawwad mushaf, in the riwayah of Hafs from 'Asim.",
      aboutP2: "The audio files are not stored here. Each recitation plays from the source that hosts it, which keeps the site small and fast.",
      backAll: "All recitations", play: "Play", pause: "Pause", download: "Download", share: "Copy link",
      copied: "Link copied", footerNote: "Recitations of Sheikh Dr. Ahmed Naeinaa",
      metaType: "Type", metaRiwayah: "Riwayah", metaDuration: "Duration", metaVerses: "Verses",
      metaRevelation: "Revealed", metaQuality: "Quality",
      makki: "Makki", madani: "Madani", surah: "Surah",
      qualityMurattal: "The murattal mushaf is 128 kbps, from mp3quran.net.",
      qualityMujawwad: "The mujawwad mushaf is complete, but the best available copy is 24-32 kbps, so it sounds thinner than the murattal.",
      sourceLine: function (t) { return "Source: " + t + "."; },
      prev: "Previous", next: "Next",
      sleep: function (m) { return m ? "Sleep: " + m + "m" : "Sleep timer"; }
    }
  };

  var state = {
    lang: localStorage.getItem("naeenaa:lang") || "ar",
    theme: localStorage.getItem("naeenaa:theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    type: "murattal",
    query: "",
    current: null,
    shuffle: false,
    sleepMin: 0,
    sleepTimer: null,
    favs: JSON.parse(localStorage.getItem("naeenaa:favs") || "[]"),
    triedFallback: false
  };

  function t(key) { return STR[state.lang][key]; }
  function num(n) { return state.lang === "ar" ? String(n).replace(/\d/g, function (d) { return AR_D[+d]; }) : String(n); }
  function byNum(n) { for (var i = 0; i < SU.length; i++) { if (SU[i].n === n) return SU[i]; } return null; }
  function srcFor(n, type) { var s = SOURCES[type]; return s.base + padTo(n, s.pad) + s.ext; }
  function padTo(n, width) { var s = String(n); while (s.length < width) s = "0" + s; return s; }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var mm = (h ? (m < 10 ? "0" + m : m) : m) + ":" + (s < 10 ? "0" + s : s);
    return h ? h + ":" + mm : mm;
  }
  function dur(sec) { var f = fmt(sec); return state.lang === "ar" ? f.replace(/\d/g, function (d) { return AR_D[+d]; }) : f; }
  function typeLabel(type) { return SOURCES[type][state.lang === "ar" ? "ar" : "en"]; }

  var el = {
    grid: document.getElementById("grid"),
    count: document.getElementById("libCount"),
    empty: document.getElementById("empty"),
    search: document.getElementById("search"),
    quality: document.getElementById("qualityNote"),
    aboutMeta: document.getElementById("aboutMeta"),
    audio: document.getElementById("audio"),
    playBtn: document.getElementById("playBtn"),
    playIcon: document.getElementById("playIcon"),
    pauseIcon: document.getElementById("pauseIcon"),
    pTitle: document.getElementById("pTitle"),
    pSub: document.getElementById("pSub"),
    pTileNum: document.getElementById("pTileNum"),
    elapsed: document.getElementById("pElapsed"),
    total: document.getElementById("pTotal"),
    seek: document.getElementById("seek"),
    volume: document.getElementById("volume"),
    speedBtn: document.getElementById("speedBtn"),
    sleepBtn: document.getElementById("sleepBtn"),
    favBtn: document.getElementById("favBtn"),
    repeatBtn: document.getElementById("repeatBtn"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    pDownload: document.getElementById("pDownload"),
    home: document.getElementById("home"),
    page: document.getElementById("surahPage"),
    spNum: document.getElementById("spNum"),
    spName: document.getElementById("spName"),
    spNameEn: document.getElementById("spNameEn"),
    spMeta: document.getElementById("spMeta"),
    spPlay: document.getElementById("spPlay"),
    spDownload: document.getElementById("spDownload"),
    spShare: document.getElementById("spShare"),
    spSource: document.getElementById("spSource"),
    spPrev: document.getElementById("spPrev"),
    spNext: document.getElementById("spNext")
  };

  /* ---------- language / theme ---------- */

  function applyLang() {
    var ar = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = ar ? "EN" : "ع";
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      if (STR[state.lang][k] && typeof STR[state.lang][k] === "string") nodes[i].textContent = STR[state.lang][k];
    }
    el.search.placeholder = t("search");
    document.title = ar
      ? "الشيخ الدكتور أحمد نعينع | المصحف المرتل والمجود"
      : "Sheikh Dr. Ahmed Naeinaa | Murattal & Mujawwad";
    var nameAr = document.querySelector(".name-ar"), nameEn = document.querySelector(".name-en");
    if (ar) { nameAr.textContent = "أحمد نعينع"; nameEn.textContent = "Sheikh Dr. Ahmed Naeinaa"; }
    else { nameAr.textContent = "Ahmed Naeinaa"; nameEn.textContent = "الشيخ الدكتور أحمد نعينع"; }
    render();
    if (state.current) {
      updatePlayerUI();
      el.elapsed.textContent = dur(el.audio.currentTime || 0);
      if (isFinite(el.audio.duration) && el.audio.duration) el.total.textContent = dur(el.audio.duration);
      renderSurahPage(state.current.n, state.current.type, true);
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  /* ---------- library ---------- */

  function visible() {
    var q = state.query.trim().toLowerCase();
    if (!q) return SU;
    return SU.filter(function (s) {
      return s.ar.indexOf(q) > -1 || s.en.toLowerCase().indexOf(q) > -1 || String(s.n) === q ||
        String(s.n).replace(/\d/g, function (d) { return AR_D[+d]; }) === q;
    });
  }

  function render() {
    var list = visible();
    el.count.textContent = t("count")(list.length);
    el.empty.hidden = list.length > 0;
    var frag = document.createDocumentFragment();
    list.forEach(function (s) {
      var a = document.createElement("a");
      a.className = "card" + (state.current && state.current.n === s.n && state.current.type === state.type ? " playing" : "");
      a.href = "#/surah/" + s.n + "/" + state.type;
      a.setAttribute("role", "listitem");
      a.setAttribute("data-n", s.n);
      var primary = state.lang === "ar" ? s.ar : s.en;
      var secondary = state.lang === "ar" ? s.en : s.ar;
      a.innerHTML =
        '<span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
        '<span class="card-num">' + num(s.n) + '</span>' +
        '<span class="card-names"><span class="card-ar">' + primary + '</span><span class="card-en">' + secondary + '</span></span>';
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        play(s.n, state.type, true);
      });
      frag.appendChild(a);
    });
    el.grid.innerHTML = "";
    el.grid.appendChild(frag);

    var s = SOURCES[state.type];
    el.quality.textContent = state.type === "murattal" ? t("qualityMurattal") : t("qualityMujawwad");
    el.aboutMeta.textContent = state.lang === "ar"
      ? "المصدر: mp3quran.net للمرتل، وأرشيف الإنترنت للمجود. الرواية: حفص عن عاصم."
      : "Sources: mp3quran.net for the murattal, the Internet Archive for the mujawwad. Riwayah: Hafs from 'Asim.";

    document.querySelectorAll(".seg").forEach(function (b) {
      var on = b.getAttribute("data-type") === state.type;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  /* ---------- player ---------- */

  function play(n, type, autoplay) {
    var s = byNum(n);
    if (!s) return;
    state.current = { n: n, type: type };
    state.triedFallback = false;
    el.audio.src = srcFor(n, type);
    el.audio.playbackRate = parseFloat(el.speedBtn.getAttribute("data-rate") || "1");
    if (autoplay !== false) el.audio.play().catch(function () {});
    updatePlayerUI();
    render();
    if (location.hash !== "#/surah/" + n + "/" + type) {
      history.pushState(null, "", "#/surah/" + n + "/" + type);
      route();
    }
  }

  function updatePlayerUI() {
    if (!state.current) return;
    var s = byNum(state.current.n);
    el.pTitle.textContent = state.lang === "ar" ? s.ar : s.en;
    el.pSub.textContent = typeLabel(state.current.type) + " · " + (state.lang === "ar" ? "الشيخ الدكتور أحمد نعينع" : "Sheikh Dr. Ahmed Naeinaa") + " · " + num(state.current.n) + " / " + num(114);
    el.pTileNum.textContent = num(state.current.n);
    el.pDownload.href = srcFor(state.current.n, state.current.type);
    el.pDownload.setAttribute("download", "");
    var fav = state.favs.indexOf(state.current.n + ":" + state.current.type) > -1;
    el.favBtn.classList.toggle("on", fav);
    var sMeta = byNum(state.current.n)[state.current.type === "murattal" ? "mur" : "muj"];
    el.total.textContent = dur(sMeta.d);
  }

  function toggle() {
    if (!state.current) { play(1, state.type, true); return; }
    if (el.audio.paused) el.audio.play().catch(function () {}); else el.audio.pause();
  }

  function step(dir) {
    if (!state.current) { play(1, state.type, true); return; }
    var n = state.current.n;
    if (state.shuffle) {
      n = 1 + Math.floor(Math.random() * 114);
    } else {
      n = n + dir;
      if (n < 1) n = 114;
      if (n > 114) n = 1;
    }
    play(n, state.current.type, true);
  }

  el.playBtn.addEventListener("click", toggle);
  document.getElementById("nextBtn").addEventListener("click", function () { step(1); });
  document.getElementById("prevBtn").addEventListener("click", function () { step(-1); });
  document.getElementById("fwdBtn").addEventListener("click", function () { el.audio.currentTime = Math.min(el.audio.duration || 0, el.audio.currentTime + 10); });
  document.getElementById("backBtn").addEventListener("click", function () { el.audio.currentTime = Math.max(0, el.audio.currentTime - 10); });

  el.audio.addEventListener("play", function () { el.playBtn.classList.add("playing"); el.playBtn.setAttribute("aria-label", t("pause")); });
  el.audio.addEventListener("pause", function () { el.playBtn.classList.remove("playing"); el.playBtn.setAttribute("aria-label", t("play")); });
  el.audio.addEventListener("loadedmetadata", function () {
    el.total.textContent = dur(el.audio.duration);
    el.volume.value = el.audio.volume;
  });
  el.audio.addEventListener("timeupdate", function () {
    var d = el.audio.duration || 0;
    el.elapsed.textContent = dur(el.audio.currentTime);
    if (d) el.seek.value = String(Math.round((el.audio.currentTime / d) * 1000));
  });
  el.audio.addEventListener("ended", function () {
    if (el.audio.loop) return;
    step(1);
  });
  el.audio.addEventListener("error", function () {
    if (!state.current || state.triedFallback) return;
    var s = SOURCES[state.current.type];
    if (!s.fallbackBase) return;
    state.triedFallback = true;
    el.audio.src = s.fallbackBase + padTo(state.current.n, s.pad) + s.ext;
    el.audio.play().catch(function () {});
  });

  el.seek.addEventListener("input", function () {
    var d = el.audio.duration || 0;
    if (d) el.audio.currentTime = (Number(el.seek.value) / 1000) * d;
  });
  el.volume.addEventListener("input", function () { el.audio.volume = Number(el.volume.value); });

  var rates = [1, 1.25, 1.5, 2, 0.75];
  el.speedBtn.addEventListener("click", function () {
    var cur = parseFloat(el.speedBtn.getAttribute("data-rate") || "1");
    var i = (rates.indexOf(cur) + 1) % rates.length;
    el.audio.playbackRate = rates[i];
    el.speedBtn.setAttribute("data-rate", rates[i]);
    el.speedBtn.textContent = rates[i] + "×";
  });

  el.sleepBtn.addEventListener("click", function () {
    var seq = [0, 15, 30, 60];
    var i = (seq.indexOf(state.sleepMin) + 1) % seq.length;
    state.sleepMin = seq[i];
    if (state.sleepTimer) { clearTimeout(state.sleepTimer); state.sleepTimer = null; }
    if (state.sleepMin) {
      state.sleepTimer = setTimeout(function () { el.audio.pause(); state.sleepMin = 0; el.sleepBtn.textContent = "⏱"; el.sleepBtn.classList.remove("on"); }, state.sleepMin * 60000);
    }
    el.sleepBtn.textContent = state.sleepMin ? state.sleepMin + "m" : "⏱";
    el.sleepBtn.classList.toggle("on", !!state.sleepMin);
  });

  el.shuffleBtn.addEventListener("click", function () {
    state.shuffle = !state.shuffle;
    el.shuffleBtn.classList.toggle("on", state.shuffle);
  });
  el.repeatBtn.addEventListener("click", function () {
    el.audio.loop = !el.audio.loop;
    el.repeatBtn.classList.toggle("on", el.audio.loop);
  });
  el.favBtn.addEventListener("click", function () {
    if (!state.current) return;
    var key = state.current.n + ":" + state.current.type;
    var i = state.favs.indexOf(key);
    if (i > -1) state.favs.splice(i, 1); else state.favs.push(key);
    localStorage.setItem("naeenaa:favs", JSON.stringify(state.favs));
    el.favBtn.classList.toggle("on", i === -1);
  });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.code === "Space") { e.preventDefault(); toggle(); }
  });

  /* ---------- surah page + routing ---------- */

  function renderSurahPage(n, type, keepScroll) {
    var s = byNum(n);
    if (!s) return;
    var meta = s[type === "murattal" ? "mur" : "muj"];
    el.spNum.textContent = num(n);
    el.spName.textContent = state.lang === "ar" ? s.ar : s.en;
    el.spNameEn.textContent = state.lang === "ar" ? s.en : s.ar;
    el.spMeta.innerHTML =
      "<li><b>" + t("metaType") + ":</b> " + typeLabel(type) + "</li>" +
      "<li><b>" + t("metaRiwayah") + ":</b> " + (state.lang === "ar" ? SOURCES[type].riwayah : SOURCES[type].riwayahEn) + "</li>" +
      "<li><b>" + t("metaDuration") + ":</b> " + dur(meta.d) + "</li>" +
      "<li><b>" + t("metaVerses") + ":</b> " + num(s.v) + "</li>" +
      "<li><b>" + t("metaRevelation") + ":</b> " + (s.rev === "مكية" ? t("makki") : t("madani")) + "</li>" +
      "<li><b>" + t("metaQuality") + ":</b> " + (state.lang === "ar" ? num(meta.b) + " كيلوبت" : meta.b + " kbps") + "</li>";
    var url = srcFor(n, type);
    el.spDownload.href = url;
    el.spDownload.setAttribute("download", "");
    var S = SOURCES[type];
    el.spSource.textContent = t("sourceLine")(state.lang === "ar" ? S.sourceAr : S.sourceEn);
    var playing = state.current && state.current.n === n && state.current.type === type && !el.audio.paused;
    el.spPlay.querySelector("span").textContent = playing ? t("pause") : t("play");
    var prevN = n === 1 ? 114 : n - 1, nextN = n === 114 ? 1 : n + 1;
    el.spPrev.textContent = t("prev") + " · " + (state.lang === "ar" ? byNum(prevN).ar : byNum(prevN).en);
    el.spNext.textContent = t("next") + " · " + (state.lang === "ar" ? byNum(nextN).ar : byNum(nextN).en);
    el.spPrev.href = "#/surah/" + prevN + "/" + type;
    el.spNext.href = "#/surah/" + nextN + "/" + type;
    if (!keepScroll) window.scrollTo(0, 0);
  }

  el.spPlay.addEventListener("click", function () {
    if (!state.current || state.current.n !== Number(el.spNum.getAttribute("data-n"))) return;
    toggle();
    renderSurahPage(state.current.n, state.current.type, true);
  });

  el.spShare.addEventListener("click", function () {
    var link = location.origin + location.pathname + location.hash;
    var done = function () { var old = el.spShare.textContent; el.spShare.textContent = t("copied"); setTimeout(function () { el.spShare.textContent = old; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done);
    else done();
  });

  function route() {
    var m = /^#\/surah\/(\d+)\/(murattal|mujawwad)$/.exec(location.hash);
    if (m) {
      var n = Number(m[1]), type = m[2];
      state.type = type;
      el.home.hidden = true;
      el.page.hidden = false;
      el.spNum.setAttribute("data-n", n);
      if (!state.current || state.current.n !== n || state.current.type !== type) {
        state.current = { n: n, type: type };
        el.audio.src = srcFor(n, type);
        updatePlayerUI();
      }
      renderSurahPage(n, type);
      render();
      window.scrollTo(0, 0);
    } else {
      el.home.hidden = false;
      el.page.hidden = true;
      if (location.hash === "#library" || location.hash === "#about") {
        var target = document.querySelector(location.hash);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      render();
    }
  }

  window.addEventListener("hashchange", route);
  window.addEventListener("popstate", route);

  /* ---------- wiring ---------- */

  el.search.addEventListener("input", function () { state.query = el.search.value; render(); });

  document.querySelectorAll(".seg").forEach(function (b) {
    b.addEventListener("click", function () {
      state.type = b.getAttribute("data-type");
      render();
      if (!el.page.hidden && state.current) {
        history.replaceState(null, "", "#/surah/" + state.current.n + "/" + state.type);
        renderSurahPage(state.current.n, state.type);
      }
    });
  });

  document.querySelectorAll("[data-jump-type]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.type = b.getAttribute("data-jump-type");
      render();
      document.getElementById("library").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.getElementById("langToggle").addEventListener("click", function () {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("naeenaa:lang", state.lang);
    applyLang();
  });

  document.getElementById("themeToggle").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("naeenaa:theme", state.theme);
    applyTheme();
  });

  document.getElementById("year").textContent = num(new Date().getFullYear());

  applyTheme();
  state.current = { n: 1, type: "murattal" };
  el.audio.src = srcFor(1, "murattal");
  updatePlayerUI();
  applyLang();
  route();
})();
