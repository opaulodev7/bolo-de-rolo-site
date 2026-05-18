let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {

        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    updateCart();

    openCart();
}

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    updateCart();
}

function changeQuantity(id, action) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }

    saveCart();

    updateCart();
}

function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    if (!cartCount || !cartItems || !cartTotal) return;

    let totalItems = 0;

    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-info">

                    <h4>${item.name}</h4>

                    <p>R$ ${item.price}</p>

                    <div class="cart-quantity">

                        <button onclick="changeQuantity(${item.id}, 'decrease')">-</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 'increase')">+</button>

                    </div>

                </div>

                <button class="remove-btn"
                onclick="removeFromCart(${item.id})">
                    ✖
                </button>

            </div>

        `;
    });

    cartCount.innerText = totalItems;

    cartTotal.innerText = `R$ ${totalPrice.toFixed(2)}`;
}

function openCart() {

    document.getElementById("cart-sidebar").classList.add("active");

    document.getElementById("overlay").classList.add("active");
}

function closeCart() {

    document.getElementById("cart-sidebar").classList.remove("active");

    document.getElementById("overlay").classList.remove("active");
}

function sendOrderWhatsApp() {

    if (cart.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }

    let message = "Olá! Gostaria de fazer um pedido:%0A%0A";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `• ${item.name}%0A`;
        message += `Qtd: ${item.quantity}%0A`;
        message += `Subtotal: R$ ${subtotal.toFixed(2)}%0A%0A`;
    });

    message += `Total do Pedido: R$ ${total.toFixed(2)}`;

    window.open(`https://wa.me/5581993981009?text=${message}`);
}

document.addEventListener("DOMContentLoaded", updateCart);