// Mock Data
const products = [
    { id: 1, name: "Wireless Headphones", price: 199, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 2, name: "Smart Watch", price: 299, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 3, name: "Cotton T-Shirt", price: 25, category: "Fashion", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
    { id: 4, name: "Coffee Maker", price: 89, category: "Home", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500" },
    { id: 5, name: "Leather Jacket", price: 450, category: "Fashion", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },
];

let cart = [];
let filteredProducts = [...products];

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button class="btn-add" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        filterData();
    });

    // Price Filter
    const priceRange = document.getElementById('priceRange');
    priceRange.addEventListener('input', (e) => {
        document.getElementById('priceValue').innerText = e.target.value;
        filterData();
    });

    // Sort
    document.getElementById('sortSelect').addEventListener('change', filterData);

    // Category Checkboxes
    document.querySelectorAll('.category-filter').forEach(cb => {
        cb.addEventListener('change', filterData);
    });
}

function filterData() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const maxPrice = document.getElementById('priceRange').value;
    const sortVal = document.getElementById('sortSelect').value;
    const selectedCats = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);

    let result = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm);
        const matchesPrice = p.price <= maxPrice;
        const matchesCat = selectedCats.length === 0 || selectedCats.includes(p.category);
        return matchesSearch && matchesPrice && matchesCat;
    });

    if (sortVal === 'low') result.sort((a, b) => a.price - b.price);
    if (sortVal === 'high') result.sort((a, b) => b.price - a.price);

    renderProducts(result);
}

// Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    // Simple feedback
    const btn = event.target;
    btn.innerText = "Added!";
    setTimeout(() => btn.innerText = "Add to Cart", 1000);
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cartItems');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    
    cartItems.innerHTML = cart.map(item => `
        <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
            <span>${item.name}</span>
            <span>$${item.price}</span>
        </div>
    `).join('');
    document.getElementById('totalAmount').innerText = total;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Streamlined Checkout Logic
function startCheckout() {
    toggleCart();
    document.getElementById('checkoutModal').style.display = 'block';
}

function nextStep(step) {
    const content = document.getElementById('stepContent');
    if (step === 2) {
        document.getElementById('s2').classList.add('active');
        content.innerHTML = `
            <input type="text" placeholder="Card Number">
            <div style="display:flex; gap:10px;">
                <input type="text" placeholder="MM/YY">
                <input type="text" placeholder="CVC">
            </div>
            <button onclick="nextStep(3)">Pay Now</button>
        `;
    } else if (step === 3) {
        document.getElementById('s3').classList.add('active');
        content.innerHTML = `
            <div style="text-align:center;">
                <i class="fas fa-check-circle" style="font-size:3rem; color:green;"></i>
                <h2>Order Successful!</h2>
                <p>Thank you for your purchase.</p>
                <button onclick="location.reload()">Back to Shopping</button>
            </div>
        `;
    }
}