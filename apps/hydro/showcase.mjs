function renderProduct(h, product) {
  return h(
    "article",
    { class: "card", "data-name": product.searchName },
    h("div", { class: "pname" }, product.name),
    h("span", { class: "cat" }, product.category),
    h("div", { class: "price" }, "$", product.price),
  );
}

export function renderHeader(h) {
  return h(
    "header",
    null,
    h("span", { class: "name" }, "Hydro.js"),
    h(
      "button",
      { id: "theme-toggle", type: "button", "aria-label": "Toggle theme" },
      "Toggle theme",
    ),
  );
}

export function renderMain(h, products) {
  return h(
    "main",
    null,
    h(
      "section",
      { class: "hero" },
      h("h1", null, "Widget Showcase"),
      h("p", null, "A cross-framework benchmark page, rendered with Hydro.js."),
    ),
    h(
      "section",
      null,
      h("button", { id: "counter", type: "button" }, "Count: 0"),
    ),
    h(
      "section",
      { class: "controls" },
      h("input", {
        id: "search",
        type: "search",
        placeholder: "Filter products\u2026",
        autocomplete: "off",
      }),
    ),
    h(
      "section",
      { class: "grid", id: "grid" },
      ...products.map((product) => renderProduct(h, product)),
    ),
  );
}

export function renderFooter(h, renderedAt) {
  return h(
    "footer",
    null,
    "Built with Hydro.js",
    h("span", { "data-rendered-at": renderedAt, hidden: true }, renderedAt),
  );
}
