const products = [
  { id: 1, name: "Satin Evening Dress", category: "dresses", color: "Espresso", price: 5200, tag: "New", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85" },
  { id: 2, name: "Tailored Linen Set", category: "sets", color: "Natural", price: 6800, tag: "Bestseller", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85" },
  { id: 3, name: "Silk Relaxed Blouse", category: "tops", color: "Ivory", price: 3400, tag: "New", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85" },
  { id: 4, name: "Pleated Midi Dress", category: "dresses", color: "Terracotta", price: 4800, tag: "Limited", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85" },
  { id: 5, name: "Everyday Denim", category: "sets", color: "Mid blue", price: 3900, tag: "", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85" },
  { id: 6, name: "Structured Cotton Top", category: "tops", color: "Black", price: 2900, tag: "New", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=85" }
];

const bag = [];
const productGrid = document.querySelector("[data-product-grid]");
const bagCount = document.querySelector("[data-bag-count]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");

const formatPrice = (price) => `KES ${price.toLocaleString("en-KE")}`;

const renderProducts = (filter = "all") => {
  const visible = filter === "all" ? products : products.filter((product) => product.category === filter);
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-card-image">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <img src="${product.image}" alt="${product.name}">
        <button class="quick-add" type="button" data-add="${product.id}">Add to bag</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.color}</p></div>
        <strong>${formatPrice(product.price)}</strong>
      </div>
    </article>
  `).join("");
};

const renderCart = () => {
  bagCount.textContent = bag.length;
  cartTotal.textContent = formatPrice(bag.reduce((total, item) => total + item.price, 0));
  if (!bag.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your bag is currently empty.</p>';
    return;
  }
  cartItems.innerHTML = bag.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h3>${item.name}</h3><p>${formatPrice(item.price)}</p></div>
      <button type="button" data-remove="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
};

renderProducts();
renderCart();

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find((item) => item.id === Number(button.dataset.add));
  bag.push(product);
  renderCart();
  openCart();
});

const openCart = () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.querySelector(".drawer-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
};

const closeCart = () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.querySelector(".drawer-backdrop").classList.remove("open");
  document.body.style.overflow = "";
};

document.querySelector(".bag-button").addEventListener("click", openCart);
document.querySelectorAll("[data-cart-close]").forEach((button) => button.addEventListener("click", closeCart));

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  bag.splice(Number(button.dataset.remove), 1);
  renderCart();
});

document.querySelector("[data-whatsapp-order]").addEventListener("click", () => {
  if (!bag.length) {
    closeCart();
    return;
  }
  const items = bag.map((item) => `${item.name} — ${formatPrice(item.price)}`).join("\n");
  const total = formatPrice(bag.reduce((sum, item) => sum + item.price, 0));
  const message = `Hello Kelly's Boutique, I would like to order:\n\n${items}\n\nTotal: ${total}\n\nI understand that the booking and delivery fee must be paid before delivery.`;
  window.open(`https://wa.me/254759068878?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

mainNav.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});
