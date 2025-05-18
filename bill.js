window.onload = function () {
    const container = document.getElementById("cartSummary");
    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];

    container.innerHTML = '<h3>Products</h3>';

    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.qty * item.price;
        subtotal += itemTotal;

        const productDiv = document.createElement("div");
        productDiv.className = "summary-line";
        productDiv.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; width: 100%;">
                <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 6px;">
                <span>${item.name} (QTY: ${item.qty})</span>
                <span>$${itemTotal.toFixed(2)}</span>
                <button onclick="removeItem(${index})" style="margin-left: auto; color:#333; border:none; padding:5px 10px; border-radius:5px;">Remove</button>
            </div>
        `;
        container.appendChild(productDiv);
    });

    container.innerHTML += `
        <div class="summary-line"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-line total-line"><span>Total</span><span>$${subtotal.toFixed(2)}</span></div>
    `;
};

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cart));
    location.reload();
}