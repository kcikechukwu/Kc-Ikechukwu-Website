import { Home, setupHome } from "./pages/Home/Home.js";

const app = document.querySelector("#app");

function showPage() {
  app.innerHTML = Home();
  setupHome();
}

export function router() {
  showPage();
}
