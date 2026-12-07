import { products } from "./data.js";
import { renderCategories, renderProducts } from "./ui.js";

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const productList = document.querySelector("#products");
const catalogStatus = document.querySelector("#catalog-status");

const categories = [...new Set(products.map((product) => product.category))];
renderCategories(categorySelect, categories);

function updateCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const direction = sortSelect.value === "desc" ? -1 : 1;

  const visibleProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(query) &&
      (!category || product.category === category)
    )
    .sort((first, second) => direction * (first.price - second.price));

  renderProducts(productList, catalogStatus, visibleProducts);
}

searchInput.addEventListener("input", updateCatalog);
categorySelect.addEventListener("change", updateCatalog);
sortSelect.addEventListener("change", updateCatalog);

updateCatalog();
