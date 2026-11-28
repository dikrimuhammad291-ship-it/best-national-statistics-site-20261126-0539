// Boot for NusaData: wire the search box, start the hash router.
import { render } from "./views.js";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("q");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  window.location.hash = "#/cari?q=" + encodeURIComponent(q);
});

window.addEventListener("hashchange", render);
render();
