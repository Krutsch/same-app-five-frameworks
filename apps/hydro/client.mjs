import { observe, reactive } from "hydro-js";

const counter = document.querySelector("#counter");
const count = reactive(0);
observe(count, (value) => {
  counter.textContent = `Count: ${value}`;
});
counter.addEventListener("click", () => count((value) => value + 1));

const root = document.documentElement;
const initiallyDark = localStorage.getItem("theme") === "dark";
const dark = reactive(initiallyDark);
root.classList.toggle("dark", initiallyDark);
observe(dark, (value) => {
  root.classList.toggle("dark", value);
  localStorage.setItem("theme", value ? "dark" : "light");
});
document
  .querySelector("#theme-toggle")
  .addEventListener("click", () => dark((value) => !value));

const search = document.querySelector("#search");
const cards = Array.from(document.querySelectorAll("#grid .card"));
const query = reactive("");
observe(query, (value) => {
  for (const card of cards) card.hidden = !card.dataset.name.includes(value);
});
function updateSearch() {
  query(search.value.toLowerCase());
}
search.addEventListener("input", updateSearch);
updateSearch();
