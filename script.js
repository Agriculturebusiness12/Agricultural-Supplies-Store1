/* ================================
   فتح و غلق القائمة الجانبية
================================ */
const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeMenu = document.getElementById("close-menu");

menuBtn.onclick = () => (sideMenu.style.right = "0");
closeMenu.onclick = () => (sideMenu.style.right = "-300px");


/* ================================
   بيانات المنتجات
================================ */
const products = [
  {id:1,name:'مبيد عضوي فائق الجودة',price:350,cat:'pesticides',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:2,name:'مبيد حشري مركز',price:420,cat:'pesticides',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:3,name:'كمبوست نباتي ممتاز (50 كجم)',price:400,cat:'pesticides',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:4,name:'تربة زراعية جاهزة ممتازة',price:150,cat:'compost',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:5,name:'بذور فلفل حار أحمر',price:35,cat:'seeds',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:6,name:'بذور خيار عالية الجودة',price:30,cat:'seeds',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:7,name:'شتلة زيتون عمر سنة',price:40,cat:'seeds',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:8,name:'شتلة نعناع',price:15,cat:'seedlings',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:9,name:'نجيلة رول طبيعية (المتر)',price:75,cat:'landscape',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:10,name:'أحجار ديكور للحدائق',price:120,cat:'landscape',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:11,name:'نعناع مجفف ممتاز (1 كجم)',price:90,cat:'herbs',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'},
  {id:12,name:'بابونج مجفف (1 كجم)',price:110,cat:'herbs',img:'https://images.pexels.com/photos/30437418/pexels-photo-30437418.jpeg'}
];

let currentProducts = [...products];
const grid = document.getElementById("productsGrid");


/* ================================
   عرض المنتجات
================================ */
function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "card product-card";
    div.dataset.category = p.cat;
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">${p.price} EGP</div>
      <a class="btn request-btn" target="_blank"
         href="https://wa.me/+201114814283?text=${encodeURIComponent(
           "أرغب في شراء: " + p.name + " - " + p.price + " EGP"
         )}">
         اطلبه الآن
      </a>
    `;
    grid.appendChild(div);
  });
}

renderProducts(currentProducts);


/* ================================
   فلترة القائمة الجانبية + الأقسام السفلية
================================ */
function applySideFilter(cat) {
  currentProducts =
    cat === "all" ? [...products] : products.filter((p) => p.cat === cat);
  renderProducts(currentProducts);
  sideMenu.style.right = "-300px";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".side-filter li, .side-filter2 li").forEach((li) => {
  li.onclick = () => applySideFilter(li.getAttribute("data-filter"));
});

document.querySelectorAll("#bottomCategories li").forEach((li) => {
  li.onclick = () => applySideFilter(li.getAttribute("data-filter"));
});


/* ================================
   الفلترة من القائمة اليسارية الرئيسية
================================ */
document.querySelectorAll("#categoryList a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const filter = link.getAttribute("data-filter");
    applySideFilter(filter);
  });
});


/* ================================
   البحث
================================ */
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  currentProducts = products.filter((p) =>
    p.name.toLowerCase().includes(q)
  );
  renderProducts(currentProducts);
});


/* ================================
   فلترة القائمة المنسدلة
================================ */
const filterSelect = document.getElementById("filterSelect");

filterSelect.onchange = () => {
  const cat = filterSelect.value;
  applySideFilter(cat);
};


/* ================================
   الترتيب بالسعر
================================ */
const sortSelect = document.getElementById("sortSelect");

sortSelect.onchange = () => {
  let sorted = [...currentProducts];

  if (sortSelect.value === "price-asc")
    sorted.sort((a, b) => a.price - b.price);
  else if (sortSelect.value === "price-desc")
    sorted.sort((a, b) => b.price - a.price);

  renderProducts(sorted);
};


/* ================================
   المقالات
================================ */
const articlesSection = document.querySelector(".articles h3");
const articlesList = document.getElementById("articlesList");

articlesSection.onclick = () => {
  articlesList.style.display =
    articlesList.style.display === "none" ? "block" : "none";
};

/* محتوى كل مقال */
const articleTexts = {
  "أفضل المبيدات والأسمدة الزراعية في السوق المصري":
    "هذا المقال يشرح أهم أنواع المبيدات والأسمدة المستخدمة في مصر وكيفية اختيار الأفضل لمحصولك.",
  "الكمبوست السائل وفوائده في الزراعة الحديثة":
    "الكمبوست السائل يحتوي على عناصر غذائية مهمة تُساهم في تعزيز نمو النباتات.",
  "معلومات عن شتلة الستيفيا":
    "شتلة الستيفيا تُستخدم لإنتاج محلي طبيعي صحي وتحتاج إلى رعاية خاصة.",
  "أجود طرق طرد الطيور بالمزارع":
    "هناك عدة طرق فعالة لطرد الطيور دون الإضرار بها...",
  "الزراعة العضوية":
    "الزراعة العضوية تعتمد على أساليب طبيعية تمامًا للحفاظ على صحة التربة."
};

/* البوب أب */
const popup = document.getElementById("articlePopup");
const popupTitle = document.getElementById("popupTitle");
const popupContent = document.getElementById("popupContent");
const closePopup = document.getElementById("closePopup");

document.querySelectorAll("#articlesList li").forEach((item) => {
  item.onclick = () => {
    const title = item.dataset.article;
    popupTitle.textContent = title;
    popupContent.textContent = articleTexts[title];
    popup.style.display = "flex";
  };
});

closePopup.onclick = () => (popup.style.display = "none");
popup.onclick = (e) => {
  if (e.target === popup) popup.style.display = "none";
};


/* ================================
   نظام تعدد اللغات
================================ */
const translations = {
  en: {
    topbar: "Shipping starts from Saturday — Delivery available nationwide",
    title: "Best Licensed Pesticides, Fertilizers, Seedlings & Seeds",
    search: "Search...",
    banner: "Welcome to our store — Choose a product and order via WhatsApp",
    footer: "All Rights Reserved © 2025 MATO GROUP",
    articles_title: "Latest Articles",
    map_title: "Our Location on Map",
    sections_title: "Product Sections"
  },

  ar: {
    topbar: "الشحن يبدأ من يوم السبت بالجيرة والقاهرة...",
    title: "أفضل مبيدات وأسمدة وشتلات...",
    search: "اكتب المراد البحث عنه...",
    banner: "مرحبًا بك في متجرنا — اختر المنتج واطلبه عبر واتساب",
    footer: "جميع الحقوق محفوظة © 2025 MATO GROUP",
    articles_title: "آخر المقالات",
    map_title: "موقعنا على الخريطة",
    sections_title: "أقسام المنتجات"
  }
};

function applyLanguage(lang) {
  const t = translations[lang];

  document.querySelector(".topbar").textContent = t.topbar;
  document.querySelector(".title").textContent = t.title;
  document.querySelector(".banner p").textContent = t.banner;
  document.querySelector(".footer .container").textContent = t.footer;
  document.querySelector(".articles h3").textContent = t.articles_title;
  document.querySelector(".map h3").textContent = t.map_title;
  document.querySelector(".sidebar h4").textContent = t.sections_title;
  document.getElementById("searchInput").placeholder = t.search;

  document.documentElement.lang = lang;
  document.body.style.direction = lang === "en" ? "ltr" : "rtl";
}

document.getElementById("lang-en").onclick = () => applyLanguage("en");
document.getElementById("lang-ar").onclick = () => applyLanguage("ar");