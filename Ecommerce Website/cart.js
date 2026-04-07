/* --- Cart Page Logic --- */

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items-list');
    const subtotalEl = document.getElementById('subtotal-price');
    const totalEl = document.getElementById('total-price');
    
    // Get the latest data
    let currentCart = JSON.parse(localStorage.getItem('trendCart')) || [];
    
    if (!cartItemsContainer) return;

    // Clear the container first
    cartItemsContainer.innerHTML = "";

    if (currentCart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align:center; padding: 50px 0;">
                <p>Your cart is feeling a bit light.</p>
                <a href="products.html" style="color: var(--accent-red); font-weight: 600;">Go find something?</a>
            </div>
        `;
        subtotalEl.innerText = "0";
        totalEl.innerText = "0";
        return;
    }

    let totalPrice = 0;

    currentCart.forEach((item, index) => {
        totalPrice += item.price;

        const itemHTML = `
            <div class="cart-item">
                <div>
                    <h4 style="font-weight: 600;">${item.name}</h4>
                    <p style="font-size: 0.85rem; color: #666;">Premium Quality</p>
                </div>
                <div style="display: flex; align-items: center; gap: 20px;">
                    <span style="font-weight: 600;">$${item.price}</span>
                    <button onclick="removeProduct(${index})" style="background: none; border: none; color: #ff4757; cursor: pointer; font-size: 0.8rem; font-weight: 600;">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.innerHTML += itemHTML;
    });

    // Update the Summary Sidebar
    subtotalEl.innerText = totalPrice.toLocaleString();
    totalEl.innerText = totalPrice.toLocaleString();
}

// Function to remove a specific item
function removeProduct(index) {
    let currentCart = JSON.parse(localStorage.getItem('trendCart')) || [];
    
    // Remove the item at that specific position
    currentCart.splice(index, 1);
    
    // Save back to storage
    localStorage.setItem('trendCart', JSON.stringify(currentCart));
    
    // Re-render everything
    renderCartItems();
    
    // Update the navbar count (function from main.js)
    if (typeof updateNavCartCount === "function") {
        updateNavCartCount();
    }
}

// Run when the cart page opens
document.addEventListener('DOMContentLoaded', renderCartItems);