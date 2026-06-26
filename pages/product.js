import { products } from "../data/products.js";

export default function Product() {

    const params = new URLSearchParams(location.hash.split("?")[1]);
    const id = parseInt(params.get("id"));

    const product = products.find(p => p.id === id);

    if (!product) {
        return `<h2>Product not found</h2>`;
    }

    return `
        <section class="product-detail">
            <img src="${product.image}" alt="${product.name}">

            <div>
                <h1>${product.name}</h1>
                <h2>₹${product.price}</h2>

                <p>
                    This is a high quality product designed for modern users.
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <a href="#/products">Back to Products</a>
            </div>
        </section>
    `;
}

/* reuse cart logic */
window.addToCart = function(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart!");
};