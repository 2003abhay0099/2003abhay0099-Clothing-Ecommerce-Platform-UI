/* --- Global Cart State --- */
// This pulls the cart from the browser's memory or creates an empty one
let cart = JSON.parse(localStorage.getItem('trendCart')) || [];

// Function to update the number shown in the navbar
function updateNavCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.innerText = cart.length;
    }
}

// Function to add a product (called by the buttons in products.html)
function addToCart(name, price) {
    const product = { name, price };
    cart.push(product);
    
    // Save the updated cart back to localStorage
    localStorage.setItem('trendCart', JSON.stringify(cart));
    
    // Update the UI
    updateNavCartCount();
    
    // Optional: A nicer alert or notification
    console.log(`${name} added to cart!`);
}

/* --- Mobile Hamburger Logic --- */
const hamburger = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        // This toggles the 'active' class we wrote in style.css
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Run this immediately when the page loads
updateNavCartCount();