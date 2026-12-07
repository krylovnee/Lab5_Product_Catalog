const formatPrice = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
});

export function renderCategories(select, categories) {
  for (const category of categories) {
    select.add(new Option(category, category));
  }
}

function createProductCard(product) {
  const card = document.createElement("li");
  card.className = "product-card";

  const name = document.createElement("h2");
  name.textContent = product.name;

  const category = document.createElement("p");
  category.className = "product-card__category";
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "product-card__price";
  price.textContent = formatPrice.format(product.price);

  card.append(name, category, price);
  return card;
}

export function renderProducts(list, status, products) {
  list.replaceChildren(...products.map(createProductCard));
  status.textContent = products.length
    ? `Найдено товаров: ${products.length}`
    : "Товары не найдены";
}
