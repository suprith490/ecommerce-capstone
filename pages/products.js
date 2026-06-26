import { products } from "../data/products.js";

export default function Products() {
    return `
        <section>
            <h2>Products</h2>

            <div class="grid">
                ${products.map(p => `
                    <div class="card">
                        <img src="${p.image}" alt="${p.name}">
                        <h3>${p.name}</h3>
                        <p>₹${p.price}</p>

                        <button onclick="addToCart(${p.id})">
                            Add to Cart
                        </button>

                        <a href="#/product?id=${p.id}">
                            View Details
                        </a>
                    </div>
                `).join("")}
            </div>
        </section>
    `;
}

/* Global cart function */
window.addToCart = function(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
};