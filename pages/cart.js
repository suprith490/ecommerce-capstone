import { products } from "../data/products.js";

export default function Cart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = cart.map(id =>
        products.find(p => p.id === id)
    ).filter(Boolean);

    let total = items.reduce((sum, item) => sum + item.price, 0);

    return `
        <section>
            <h2>Your Cart 🛒</h2>

            ${items.length === 0 ? `<p>Cart is empty</p>` : ""}

            <div class="grid">
                ${items.map(item => `
                    <div class="card">
                        <h3>${item.name}</h3>
                        <p>₹${item.price}</p>

                        <button onclick="removeFromCart(${item.id})">
                            Remove
                        </button>
                    </div>
                `).join("")}
            </div>

            <h3>Total: ₹${total}</h3>
        </section>
    `;
}

/* Remove from cart */
window.removeFromCart = function(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(item => item !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
};