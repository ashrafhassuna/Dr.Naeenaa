/* Naeinaa — external recitations.
   Audio is never stored here: every recording plays from AUDIO.base. */
(function () {
  "use strict";
  var A = window.AUDIO, REC = window.RECITATIONS;
  var ARC = window.ARCHIVE_RECITATIONS || [], ALL = REC.concat(ARC);
  var AR_D = "٠١٢٣٤٥٦٧٨٩";

  var T = {
    ar: {
      navRecitations: "التسجيلات", navBio: "السيرة", navSources: "المصادر",
      title: "الشيخ الدكتور", verseRef: "المزمل ٤",
      lede: "تسجيلات خارجية بصوته، من المساجد والمجالس، تُشغَّل من مصدرها كما هي.",
      ctaListen: "استمع إلى التسجيلات", ctaBio: "السيرة",
      photoCaption: "الشيخ الدكتور أحمد نعينع",
      photoCredit: "صورة: NeinaaQari، رخصة CC BY-SA 4.0",
      libTitle: "التسجيلات الخارجية",
      libSub: function (n) { return num(n) + " تسجيلاً · مسجّلة خارج الاستوديو"; },
      group1: "من مكتبة هدى القرآن الصوتية",
      group2: "تسجيلات الفجر والمناسبات",
      libSub2: function (n) { return num(n) + " تسجيلاً · من أرشيف الإنترنت، تُشغَّل من مصدرها"; },
      itemPage: "صفحة التسجيل على أرشيف الإنترنت",
      venueNote: "بعض التسجيلات لا يذكر مصدرها مكاناً ولا تاريخاً، فجاءت بالسورة والمقطع فقط، بلا سطر مكان.",
      searchPlaceholder: "ابحث بسورة أو مسجد أو تاريخ",
      noResults: "لا يوجد تسجيل بهذا البحث.",
      quality: "كل تسجيل هنا يُشغَّل من مصدره مباشرة: الثمانية الأولى من مكتبة هدى القرآن الصوتية بجودة ٣٢ كيلوبت تقريباً، وتلاوات الفجر من أرشيف الإنترنت بجودة ١٢٨ كيلوبت. لا يُحفظ أي ملف على هذا الموقع.",
      bioTitle: "السيرة",
      sourcesTitle: "المصادر",
      sourcesNote: "كل تسجيل هنا يُشغَّل من خادم مكتبة هدى القرآن الصوتية، ولا يُحفظ على هذا الموقع. الصوت ملك أصحابه.",
      backAll: "كل التسجيلات", play: "تشغيل", pause: "إيقاف", download: "تحميل", share: "نسخ الرابط", copied: "تم نسخ الرابط",
      footerNote: "تسجيلات خارجية للشيخ الدكتور أحمد نعينع",
      metaSurah: "السورة", metaRange: "المقطع", metaDuration: "المدة", metaSource: "المصدر",
      sourceLine: function (h) { return "المصدر: " + h + "."; },
      prev: "السابق", next: "التالي", recitation: "تسجيل",
      surahWord: "سورة",
      sameTitle: "تسجيلات أخرى فيها هذه السورة",
      allLibTitle: "كل التسجيلات",
      allLibCount: function (n) { return num(n) + " تسجيلاً"; },
      sameCount: function (a, b) { return num(a) + " من " + num(b); }
    },
    en: {
      navRecitations: "Recitations", navBio: "Biography", navSources: "Sources",
      title: "Sheikh Dr.", verseRef: "Al-Muzzammil 73:4",
      lede: "External recordings in his voice, from mosques and gatherings, played from where they are hosted.",
      ctaListen: "Listen to the recordings", ctaBio: "Biography",
      photoCaption: "Sheikh Dr. Ahmed Naeinaa",
      photoCredit: "Photo: NeinaaQari, CC BY-SA 4.0",
      libTitle: "External recitations",
      libSub: function (n) { return n + " recordings · recorded outside the studio"; },
      group1: "From the Hoda Al-Quran library",
      group2: "Fajr and occasion recordings",
      libSub2: function (n) { return n + " recordings · from the Internet Archive, played from the source"; },
      itemPage: "the item page on the Internet Archive",
      venueNote: "Some recordings name no venue or date in the source, so they carry the surah and the passage only.",
      searchPlaceholder: "Search by surah, mosque or date",
      noResults: "No recording matches that search.",
      quality: "Every recording here plays from its own source: the first eight from the Hoda Al-Quran library at about 32 kbps, and the fajr recordings from the Internet Archive at 128 kbps. No file is stored on this site.",
      bioTitle: "Biography",
      sourcesTitle: "Sources",
      sourcesNote: "Every recording here plays from the Hoda Al-Quran server and is not stored on this site. The audio belongs to its owners.",
      backAll: "All recordings", play: "Play", pause: "Pause", download: "Download", share: "Copy link", copied: "Link copied",
      footerNote: "External recordings of Sheikh Dr. Ahmed Naeinaa",
      metaSurah: "Surah", metaRange: "Passage", metaDuration: "Duration", metaSource: "Source",
      sourceLine: function (h) { return "Source: " + h + "."; },
      prev: "Previous", next: "Next", recitation: "Recitation",
      surahWord: "Surah",
      sameTitle: "Other recordings that include this surah",
      allLibTitle: "The whole library",
      allLibCount: function (n) { return n + " recordings"; },
      sameCount: function (a, b) { return a + " of " + b; }
    }
  };

  var BIO = {
    ar: [
      "وُلد الشيخ الدكتور أحمد أحمد نعينع في ١٥ مارس ١٩٥٤ بقرية مطوبس في محافظة كفر الشيخ، في أسرة عملَ أبوه بتجارة القطن. تعلّم القرآن في كُتّاب القرية، وأتمّ حفظه قبل أن يتمّ الثامنة، وأخذ أحكام التجويد عن الشيخ أحمد الشوا.",
      "ثم انتقل إلى الإسكندرية لدراسة الطب، وفيها تعلّم القراءات العشر على يد الشيخ محمد فريد النعماني وزوجته الشيخة أم السعد، وكان يذهب إليهما ساعتين بعد الفجر قبل أن يذهب إلى الجامعة. وكان من أكثر من تأثّر بهم في التلاوة الشيخ مصطفى إسماعيل، الذي يعدّه أستاذه الأول.",
      "تخرّج طبيباً في كلية الطب بجامعة الإسكندرية وتخصّص في طب الأطفال، وحصل على الماجستير والدكتوراه، وعمل في مستشفى الجامعة ثم في إدارة مستشفى الأطفال. ومن جمعه بين المهنتين جاء لقبه «القارئ الطبيب».",
      "اعتُمد قارئاً في الإذاعة والتلفزيون المصريين سنة ١٩٧٩، وسجّل المصحف المرتل كاملاً لإذاعة مصر وإذاعة أبوظبي. وتلا في المناسبات الرسمية في عهد أكثر من رئيس، وفي سنة ٢٠٢٥ صار شيخ عموم المقارئ المصرية."
    ],
    en: [
      "Sheikh Dr. Ahmad Ahmad Naeinaa was born on 15 March 1954 in the village of Metoubes in Kafr El-Sheikh governorate, where his father traded cotton. He learned the Quran at the village kuttab and had memorised all of it before he was eight, taking the rules of tajwid from Sheikh Ahmed el-Shawa.",
      "He moved to Alexandria to study medicine, and there he studied the ten canonical readings under Sheikh Muhammad Farid al-Nu'mani and his wife, Sheikha Umm al-Saad, going to them for two hours after the dawn prayer before university. Among reciters, Sheikh Mustafa Ismail influenced him most, and he calls him his first teacher.",
      "He graduated as a physician from Alexandria University, specialised in paediatrics, took his master's and doctorate, and worked at the university hospital before moving into its administration. From the two careers came his name, «the physician reciter».",
      "He was accredited as a reciter at Egyptian Radio and Television in 1979, and recorded the complete Quran in murattal for Egyptian Radio and for Abu Dhabi Radio. He has recited at state occasions under more than one president, and in 2025 he became Egypt's Chief of Quran Recitations."
    ]
  };

  var TIMELINE = {
    ar: [
      ["١٩٥٤", "وُلد في ١٥ مارس بقرية مطوبس، محافظة كفر الشيخ."],
      ["قبل الثامنة", "أتمّ حفظ القرآن الكريم في كُتّاب القرية."],
      ["في الإسكندرية", "تعلّم القراءات العشر على يد الشيخ محمد فريد النعماني وأم السعد."],
      ["١٩٧٩", "اعتُمد قارئاً في الإذاعة والتلفزيون المصريين."],
      ["بعدها", "سجّل المصحف المرتل كاملاً لإذاعة مصر وإذاعة أبوظبي."],
      ["٢٠٢٥", "صار شيخ عموم المقارئ المصرية."]
    ],
    en: [
      ["1954", "Born on 15 March in Metoubes, Kafr El-Sheikh."],
      ["Before eight", "Completed memorising the Quran at the village kuttab."],
      ["In Alexandria", "Studied the ten readings under Sheikh Muhammad Farid al-Nu'mani and Umm al-Saad."],
      ["1979", "Accredited as a reciter at Egyptian Radio and Television."],
      ["After that", "Recorded the complete murattal for Egyptian Radio and Abu Dhabi Radio."],
      ["2025", "Became Egypt's Chief of Quran Recitations."]
    ]
  };

  var SOURCES = [
    { ar: "ويكيبيديا (بالإنجليزية): Ahmad Nuaina", en: "Wikipedia: Ahmad Nuaina", url: "https://en.wikipedia.org/wiki/Ahmad_Nuaina" },
    { ar: "وزارة الأوقاف المصرية: صفحة الشيخ", en: "Egyptian Ministry of Awqaf: his profile", url: "https://awkafonline.gov.eg/about/figures/212/%D9%81%D8%B6%D9%8A%D9%84%D8%A9-%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%A8-%D8%A3%D8%AD%D9%85%D8%AF-%D8%A3%D8%AD%D9%85%D8%AF-%D9%86%D8%B9%D9%8A%D9%86%D8%B9-%D8%B4%D9%8A%D8%AE-%D8%B9%D9%85%D9%88%D9%85-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%B1%D8%A6-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A%D8%A9" },
    { ar: "مكتبة هدى القرآن الصوتية: تسجيلاته الخارجية", en: "Hoda Al-Quran audio library: his external recitations", url: "https://www.hodaalquran.com/media/cat/57" },
    { ar: "ويكيميديا كومنز: الصورة (CC BY-SA 4.0)", en: "Wikimedia Commons: the photograph (CC BY-SA 4.0)", url: "https://commons.wikimedia.org/wiki/File:DrAhmedNeinaa.jpg" }
  ];

  var state = {
    lang: localStorage.getItem("naeenaa:lang") || "ar",
    theme: localStorage.getItem("naeenaa:theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    current: null, shuffle: false, sleepMin: 0, sleepTimer: null,
    favs: JSON.parse(localStorage.getItem("naeenaa:favs") || "[]")
  };

  function t(k) { return T[state.lang][k]; }
  function num(n) { return state.lang === "ar" ? String(n).replace(/\d/g, function (d) { return AR_D[+d]; }) : String(n); }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var out = h ? h + ":" + (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s) : m + ":" + (s < 10 ? "0" + s : s);
    return out;
  }
  function dur(sec) { return state.lang === "ar" ? num(fmt(sec)) : fmt(sec); }
  function byId(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
  function idx(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return i; return -1; }
  function url(r) { return r.url || (A.base + r.file); }
  function srcName(r) { return state.lang === "ar" ? (r.srcAr || A.hostAr) : (r.srcEn || A.hostEn); }
  function title(r) { return state.lang === "ar" ? r.ar : r.en; }
  function range(r) { return state.lang === "ar" ? r.rangeAr : r.rangeEn; }
  function nums(r) { return r.nums || r.surahs.map(num).join(" · "); }

  var el = {};
  ["grid", "grid2", "libSub", "libSub2", "qualityNote", "search", "searchCount", "bioBody", "timeline", "bioCite", "sourceList", "audio", "playBtn", "playIcon", "pauseIcon",
   "pTitle", "pSub", "pTileNum", "pElapsed", "pTotal", "seek", "volume", "speedBtn", "sleepBtn", "favBtn", "repeatBtn",
   "shuffleBtn", "pDownload", "home", "page", "rpNum", "rpName", "rpNameEn", "rpMeta", "rpPlay", "rpDownload", "rpShare",
   "rpSource", "rpPrev", "rpNext", "rpSameBlock", "rpSameList", "rpLibGrid", "rpLibCount",
   "rpLibSearch", "rpLibSearchCount"].forEach(function (id) {
    el[id === "grid" ? "grid" : id] = document.getElementById(id === "page" ? "recPage" : id);
  });

  function applyLang() {
    var ar = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = ar ? "EN" : "ع";
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (typeof T[state.lang][k] === "string") n.textContent = T[state.lang][k];
    });
    document.title = ar ? "الشيخ الدكتور أحمد نعينع | التسجيلات الخارجية" : "Sheikh Dr. Ahmed Naeinaa | External recitations";
    var nameAr = document.querySelector(".name-ar"), nameEn = document.querySelector(".name-en");
    if (ar) { nameAr.textContent = "أحمد نعينع"; nameEn.textContent = "Sheikh Dr. Ahmed Naeinaa"; }
    else { nameAr.textContent = "Ahmed Naeinaa"; nameEn.textContent = "الشيخ الدكتور أحمد نعينع"; }
    render();
    renderBio();
    if (state.current) { updatePlayerUI(); renderRecPage(state.current.id, true); }
  }

  function renderBio() {
    el.bioBody.innerHTML = BIO[state.lang].map(function (p) { return "<p>" + p + "</p>"; }).join("");
    el.timeline.innerHTML = TIMELINE[state.lang].map(function (x) {
      return "<li><span class='tl-date'>" + x[0] + "</span><span class='tl-text'>" + x[1] + "</span></li>";
    }).join("");
    el.bioCite.textContent = state.lang === "ar"
      ? "السيرة مبنية على ويكيبيديا وصفحة الشيخ في موقع وزارة الأوقاف المصرية."
      : "The biography is drawn from Wikipedia and his profile on the Egyptian Ministry of Awqaf site.";
    el.sourceList.innerHTML = SOURCES.map(function (s) {
      return "<li><a href='" + s.url + "' target='_blank' rel='noopener'>" + (state.lang === "ar" ? s.ar : s.en) + "</a></li>";
    }).join("");
  }

  function rowHTML(r) {
    var playing = state.current && state.current.id === r.id && !el.audio.paused;
    return "<a class='rec" + (playing ? " playing" : "") + "' href='#/recitation/" + r.id + "' role='listitem' data-id='" + r.id + "'>" +
      "<span class='rec-play' aria-hidden='true'><svg viewBox='0 0 24 24' width='12' height='12' fill='currentColor'><path d='M8 5v14l11-7z'/></svg></span>" +
      "<span class='rec-num'>" + nums(r) + "</span>" +
      "<span class='rec-names'><span class='rec-ar'>" + title(r) + "</span><span class='rec-en'>" + (state.lang === "ar" ? r.en : r.ar) + "</span>" +
      (r.srcAr ? "<span class='rec-src'>" + (state.lang === "ar" ? r.srcAr : r.srcEn) + "</span>" : "") + "</span>" +
      "<span class='rec-range'>" + range(r) + "</span>" +
      "<span class='rec-dur'>" + dur(r.dur) + "</span>" +
      "</a>";
  }

  function mount(list, items) {
    list.innerHTML = items.map(rowHTML).join("");
    list.querySelectorAll(".rec").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        play(a.getAttribute("data-id"));
      });
    });
  }

  function applyFilter() {
    var q = (el.search.value || "").trim().toLowerCase();
    var shown = 0, total = 0;
    [el.grid, el.grid2].forEach(function (list) {
      list.querySelectorAll(".rec").forEach(function (a) {
        total++;
        var hit = !q || (a.textContent || "").toLowerCase().indexOf(q) > -1;
        a.hidden = !hit;
        if (hit) shown++;
      });
    });
    el.searchCount.textContent = q ? (state.lang === "ar" ? num(shown) + " من " + num(total) : shown + " of " + total) : "";
  }

  /* Which surahs a recording carries. The first eight state them as numbers;
     the archive rows carry them as the Arabic numerals the source's own title
     gives, so both are read back into plain numbers here. */
  var surahCache = {};
  function toLatin(s) { return String(s).replace(/[\u0660-\u0669]/g, function (d) { return AR_D.indexOf(d); }); }
  function surahSet(r) {
    if (surahCache[r.id]) return surahCache[r.id];
    var set = {};
    if (r.surahs) r.surahs.forEach(function (n) { set[n] = true; });
    if (r.nums) toLatin(r.nums).split(/[^0-9]+/).forEach(function (s) { if (s) set[+s] = true; });
    surahCache[r.id] = set;
    return set;
  }
  function firstSurah(r) {
    if (r.surahs && r.surahs.length) return r.surahs[0];
    var m = r.nums ? /[\u0660-\u0669]+/.exec(String(r.nums)) : null;
    return m ? +toLatin(m[0]) : 0;
  }

  /* The other recordings that share a surah with this one, the closest first:
     the same opening surah, then the most surahs in common, then library order. */
  function relatedTo(r) {
    var mine = surahSet(r), myFirst = firstSurah(r), out = [];
    ALL.forEach(function (x, i) {
      if (x.id === r.id) return;
      var theirs = surahSet(x), shared = 0;
      for (var k in mine) if (theirs[k]) shared++;
      if (!shared) return;
      out.push({ r: x, i: i, shared: shared, primary: firstSurah(x) === myFirst && myFirst ? 1 : 0 });
    });
    out.sort(function (a, b) { return (b.primary - a.primary) || (b.shared - a.shared) || (a.i - b.i); });
    return out.slice(0, 10).map(function (o) { return o.r; });
  }

  function renderRelated(r) {
    var rel = relatedTo(r);
    el.rpSameBlock.hidden = !rel.length;
    if (!rel.length) { el.rpSameList.innerHTML = ""; return; }
    mount(el.rpSameList, rel);
  }

  function buildCompact() {
    el.rpLibGrid.innerHTML = ALL.map(function (r) {
      return "<a class='cl' href='#/recitation/" + r.id + "' data-id='" + r.id + "' title=" + JSON.stringify(range(r)) + ">" +
        "<span class='cl-name'>" + title(r) + "</span>" +
        "<span class='cl-dur'>" + dur(r.dur) + "</span></a>";
    }).join("");
    el.rpLibGrid.querySelectorAll(".cl").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        play(a.getAttribute("data-id"));
      });
    });
  }

  function applyLibFilter() {
    var q = (el.rpLibSearch.value || "").trim().toLowerCase();
    var shown = 0, total = 0;
    el.rpLibGrid.querySelectorAll(".cl").forEach(function (a) {
      total++;
      var hit = !q || (a.textContent || "").toLowerCase().indexOf(q) > -1;
      a.hidden = !hit;
      if (hit) shown++;
    });
    el.rpLibSearchCount.textContent = q ? T[state.lang].sameCount(shown, total) : "";
  }

  function renderAllLib(r) {
    if (state.libLang !== state.lang || !el.rpLibGrid.children.length) {
      buildCompact();
      state.libLang = state.lang;
    }
    el.rpLibGrid.querySelectorAll(".cl").forEach(function (a) {
      var on = a.getAttribute("data-id") === r.id;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    el.rpLibCount.textContent = T[state.lang].allLibCount(ALL.length);
    el.rpLibSearch.placeholder = t("searchPlaceholder");
    applyLibFilter();
  }

  function render() {
    el.libSub.textContent = T[state.lang].libSub(ALL.length);
    el.libSub2.textContent = T[state.lang].libSub2(ARC.length);
    el.qualityNote.textContent = t("quality");
    mount(el.grid, REC);
    mount(el.grid2, ARC);
    el.search.placeholder = t("searchPlaceholder");
    applyFilter();
  }

  function play(id, autoplay) {
    var r = byId(id); if (!r) return;
    state.current = r;
    el.audio.src = url(r);
    el.audio.playbackRate = parseFloat(el.speedBtn.getAttribute("data-rate") || "1");
    if (autoplay !== false) el.audio.play().catch(function () {});
    updatePlayerUI(); render();
    if (location.hash !== "#/recitation/" + id) {
      history.pushState(null, "", "#/recitation/" + id);
      route();
    }
  }

  function updatePlayerUI() {
    var r = state.current; if (!r) return;
    el.pTitle.textContent = title(r);
    el.pSub.textContent = t("recitation") + " · " + (state.lang === "ar" ? "الشيخ الدكتور أحمد نعينع" : "Sheikh Dr. Ahmed Naeinaa");
    el.pTileNum.textContent = nums(r);
    el.pDownload.href = url(r);
    el.pDownload.setAttribute("download", "");
    el.pTotal.textContent = dur(r.dur);
    el.favBtn.classList.toggle("on", state.favs.indexOf(r.id) > -1);
  }

  function toggle() {
    if (!state.current) { play(ALL[0].id); return; }
    if (el.audio.paused) el.audio.play().catch(function () {}); else el.audio.pause();
  }
  function step(dir) {
    if (!state.current) { play(ALL[0].id); return; }
    var i = idx(state.current.id);
    i = state.shuffle ? Math.floor(Math.random() * ALL.length) : (i + dir + ALL.length) % ALL.length;
    play(ALL[i].id);
  }

  el.playBtn.addEventListener("click", toggle);
  document.getElementById("nextBtn").addEventListener("click", function () { step(1); });
  document.getElementById("prevBtn").addEventListener("click", function () { step(-1); });
  document.getElementById("fwdBtn").addEventListener("click", function () { el.audio.currentTime = Math.min(el.audio.duration || 0, el.audio.currentTime + 10); });
  document.getElementById("backBtn").addEventListener("click", function () { el.audio.currentTime = Math.max(0, el.audio.currentTime - 10); });
  el.audio.addEventListener("play", function () { el.playBtn.classList.add("playing"); render(); });
  el.audio.addEventListener("pause", function () { el.playBtn.classList.remove("playing"); render(); });
  el.audio.addEventListener("loadedmetadata", function () { el.pTotal.textContent = dur(el.audio.duration); el.volume.value = el.audio.volume; });
  el.audio.addEventListener("timeupdate", function () {
    var d = el.audio.duration || 0;
    el.pElapsed.textContent = dur(el.audio.currentTime);
    if (d) el.seek.value = String(Math.round((el.audio.currentTime / d) * 1000));
  });
  el.audio.addEventListener("ended", function () { if (!el.audio.loop) step(1); });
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
    state.sleepMin = seq[(seq.indexOf(state.sleepMin) + 1) % seq.length];
    if (state.sleepTimer) { clearTimeout(state.sleepTimer); state.sleepTimer = null; }
    if (state.sleepMin) state.sleepTimer = setTimeout(function () { el.audio.pause(); state.sleepMin = 0; el.sleepBtn.textContent = "⏱"; el.sleepBtn.classList.remove("on"); }, state.sleepMin * 60000);
    el.sleepBtn.textContent = state.sleepMin ? state.sleepMin + "m" : "⏱";
    el.sleepBtn.classList.toggle("on", !!state.sleepMin);
  });
  el.shuffleBtn.addEventListener("click", function () { state.shuffle = !state.shuffle; el.shuffleBtn.classList.toggle("on", state.shuffle); });
  el.repeatBtn.addEventListener("click", function () { el.audio.loop = !el.audio.loop; el.repeatBtn.classList.toggle("on", el.audio.loop); });
  el.favBtn.addEventListener("click", function () {
    if (!state.current) return;
    var i = state.favs.indexOf(state.current.id);
    if (i > -1) state.favs.splice(i, 1); else state.favs.push(state.current.id);
    localStorage.setItem("naeenaa:favs", JSON.stringify(state.favs));
    el.favBtn.classList.toggle("on", i === -1);
  });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.code === "Space") { e.preventDefault(); toggle(); }
  });

  function renderRecPage(id, keep) {
    var r = byId(id); if (!r) return;
    el.rpNum.textContent = nums(r);
    el.rpName.textContent = title(r);
    el.rpNameEn.textContent = state.lang === "ar" ? r.en : r.ar;
    el.rpMeta.innerHTML =
      "<li><b>" + t("metaSurah") + ":</b> " + nums(r) + "</li>" +
      "<li><b>" + t("metaRange") + ":</b> " + range(r) + "</li>" +
      "<li><b>" + t("metaDuration") + ":</b> " + dur(r.dur) + "</li>" +
      "<li><b>" + t("metaSource") + ":</b> " + srcName(r) + "</li>";
    el.rpDownload.href = url(r);
    el.rpDownload.setAttribute("download", "");
    el.rpSource.innerHTML = t("sourceLine")(srcName(r)) +
      (r.item ? " <a href='" + r.item + "' target='_blank' rel='noopener'>" + t("itemPage") + "</a>" : "");
    el.rpPlay.querySelector("span").textContent = (state.current && state.current.id === id && !el.audio.paused) ? t("pause") : t("play");
    renderRelated(r);
    renderAllLib(r);
    var i = idx(id), p = ALL[(i - 1 + ALL.length) % ALL.length], n = ALL[(i + 1) % ALL.length];
    el.rpPrev.textContent = t("prev") + " · " + title(p);
    el.rpNext.textContent = t("next") + " · " + title(n);
    el.rpPrev.href = "#/recitation/" + p.id;
    el.rpNext.href = "#/recitation/" + n.id;
    if (!keep) window.scrollTo(0, 0);
  }

  el.rpPlay.addEventListener("click", function () {
    if (!state.current || state.current.id !== el.rpNum.getAttribute("data-id")) return;
    toggle();
    renderRecPage(state.current.id, true);
  });
  el.rpShare.addEventListener("click", function () {
    var link = location.origin + location.pathname + location.hash;
    var done = function () { var o = el.rpShare.textContent; el.rpShare.textContent = t("copied"); setTimeout(function () { el.rpShare.textContent = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done); else done();
  });

  function route() {
    var m = /^#\/recitation\/([a-z0-9-]+)$/.exec(location.hash);
    if (m && byId(m[1])) {
      var r = byId(m[1]);
      el.home.hidden = true; el.page.hidden = false;
      el.rpNum.setAttribute("data-id", r.id);
      if (!state.current || state.current.id !== r.id) { state.current = r; el.audio.src = url(r); updatePlayerUI(); }
      renderRecPage(r.id);
      render();
    } else {
      el.home.hidden = false; el.page.hidden = true;
      if (location.hash === "#library" || location.hash === "#bio" || location.hash === "#sources") {
        var tgt = document.querySelector(location.hash);
        if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      render();
    }
  }

  window.addEventListener("hashchange", route);
  window.addEventListener("popstate", route);
  el.search.addEventListener("input", applyFilter);
  el.rpLibSearch.addEventListener("input", applyLibFilter);

  document.getElementById("langToggle").addEventListener("click", function () {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("naeenaa:lang", state.lang);
    applyLang();
  });
  document.getElementById("themeToggle").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("naeenaa:theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
  });
  document.getElementById("year").textContent = num(new Date().getFullYear());

  document.documentElement.setAttribute("data-theme", state.theme);
  state.current = ALL[0];
  el.audio.src = url(ALL[0]);
  updatePlayerUI();
  applyLang();
  route();
})();
