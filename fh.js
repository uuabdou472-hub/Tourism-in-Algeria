const bar = document.getElementById("bar");
const sun = document.getElementById("sun");
const navbar = document.querySelector(".navbar");
const hero = document.querySelector(".hero");
const hello = document.getElementById("hello");
const modeButton = document.getElementById("mode");
const langButton = document.getElementById("lang");
const grid = document.getElementById("grid");

let lang = "ar";
let isNight = false;

window.addEventListener("scroll", function () {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = (window.scrollY / maxScroll) * 100;
  bar.style.width = percent + "%";
  sun.style.transform = "translateY(" + window.scrollY * 0.4 + "px)";

  if (window.scrollY > 60) {
    navbar.classList.add("solid");
  } else {
    navbar.classList.remove("solid");
  }
});

const greetings = ["مرحبا", "ⴰⵣⵓⵍ", "Bienvenue", "Welcome"];
let g = 0;

setInterval(function () {
  hello.style.opacity = 0;
  setTimeout(function () {
    g = g + 1;
    if (g === greetings.length) {
      g = 0;
    }
    hello.textContent = greetings[g];
    hello.style.opacity = 1;
  }, 400);
}, 2200);

//  الليل والنهار //
function updateModeButton() {
  if (isNight) {
    modeButton.textContent = lang === "ar" ? "النهار" : "Day";
  } else {
    modeButton.textContent = lang === "ar" ? "الليل" : "Night";
  }
}

modeButton.addEventListener("click", function () {
  isNight = !isNight;
  if (isNight) {
    hero.classList.add("night");
  } else {
    hero.classList.remove("night");
  }
  updateModeButton();
});

// بيانات الولايات //
const wilayas = [
  {
    n: "الجزائر العاصمة",
    nEn: "Algiers",
    no: 16,
    sub: "القصبة العتيقة",
    subEn: "The old Casbah",
    tags: "history coast",
    img: "algiers",
    color: "#1f7aa8",
  },
  {
    n: "وهران",
    nEn: "Oran",
    no: 31,
    sub: "الباهية، مدينة الراي",
    subEn: "The city of Rai",
    tags: "coast",
    img: "oran",
    color: "#1f8fb5",
  },
  {
    n: "قسنطينة",
    nEn: "Constantine",
    no: 25,
    sub: "مدينة الجسور المعلقة",
    subEn: "City of hanging bridges",
    tags: "history",
    img: "constantine",
    color: "#8a5a3b",
  },
  {
    n: "تلمسان",
    nEn: "Tlemcen",
    no: 13,
    sub: "عاصمة الزيانيين",
    subEn: "Capital of the Zayyanids",
    tags: "history",
    img: "tlemcen",
    color: "#2e8b6a",
  },
  {
    n: "جيجل",
    nEn: "Jijel",
    no: 18,
    sub: "الكورنيش الجيجلي",
    subEn: "The Jijel coast",
    tags: "coast",
    img: "jijel",
    color: "#1fa3a3",
  },
  {
    n: "تيبازة",
    nEn: "Tipaza",
    no: 42,
    sub: "آثار على شاطئ البحر",
    subEn: "Ruins by the sea",
    tags: "history coast",
    img: "tipaza",
    color: "#2a8fb0",
  },
  {
    n: "باتنة (تيمقاد)",
    nEn: "Batna (Timgad)",
    no: 5,
    sub: "مدينة رومانية",
    subEn: "A Roman city",
    tags: "history",
    img: "timgad",
    color: "#c9a46a",
  },
  {
    n: "البويرة (تيكجدة)",
    nEn: "Bouira (Tikjda)",
    no: 10,
    sub: "جبال جرجرة",
    subEn: "Djurdjura mountains",
    tags: "mountain",
    img: "tikjda",
    color: "#35577d",
  },
  {
    n: "غرداية",
    nEn: "Ghardaia",
    no: 47,
    sub: "وادي مزاب",
    subEn: "M'Zab valley",
    tags: "desert history",
    img: "ghardaia",
    color: "#e9a6a0",
  },
  {
    n: "بسكرة",
    nEn: "Biskra",
    no: 7,
    sub: "عروس الزيبان",
    subEn: "Bride of the Zibans",
    tags: "desert",
    img: "biskra",
    color: "#e0a84a",
  },
  {
    n: "تمنراست",
    nEn: "Tamanrasset",
    no: 11,
    sub: "جبال الهقار",
    subEn: "Hoggar mountains",
    tags: "desert mountain",
    img: "tamanrasset",
    color: "#3a1f2b",
  },
  {
    n: "جانت",
    nEn: "Djanet",
    no: 56,
    sub: "الطاسيلي ناجر",
    subEn: "Tassili n'Ajjer",
    tags: "desert history",
    img: "djanet",
    color: "#a2502a",
  },
];

