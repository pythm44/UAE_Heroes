// Data (يمكنك التعديل بحرية أو التحميل من ملف JSON خارجي لاحقاً)
const PEOPLE = [
  {
    id: 1,
    name: "الشيخ زايد بن سلطان آل نهيان",
    years: "1918 – 2004",
    role: "المؤسس والقائد",
    category: "القيادة",
    img: "zayed.jpg",
    impact: [
      "توحيد الإمارات عام 1971 ووضع أسس الدولة الحديثة",
      "رؤية تنموية شاملة في التعليم والصحة والبنية التحتية",
      "نهج التسامح وحماية البيئة"
    ],
    quote: "إنّ بناء الإنسان أهم من بناء المصانع."
  },
  {
    id: 2,
    name: "الشيخ راشد بن سعيد آل مكتوم",
    years: "1912 – 1990",
    role: "مهندس دبي الحديثة",
    category: "القيادة",
    img: "rashid.jpg",
    impact: [
      "تطوير ميناء راشد وجبل علي كأكبر موانئ المنطقة",
      "تخطيط حضري مبكر جعل دبي مركزاً تجارياً",
      "شراكة تأسيسية في قيام الاتحاد"
    ],
    quote: "التجارة بحرٌ لمن يجيد الإبحار."
  },
  {
    id: 3,
    name: "الشيخة فاطمة بنت مبارك",
    years: "",
    role: "أم الإمارات",
    category: "التعليم",
    img: "om.jpg",
    impact: [
      "تمكين المرأة وتعليم البنات وتحسين الصحة الأسرية",
      "إطلاق مبادرات إنسانية محلية ودولية",
      "دعم البحث العلمي والعمل التطوعي"
    ],
    quote: "التعليم حقّ وواجب لبناء وطن مزدهر."
  },
  {
    id: 4,
    name: "صقر غباش",
    years: "1948 – ",
    role: "قيادة برلمانية ومجتمعية",
    category: "القيادة",
    img: "saqr.webp",
    impact: [
      "تعزيز دور المجلس الوطني الاتحادي",
      "المساهمة في تحديث السياسات الاجتماعية",
      "تمثيل الإمارات دبلوماسياً في محافل متعددة"
    ],
    quote: "المشاركة المجتمعية ركيزة للتنمية."
  },
  {
    id: 5,
    name: "هزاع المنصوري",
    years: "1983 – ",
    role: "أول رائد فضاء إماراتي",
    category: "العلوم",
    img: "hazza.webp",
    impact: [
      "أول رحلة إماراتية إلى محطة الفضاء الدولية (2019)",
      "إلهام جيل جديد نحو STEM",
      "المساهمة في تجارب علمية بالتعاون الدولي"
    ],
    quote: "الفضاء يبدأ بحلم، ويكبر بالعلم."
  },
  {
    id: 6,
    name: "سلطان النيادي",
    years: "1981 – ",
    role: "أول رائد فضاء إماراتي يقوم بمهمة طويلة وخروج إلى الفضاء",
    category: "العلوم",
    img: "sultan.jpg",
    impact: [
      "مهمة طويلة على محطة الفضاء الدولية (2023)",
      "أول خروج إلى الفضاء لروّاد العرب",
      "تعزيز مكانة الإمارات في استكشاف الفضاء"
    ],
    quote: "كل خطوة في المدار تقرّبنا من مستقبل أعظم."
  },
  {
    id: 7,
    name: "مريم الحمادي",
    years: "",
    role: "قيادة ثقافية وبرامج أثر مجتمعي",
    category: "الثقافة",
    img: "mariam.png",
    impact: [
      "قيادة مبادرات للقراءة والنشر",
      "تمكين المؤسسات الثقافية",
      "المحافظة على الهوية والتراث"
    ],
    quote: "الثقافة جسرٌ بين الماضي والمستقبل."
  },
  {
    id: 8,
    name: "أحمد بن ماجد",
    years: "1421 – 1501",
    role: "الملاح العربي الشهير",
    category: "التراث",
    img: "ahmed.webp",
    impact: [
      "إسهامات في علم الملاحة والخرائط البحرية",
      "تأثير على طرق التجارة في الخليج والمحيط الهندي",
      "مرجع تاريخي في علوم البحر"
    ],
    quote: "البحر كتابٌ لمن يحسن قراءته."
  }
];

const CATEGORIES = ["الكل","القيادة","العلوم","الثقافة","التعليم","التراث"];

const $ = (sel) => document.querySelector(sel);

function renderTags(){
  const el = $("#hero-tags");
  el.innerHTML = CATEGORIES.filter(c=>c!=="الكل").map(c=>`<span class="tag">${c}</span>`).join("");
}

function applyFilters(){
  const q = $("#search").value.trim();
  const cat = $("#category").value;
  const sortKey = $("#sort").value;

  let list = PEOPLE.filter(p=>{
    const inCat = cat === "الكل" ? true : p.category === cat;
    const inQ = (p.name + p.role + p.impact.join(" ")).includes(q);
    return inCat && inQ;
  });

  if (sortKey === "الاسم") list.sort((a,b)=>a.name.localeCompare(b.name));
  if (sortKey === "التأثير") list.sort((a,b)=>b.impact.length - a.impact.length);

  $("#results-count").textContent = `نتائج: ${list.length} من ${PEOPLE.length}`;

  const cards = list.map(p=>`
    <article class="card" tabindex="0" aria-label="${p.name}">
      <img src="${p.img}" alt="${p.name}">
      <div class="body">
        <div class="meta">
          <span class="badge">${p.category}</span>
          <span>${p.years||""}</span>
        </div>
        <h3>${p.name}</h3>
        <p class="role">${p.role}</p>
        <ul>
          ${p.impact.map(i=>`<li>${i}</li>`).join("")}
        </ul>
        ${p.quote ? `<blockquote class="quote">${p.quote}</blockquote>` : ""}
      </div>
    </article>
  `).join("");

  $("#cards").innerHTML = cards;
}

/*function buildTimeline(){
  const items = PEOPLE.map(p=>{
    const m = (p.years||"").match(/\d{3,4}/);
    return {name:p.name, year: m ? parseInt(m[0]) : 1971, category:p.category};
  }).sort((a,b)=>a.year-b.year);

  $("#timeline").innerHTML = items.map(t=>`
    <div class="tl-item">
      <div class="tl-dot" aria-hidden="true"></div>
      <div class="tl-year">${t.year}</div>
      <div class="tl-name">${t.name}</div>
      <div class="tl-cat">${t.category}</div>
    </div>
  `).join("");
}
*/
function init(){
  renderTags();
  applyFilters();
  buildTimeline();
  $("#year").textContent = new Date().getFullYear();
  $("#search").addEventListener("input", applyFilters);
  $("#category").addEventListener("change", applyFilters);
  $("#sort").addEventListener("change", applyFilters);
}

document.addEventListener("DOMContentLoaded", init);
