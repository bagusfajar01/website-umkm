"use strict";

const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

console.log("catalogStatus:", catalogStatus);
console.log("produkGrid:", produkGrid);
console.log("produkRingkasan:", produkRingkasan);
console.log("produkUnggulan:", produkUnggulan);
console.log("tombolFilter:", tombolFilter);

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";

  if (state) {
    catalogStatus.classList.add(state);
  }

  catalogStatus.textContent = message;
}

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function getStockStatus(stock) {
  if (stock <= 0) {
    return { label: "Habis", className: "warning" };
  }

  if (stock <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function createProductCard(product) {
  const column = document.createElement("article");
  column.classList.add("col-md-6", "col-lg-4");

  const card = document.createElement("div");
  card.classList.add("card", "product-card", "h-100", "shadow-sm");

  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body", "d-flex", "flex-column", "gap-2");

  const title = document.createElement("h3");
  title.classList.add("h5", "card-title");
  title.textContent = product.name;

  const category = document.createElement("span");
  category.classList.add("badge", "text-bg-secondary", "align-self-start");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.classList.add("card-text");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.classList.add("price", "mb-2");
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("span");
  const status = getStockStatus(product.stock);
  stock.classList.add("badge", "align-self-start");

  if (product.stock <= 0) {
    stock.classList.add("text-bg-danger");
  } else if (product.stock <= 5) {
    stock.classList.add("text-bg-warning");
  } else {
    stock.classList.add("text-bg-success");
  }

  stock.textContent = status.label;

  cardBody.append(title, category, description, price, stock);
  card.append(cardBody);
  column.append(card);

  return column;
}

function createEmptyState() {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = "Belum ada produk yang tersedia.";

  return empty;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

function applyFilter(category) {
  activeCategory = category;

  const filtered =
    category === "Semua"
      ? products
      : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

function renderFeaturedProduct(items) {
  if (!produkUnggulan) return;

  const featured = items.find((product) => product.featured);

  if (featured) {
    produkUnggulan.textContent = `Produk unggulan: ${featured.name} (${formatRupiah(featured.price)})`;
  } else {
    produkUnggulan.textContent = "Belum ada produk unggulan.";
  }
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();
    renderProducts(products);
    renderFeaturedProduct(products);
    setStatus("success", `${products.length} produk berhasil dimuat.`);
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

loadProducts();