//  رسم البطاقات //
function drawCards() {
  let html = "";

  for (let i = 0; i < wilayas.length; i++) {
    const w = wilayas[i];
    const name = lang === "ar" ? w.n : w.nEn;
    const sub = lang === "ar" ? w.sub : w.subEn;
    const label = lang === "ar" ? "ولاية " + w.no : "Wilaya " + w.no;
    const visited = lang === "ar" ? "تمت الزيارة" : "Visited";

    let cls = "card";
    if (w.stamped) {
      cls += " stamped";
    }
    if (filter !== "all" && w.tags.indexOf(filter) === -1) {
      cls += "hide";
    }
    html +=
      '<article class="' + cls + '" data-i="' + i + '">' +
      '<div class="photo" style="background:' + w.color + '">' +
      '<img src="images/' + w.img + '.jpg" alt="' + name + '" onerror="this.remove()">' +
      "</div>" +
      '<div class="badge">' + label + "</div>" +
      "<h3>" + name + "</h3>" +
      "<span>" + sub + "</span>" +
      '<div class="stamp">' + visited + "</div>" +
      "</article>";
  }

  grid.innerHTML = html;

  updateCount();
}

let filter = "all";
let current = null;
const modal = document.getElementById("modal");

const details = [
  {
    t: "القصبة العتيقة تطل على خليج المتوسط، وفيها قصور وأزقة تحكي قرونًا من التاريخ.",
    tEn: "The old Casbah overlooks the Mediterranean bay, with palaces and alleys that carry centuries of history.",
    s: "الربيع والخريف",
    sEn: "Spring and autumn",
    f: "البوراك وقلب اللوز",
    fEn: "Bourek and qalb el louz",
  },
  {
    t: "مدينة الراي وحصن سانتا كروز فوق جبل مرجاجو، وكورنيش طويل يضيء في الليل.",
    tEn: "The city of Rai music, with Santa Cruz fort above Mount Murdjadjo and a long seafront that lights up at night.",
    s: "الصيف والربيع",
    sEn: "Summer and spring",
    f: "الكرنتيطة",
    fEn: "Karantika (chickpea flan)",
  },
  {
    t: "مدينة فوق صخرة يشقّها وادي الرمال، وتربط ضفتيها جسور معلقة أشهرها جسر سيدي مسيد.",
    tEn: "A city on a rock split by the Rhumel gorge, linked by hanging bridges, the best known being Sidi M'Cid.",
    s: "الربيع والخريف",
    sEn: "Spring and autumn",
    f: "الجوزية (حلوى الجوز والعسل)",
    fEn: "Jouzia (walnut and honey sweet)",
  },
  {
    t: "مدينة العلم والفن الأندلسي، فيها المسجد الكبير الذي بُني عام 1082 ومنارة المنصورة الشاهقة.",
    tEn: "A city of learning and Andalusian art, with the Great Mosque built in 1082 and the tall minaret of Mansourah.",
    s: "الربيع",
    sEn: "Spring",
    f: "الحريرة والحلويات الأندلسية",
    fEn: "Harira and Andalusian sweets",
  },
  {
    t: "شواطئ ذهبية وكهوف عجيبة وغابات تصل إلى البحر، وتُعد من أجمل سواحل المتوسط.",
    tEn: "Golden beaches, remarkable caves and forests that reach the sea, among the most beautiful Mediterranean coasts.",
    s: "الصيف، من جوان إلى سبتمبر",
    sEn: "Summer, June to September",
    f: "السردين المشوي",
    fEn: "Grilled sardines",
  },
  {
    t: "مدينة فينيقية ثم رومانية على البحر، مسجلة في التراث العالمي، وبقربها الضريح الملكي الموريتاني.",
    tEn: "A Phoenician then Roman city by the sea, a World Heritage site, near the Royal Mausoleum of Mauretania.",
    s: "الربيع والصيف",
    sEn: "Spring and summer",
    f: "المحار والقمبري",
    fEn: "Oysters and shrimp",
  },
  {
    t: "أسسها الإمبراطور تراجان عام 100م وتُعرف بـ«بومبي أفريقيا»، وهي ضمن التراث العالمي.",
    tEn: "Founded by Emperor Trajan around 100 AD, known as the Pompeii of Africa, and a World Heritage site.",
    s: "الربيع والخريف",
    sEn: "Spring and autumn",
    f: "الشخشوخة الشاوية",
    fEn: "Chakhchoukha of the Chaoui region",
  },
  {
    t: "جبال جرجرة بثلوجها وقمة لالا خديجة، ومكان رائع للتزلج والمشي.",
    tEn: "The Djurdjura mountains with their snow and the peak of Lalla Khedidja, ideal for skiing and hiking.",
    s: "الشتاء لمشاهدة الثلج",
    sEn: "Winter, for the snow",
    f: "كسرة الطاجين وزيت الزيتون",
    fEn: "Tajine bread and olive oil",
  },
  {
    t: "وادي مزاب بعمارته الملوّنة المتدرجة على التل، من أجمل نماذج المدن الصحراوية.",
    tEn: "The M'Zab valley, with colourful houses climbing the hill, one of the finest desert cities.",
    s: "الخريف والشتاء",
    sEn: "Autumn and winter",
    f: "الطاجين المزابي",
    fEn: "Mozabite tajine",
  },
  {
    t: "بوابة الصحراء وواحات النخيل، وتشتهر بتمر دقلة نور.",
    tEn: "The gateway to the Sahara, with palm oases, famous for Deglet Nour dates.",
    s: "الخريف والشتاء",
    sEn: "Autumn and winter",
    f: "تمر دقلة نور",
    fEn: "Deglet Nour dates",
  },
  {
    t: "في قلب الهقار، حيث الجبال البركانية وشروق الشمس من قمة أسكرام.",
    tEn: "In the heart of the Hoggar, with volcanic mountains and sunrise from the Assekrem peak.",
    s: "الشتاء، من نوفمبر إلى فبراير",
    sEn: "Winter, November to February",
    f: "خبز التاقلة",
    fEn: "Taguella bread",
  },
  {
    t: "غابة من الصخور وآلاف الرسوم الصخرية التي ترجع إلى آلاف السنين. تراث عالمي.",
    tEn: "A forest of rock formations and thousands of rock paintings thousands of years old. A World Heritage site.",
    s: "الشتاء",
    sEn: "Winter",
    f: "شاي التوارق بثلاث كؤوس",
    fEn: "Tuareg tea in three glasses",
  },
];

