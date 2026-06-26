import Home from "./pages/home.js";
import Products from "./pages/products.js";
import Product from "./pages/product.js";
import Cart from "./pages/cart.js";

const routes = {
    "/": Home,
    "/products": Products,
    "/product": Product,
    "/cart": Cart
};

export function router() {
    const hash = location.hash.slice(1) || "/";
    const path = hash.split("?")[0];

    const page = routes[path] || Home;

    document.getElementById("app").innerHTML = page();
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);