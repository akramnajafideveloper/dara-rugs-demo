const products = [
  { id: 1, name: "قشقایی سه‌ترنج", kind: "قشقایی", size: "۲ × ۳ متر · دست‌باف", price: 48500000, label: "تک‌بافت", art: "assets/rug-photos/qashqai-medallion.jpg" },
  { id: 2, name: "قشقایی نقش‌روایت", kind: "قشقایی", size: "۱٫۶ × ۲٫۴ متر · دست‌باف", price: 36800000, label: "نقش خاص", art: "assets/rug-photos/qashqai-story.jpg" },
  { id: 3, name: "درخت زندگی", kind: "قشقایی", size: "۲ × ۲٫۸ متر · دست‌باف", price: 62300000, label: "انتخاب ویژه", art: "assets/rug-photos/qashqai-tree-of-life.jpg" },
  { id: 4, name: "ساروق لاکی", kind: "کلاسیک", size: "۱٫۵ × ۲٫۲ متر · دست‌باف", price: 31900000, label: "رنگ لاکی", art: "assets/rug-photos/sarough.jpg" },
  { id: 5, name: "مشهد ترنج‌دار", kind: "کلاسیک", size: "۱٫۷ × ۲٫۴ متر · دست‌باف", price: 39400000, label: "طرح اصیل", art: "assets/rug-photos/mashhad.jpg" },
  { id: 6, name: "سیرجان سه‌ترنج", kind: "کلاسیک", size: "۲ × ۳ متر · دست‌باف", price: 43800000, label: "بافت استادکار", art: "assets/rug-photos/sirjan-medallion.jpg" },
  { id: 7, name: "قشقایی سرمه‌ای", kind: "قالیچه", size: "۱٫۴ × ۲ متر · دست‌باف", price: 26800000, label: "رنگ عمیق", art: "assets/rug-photos/qashqai-navy.jpg" },
  { id: 8, name: "قالیچه‌ی هندسی", kind: "قالیچه", size: "۱٫۲ × ۱٫۸ متر · دست‌باف", price: 21500000, label: "قشقایی", art: "assets/rug-photos/qashqai-geometric.jpg" }
];
let cart = [];
let currentFilter = "همه";
let searchQuery = "";
let toastTimer;
const productGrid = document.getElementById("productsGrid");
const bagCount = document.getElementById("bagCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerScrim = document.getElementById("drawerScrim");
const toast = document.getElementById("toast");
const formatPrice = n => new Intl.NumberFormat("fa-IR").format(n) + " تومان";

function renderProducts() {
  const visible = products.filter(product => {
    const matchesFilter = currentFilter === "همه" || product.kind === currentFilter;
    const term = searchQuery.trim().toLocaleLowerCase("fa");
    const matchesSearch = !term || (product.name + " " + product.kind + " " + product.size).toLocaleLowerCase("fa").includes(term);
    return matchesFilter && matchesSearch;
  });
  if (!visible.length) {
    productGrid.innerHTML = '<div class="no-results">چیزی با این مشخصات پیدا نکردیم؛ یک جست‌وجوی دیگر امتحان کن.</div>';
    return;
  }
  productGrid.innerHTML = visible.map(product =>
    '<article class="product-card">' +
      '<div class="product-visual">' +
        '<img src="' + product.art + '" alt="قالی دست‌باف ' + product.name + '" loading="lazy">' +
        '<span class="product-label">' + product.label + '</span>' +
        '<button class="favorite-button" aria-label="افزودن ' + product.name + ' به علاقه‌مندی‌ها" data-favorite="' + product.id + '">♡</button>' +
        '<button class="product-quick-add" data-add="' + product.id + '">افزودن به سبد <span>＋</span></button>' +
      '</div>' +
      '<div class="product-meta"><div><h3>' + product.name + '</h3><p>' + product.size + '</p></div><span class="product-price">' + formatPrice(product.price) + '</span></div>' +
    '</article>'
  ).join("");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function openCart() {
  cartDrawer.classList.add("open");
  drawerScrim.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  drawerScrim.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (!document.getElementById("checkoutModal").classList.contains("open")) document.body.classList.remove("locked");
}
function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.quantity += 1;
  else cart.push({ ...products.find(product => product.id === id), quantity: 1 });
  renderCart();
  showToast("به سبد خرید اضافه شد");
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  bagCount.textContent = new Intl.NumberFormat("fa-IR").format(count);
  const empty = document.getElementById("cartEmpty");
  const summary = document.getElementById("cartSummary");
  const items = document.getElementById("cartItems");
  empty.style.display = count ? "none" : "flex";
  summary.classList.toggle("visible", count > 0);
  items.innerHTML = cart.map(item =>
    '<div class="cart-line">' +
      '<img src="' + item.art + '" alt="">' +
      '<div><h3>' + item.name + '</h3><p>' + item.size + '</p><strong>' + formatPrice(item.price) + (item.quantity > 1 ? ' · ' + new Intl.NumberFormat("fa-IR").format(item.quantity) + ' عدد' : '') + '</strong></div>' +
      '<button class="remove-item" data-remove="' + item.id + '" aria-label="حذف ' + item.name + '">×</button>' +
    '</div>'
  ).join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent = formatPrice(total);
  document.getElementById("checkoutOrder").innerHTML = '<span>جمع سفارش (' + new Intl.NumberFormat("fa-IR").format(count) + ' کالا)</span><b>' + formatPrice(total) + '</b>';
}
function openCheckout() {
  if (!cart.length) return;
  document.getElementById("checkoutModal").classList.add("open");
  document.getElementById("modalScrim").classList.add("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}
function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
  document.getElementById("modalScrim").classList.remove("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favorite = event.target.closest("[data-favorite]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (favorite) {
    favorite.classList.toggle("liked");
    favorite.textContent = favorite.classList.contains("liked") ? "♥" : "♡";
    showToast(favorite.classList.contains("liked") ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد");
  }
});
document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderProducts();
}));
document.querySelectorAll(".collection-card").forEach(card => card.addEventListener("click", () => {
  currentFilter = card.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === currentFilter));
  renderProducts();
}));
document.getElementById("bagOpen").addEventListener("click", openCart);
document.getElementById("bagClose").addEventListener("click", closeCart);
drawerScrim.addEventListener("click", closeCart);
document.getElementById("emptyShopLink").addEventListener("click", closeCart);
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter(item => item.id !== Number(button.dataset.remove));
  renderCart();
});
document.getElementById("checkoutOpen").addEventListener("click", openCheckout);
document.getElementById("modalClose").addEventListener("click", closeCheckout);
document.getElementById("modalScrim").addEventListener("click", closeCheckout);
document.getElementById("successClose").addEventListener("click", () => {
  closeCheckout();
  closeCart();
  cart = [];
  renderCart();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.hidden = true;
  document.getElementById("checkoutSuccess").hidden = false;
});
document.getElementById("searchToggle").addEventListener("click", () => {
  const panel = document.getElementById("searchPanel");
  const opening = !panel.classList.contains("open");
  panel.classList.toggle("open", opening);
  panel.setAttribute("aria-hidden", String(!opening));
  if (opening) document.getElementById("siteSearch").focus();
});
function runSearch() {
  searchQuery = document.getElementById("siteSearch").value;
  currentFilter = "همه";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "همه"));
  renderProducts();
  document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
  document.getElementById("searchPanel").classList.remove("open");
}
document.getElementById("searchSubmit").addEventListener("click", runSearch);
document.getElementById("siteSearch").addEventListener("keydown", event => { if (event.key === "Enter") runSearch(); });
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterResult").textContent = "چه خوب! ایمیلت در لیست نامه‌های دارا ثبت شد. (دموی نمایشی)";
  event.currentTarget.reset();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckout();
    document.getElementById("searchPanel").classList.remove("open");
  }
});
renderProducts();
renderCart();
