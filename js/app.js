import ProductModel from "./models/ProductModel.js";
import CartModel from "./models/CartModel.js";
import AuthModel from "./models/AuthModel.js";
import HomeView from "./views/HomeView.js";
import CartView from "./views/CartView.js";
import LoginView from "./views/LoginView.js";
import RegisterView from "./views/RegisterView.js";
import HomeController from "./controllers/HomeController.js";
import CartController from "./controllers/CartController.js";
import AuthController from "./controllers/AuthController.js";

const appRoot = document.querySelector("#app");
const productModel = new ProductModel();
const cartModel = new CartModel();
const authModel = new AuthModel();

const homeController = new HomeController(productModel, new HomeView(), cartModel);
const cartController = new CartController(cartModel, new CartView());
const authController = new AuthController(authModel, new LoginView(), new RegisterView());

let currentUser = null;

function routeName() {
  const route = window.location.hash.replace(/^#\/?/, "").split("#")[0].split("?")[0];
  return ["cart", "login", "register"].includes(route) ? route : "home";
}

function updateHeader() {
  document.querySelector("#cart-count").textContent = cartModel.getCount();
  const accountLabel = document.querySelector("#account-label");
  const accountLink = document.querySelector("[data-auth-link]");
  if (currentUser) {
    accountLabel.textContent = currentUser.displayName?.split(" ")[0] || "Account";
    accountLink.href = "#home";
    accountLink.setAttribute("aria-label", "Account and sign out");
  } else {
    accountLabel.textContent = "Sign In";
    accountLink.href = "#login";
    accountLink.setAttribute("aria-label", "Sign in or create account");
  }
}

async function renderRoute() {
  const route = routeName();
  appRoot.innerHTML = '<div class="loading-state">Loading…</div>';
  try {
    if (route === "home") {
      appRoot.innerHTML = await homeController.render();
      homeController.bindEvents(appRoot, updateHeader);
    } else if (route === "cart") {
      appRoot.innerHTML = cartController.render();
      cartController.bindEvents(appRoot, updateHeader);
    } else {
      appRoot.innerHTML = authController.render(route);
      authController.bindEvents(appRoot, updateHeader);
    }
    updateHeader();
    closeMobileNav();
    scrollToAnchor();
  } catch (error) {
    appRoot.innerHTML = `<section class="simple-page"><h1>Something went wrong.</h1><p>${error.message}</p></section>`;
  }
}

function scrollToAnchor() {
  const parts = window.location.hash.split("#").filter(Boolean);
  if (parts.length > 1) {
    requestAnimationFrame(() => document.getElementById(parts[1])?.scrollIntoView({ behavior: "smooth" }));
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function closeMobileNav() {
  document.querySelector("#main-nav").classList.remove("nav-open");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}

document.querySelector("#header-cart").addEventListener("click", () => { window.location.hash = "#cart"; });
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector("#main-nav");
  const open = nav.classList.toggle("nav-open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.dataset.scroll) {
      event.preventDefault();
      window.location.hash = `#home#${link.dataset.scroll}`;
      if (routeName() === "home") scrollToAnchor();
    }
    closeMobileNav();
  });
});
document.querySelector("[data-auth-link]").addEventListener("click", async (event) => {
  if (currentUser) {
    event.preventDefault();
    const shouldLogout = window.confirm("Would you like to sign out?");
    if (shouldLogout) {
      try {
        await authModel.logout();
        currentUser = null;
        updateHeader();
        window.location.hash = "#home";
      } catch (error) {
        window.alert(error.message);
      }
    }
  }
});

window.addEventListener("hashchange", renderRoute);
authModel.observe((user) => {
  currentUser = user;
  updateHeader();
  if (routeName() === "login" || routeName() === "register") renderRoute();
});

if (!window.location.hash) window.location.hash = "#home";
else renderRoute();