function updateCount() {
  let n = 0;
  for (let i = 0; i < wilayas.length; i++) {
    if (wilayas[i].stamped) {
      n = n + 1;
    }
  }
  document.getElementById("count").textContent = n;
  document.getElementById("total").textContent = wilayas.length;
}

const filterButtons = document.querySelectorAll(".filter");
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    filter = this.dataset.type;
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    drawCards();
  });
}

function fillModal(i) {
  const w = wilayas[i];
  const d = details[i];
  const ar = lang === "ar";
  document.getElementById("m-title").textContent = ar ? w.n : w.nEn;
  document.getElementById("m-text").textContent = ar ? d.t : d.tEn;
  document.getElementById("l-season").textContent = ar
    ? "أفضل وقت للزيارة:"
    : "Best time to visit:";
  document.getElementById("m-season").textContent = ar ? d.s : d.sEn;
  document.getElementById("l-food").textContent = ar
    ? "ماذا تتذوق؟"
    : "What to taste:";
  document.getElementById("m-food").textContent = ar ? d.f : d.fEn;

  const stampButton = document.getElementById("m-stamp");
  if (w.stamped) {
    stampButton.textContent = ar ? "تم الختم" : "Stamped";
    stampButton.disabled = true;
  } else {
    stampButton.textContent = ar ? "اختم جوازي" : "Stamp my passport";
    stampButton.disabled = false;
  }
}

function closeModal() {
  modal.classList.remove("open");
  current = null;
}

grid.addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (card === null) {
    return;
  }
  current = Number(card.dataset.i);
  fillModal(current);
  modal.classList.add("open");
});

document.getElementById("m-stamp").addEventListener("click", function () {
  const i = current;
  wilayas[i].stamped = true;
  closeModal();
  drawCards();
  document.querySelector('.card[data-i="' + i + '"]').classList.add("drop");
});

document.getElementById("close").addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});
//  تغيير اللغة //
function setLanguage(newLang) {
  lang = newLang;
  document.documentElement.lang = lang;

  if (lang === "en") {
    document.body.classList.add("en");
  } else {
    document.body.classList.remove("en");
  }

  const items = document.querySelectorAll("[data-ar]");
  for (let i = 0; i < items.length; i++) {
    items[i].textContent = items[i].dataset[lang];
  }

  langButton.textContent = lang === "ar" ? "EN" : "عربي";
  updateModeButton();
  drawCards();
  if (current !== null) {
fillModal(current)
  }
}

langButton.addEventListener("click", function () {
  if (lang === "ar") {
    setLanguage("en");
  } else {
    setLanguage("ar");
  }
});

setLanguage("ar");
