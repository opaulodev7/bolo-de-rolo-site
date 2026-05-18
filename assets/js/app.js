function renderProducts(containerId, filterType = "all") {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    let filteredProducts = products;

    if (filterType === "combos") {
        filteredProducts = products.filter(item => item.id >= 100);
    }

    if (filterType === "products") {
        filteredProducts = products.filter(item => item.id < 100);
    }

    filteredProducts.forEach(product => {

        container.innerHTML += `

            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="price">
                        R$ ${product.price}
                    </div>

                    <div class="product-buttons">

                        <button class="btn-primary"
                        onclick="addToCart(${product.id})">
                            Adicionar
                        </button>

                        <button class="btn-secondary"
                        onclick="openCart()">
                            Ver Carrinho
                        </button>

                    </div>

                </div>

            </div>

        `;
    });

}

document.addEventListener("DOMContentLoaded", () => {

    renderProducts("featured-products", "products");

    renderProducts("combo-products", "combos");
});