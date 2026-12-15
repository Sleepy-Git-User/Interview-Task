const PRODUCTS = [
  {
    id: "tote",
    name: "Canvas tote",
    description: "Heavy cotton with one outside pocket.",
    price: 32,
    swatch: "#d7c4a3",
    mark: "#6b4e32",
  },
  {
    id: "beanie",
    name: "Wool beanie",
    description: "Ribbed merino. One size.",
    price: 24,
    compareAt: 32,
    swatch: "#c5d0c0",
    mark: "#2f4a3c",
  },
  {
    id: "mug",
    name: "Stoneware mug",
    description: "Speckled glaze. Holds 300ml.",
    price: 18,
    swatch: "#e4d3c4",
    mark: "#7a4b38",
  },
  {
    id: "lantern",
    name: "Brass lantern",
    description: "Wind-shielded. Takes a tealight.",
    price: 64,
    compareAt: 78,
    swatch: "#ead7a8",
    mark: "#8a6232",
  },
  {
    id: "apron",
    name: "Linen apron",
    description: "Cross-back, with two deep pockets.",
    price: 48,
    swatch: "#d9cfc3",
    mark: "#4d463f",
  },
  {
    id: "notebook",
    name: "Field notebook",
    description: "Plain paper and a lay-flat binding.",
    price: 14,
    swatch: "#e7e2d6",
    mark: "#3d4a5c",
  },
];

function formatMoney(amount) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}

function productArt(product) {
  const art = document.createElement("div");
  art.className = "card-art";
  art.style.background = product.swatch;
  art.innerHTML = `
    <svg viewBox="0 0 72 72" aria-hidden="true">
      <rect x="16" y="20" width="40" height="34" rx="6" fill="${product.mark}" />
      <circle cx="36" cy="16" r="6" fill="${product.mark}" />
    </svg>
  `;
  return art;
}

function renderProducts() {
  const grid = document.querySelector("#product-grid");

  PRODUCTS.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.productId = product.id;

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h2");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatMoney(product.price);

    body.append(title, description, price);
    card.append(productArt(product), body);
    grid.append(card);
  });
}

renderProducts();
