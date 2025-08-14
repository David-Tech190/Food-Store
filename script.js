const categories = [
    "All", // <-- Added "All" as the first option
    "Fruits", "Grains", "Beverages", "Vegetables", "Snacks", "Dairy",
    "Meat", "Seafood", "Spices", "Oils", "Tubers", "Legumes", "Nuts", "Eggs",
    "Sweets", "Sauces", "Condiments", "Bakery", "Frozen Foods", "Breakfast",
    "Pasta", "Canned Goods", "Juices", "Water", "Alcohol", "Soft Drinks", "Tea",
    "Coffee", "Herbs", "Baby Food", "Ready Meals", "Cereals", "Pet Food",
    "Health Foods", "Organic", "Gluten-Free", "Vegan", "Halal", "Kosher",
    "International", "Local"
];

const products = [
    { id: 1, name: "Apple", category: "Fruits", quantity: 15, expiry: "2025-12-20", price: 500 },
    { id: 2, name: "Rice (5kg)", category: "Grains", quantity: 10, expiry: "2026-01-10", price: 9500 },
    { id: 3, name: "Coca-Cola (50cl)", category: "Beverages", quantity: 25, expiry: "2026-02-15", price: 250 },
    { id: 4, name: "Carrot", category: "Vegetables", quantity: 20, expiry: "2025-10-12", price: 200 },
    { id: 5, name: "Chin Chin (Pack)", category: "Snacks", quantity: 18, expiry: "2025-09-09", price: 400 },
    { id: 6, name: "Milk (Peak, 400g)", category: "Dairy", quantity: 10, expiry: "2026-03-15", price: 2500 },
    { id: 7, name: "Chicken (1kg)", category: "Meat", quantity: 7, expiry: "2025-09-20", price: 3200 },
    { id: 8, name: "Catfish (1kg)", category: "Seafood", quantity: 8, expiry: "2025-11-14", price: 3300 },
    { id: 9, name: "Curry Powder (50g)", category: "Spices", quantity: 13, expiry: "2026-01-10", price: 300 },
    { id: 10, name: "Vegetable Oil (1L)", category: "Oils", quantity: 12, expiry: "2026-04-12", price: 1700 },
    { id: 11, name: "Yam (Tuber)", category: "Tubers", quantity: 11, expiry: "2025-09-20", price: 1800 },
    { id: 12, name: "Beans (2kg)", category: "Legumes", quantity: 14, expiry: "2026-02-25", price: 4000 },
    { id: 13, name: "Groundnut (500g)", category: "Nuts", quantity: 10, expiry: "2026-04-01", price: 1500 },
    { id: 14, name: "Egg (Crate)", category: "Eggs", quantity: 16, expiry: "2025-08-22", price: 3500 },
    { id: 15, name: "Chocolate Bar", category: "Sweets", quantity: 23, expiry: "2025-12-31", price: 400 },
    { id: 16, name: "Ketchup (320g)", category: "Sauces", quantity: 12, expiry: "2026-01-16", price: 850 },
    { id: 17, name: "Mayonnaise (250g)", category: "Condiments", quantity: 10, expiry: "2026-06-18", price: 900 },
    { id: 18, name: "Bread (Loaf)", category: "Bakery", quantity: 20, expiry: "2025-08-16", price: 1300 },
    { id: 19, name: "Frozen Chicken Wings (1kg)", category: "Frozen Foods", quantity: 8, expiry: "2026-01-10", price: 3500 },
    { id: 20, name: "Cornflakes (500g)", category: "Breakfast", quantity: 13, expiry: "2026-03-05", price: 2000 },
    { id: 21, name: "Spaghetti (500g)", category: "Pasta", quantity: 19, expiry: "2026-01-20", price: 1200 },
    { id: 22, name: "Baked Beans (Can)", category: "Canned Goods", quantity: 15, expiry: "2027-01-01", price: 900 },
    { id: 23, name: "Orange Juice (1L)", category: "Juices", quantity: 10, expiry: "2025-12-12", price: 1300 },
    { id: 24, name: "Sachet Water (Bag)", category: "Water", quantity: 22, expiry: "2025-08-15", price: 300 },
    { id: 25, name: "Star Lager Beer (60cl)", category: "Alcohol", quantity: 16, expiry: "2026-06-10", price: 700 },
    { id: 26, name: "Sprite (50cl)", category: "Soft Drinks", quantity: 12, expiry: "2026-05-20", price: 250 },
    { id: 27, name: "Lipton Tea (Pack)", category: "Tea", quantity: 10, expiry: "2026-01-01", price: 1700 },
    { id: 28, name: "Nescafe Coffee (50g)", category: "Coffee", quantity: 9, expiry: "2026-07-06", price: 1800 },
    { id: 29, name: "Thyme (20g)", category: "Herbs", quantity: 13, expiry: "2026-01-15", price: 250 },
    { id: 30, name: "Nestle Cerelac (1kg)", category: "Baby Food", quantity: 7, expiry: "2026-01-11", price: 7500 },
    { id: 31, name: "Frozen Pizza (Box)", category: "Ready Meals", quantity: 8, expiry: "2025-10-28", price: 2000 },
    { id: 32, name: "Golden Morn (450g)", category: "Cereals", quantity: 11, expiry: "2026-02-22", price: 1600 },
    { id: 33, name: "Dog Food (1kg)", category: "Pet Food", quantity: 6, expiry: "2026-03-17", price: 3500 },
    { id: 34, name: "Honey (250ml)", category: "Health Foods", quantity: 10, expiry: "2027-01-01", price: 2000 },
    { id: 35, name: "Organic Tomatoes (500g)", category: "Organic", quantity: 7, expiry: "2025-08-30", price: 1800 },
    { id: 36, name: "Gluten-Free Bread", category: "Gluten-Free", quantity: 6, expiry: "2025-08-18", price: 1500 },
    { id: 37, name: "Tofu (200g)", category: "Vegan", quantity: 9, expiry: "2025-09-15", price: 900 },
    { id: 38, name: "Halal Beef (1kg)", category: "Halal", quantity: 7, expiry: "2025-10-20", price: 3500 },
    { id: 39, name: "Kosher Chicken (1kg)", category: "Kosher", quantity: 6, expiry: "2025-09-10", price: 3800 },
    { id: 40, name: "Ofada Rice (2kg)", category: "Local", quantity: 8, expiry: "2026-02-24", price: 4200 }
];

let cart = {};

// Populate categories
const select = document.getElementById('categorySelect');
select.innerHTML = "";
categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat === "All" ? "All Products" : cat;
    select.appendChild(option);
});

// Default: show all products
let searchMode = false;
function renderProducts() {
    const table = document.getElementById('productTable');
    let items = [];
    if (!searchMode || select.value === "All") {
        items = products;
    } else {
        const search = document.getElementById('searchInput').value.toLowerCase();
        const cat = select.value;
        items = products.filter(p =>
            (cat === "All" || p.category === cat) &&
            (p.name.toLowerCase().includes(search))
        );
    }
    table.innerHTML = "";
    items.forEach(p => {
        table.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>₦${p.price.toLocaleString()}</td>
            <td>${p.quantity}</td>
            <td>${p.expiry}</td>
            <td><button ${p.quantity === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">Add</button></td>
        </tr>
        `;
    });
    updateTotals();
}

document.getElementById('searchInput').addEventListener('focus', function() {
    searchMode = true;
    renderProducts();
});
document.getElementById('searchInput').addEventListener('input', function() {
    searchMode = true;
    renderProducts();
});
select.addEventListener('change', function() {
    // If "All" is selected, exit search mode and show all products
    if (select.value === "All") {
        searchMode = false;
        document.getElementById('searchInput').value = "";
    } else {
        searchMode = true;
    }
    renderProducts();
});

function addToCart(id) {
    const p = products.find(p => p.id === id);
    if (p && p.quantity > 0) {
        p.quantity--;
        cart[id] = (cart[id] || 0) + 1;
        updateCartCount();
        renderProducts();
        renderCart();
    }
}
function removeFromCart(id) {
    if(cart[id]){
        const p = products.find(p => p.id === id);
        p.quantity++;
        cart[id]--;
        if(cart[id] === 0) delete cart[id];
        updateCartCount();
        renderProducts();
        renderCart();
    }
}
function updateCartCount() {
    document.getElementById('cartCount').textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function renderCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    let cartIsEmpty = Object.keys(cart).length === 0;
    cartItemsDiv.innerHTML = cartIsEmpty ? "<div>Cart is empty</div>" : "";
    let total = 0;
    for(let id in cart){
        const prod = products.find(p => p.id == id);
        const qty = cart[id];
        total += prod.price * qty;
        cartItemsDiv.innerHTML += `
            <div>
                ${prod.name} (${qty} x ₦${prod.price.toLocaleString()}) 
                <button style="margin-left:10px" onclick="removeFromCart(${prod.id})">-</button>
            </div>
        `;
    }
    document.getElementById('cartTotal').textContent = "Total: ₦" + total.toLocaleString();
}
function toggleCart() {
    const cartDropdown = document.getElementById('cartDropdown');
    cartDropdown.classList.toggle('active');
    renderCart();
}
function updateTotals() {
    const foodCategories = [
        "Fruits", "Grains", "Vegetables", "Snacks", "Dairy", "Meat", "Seafood", "Tubers", "Legumes", "Nuts", "Eggs", "Sweets", "Bakery", "Frozen Foods", "Breakfast", "Pasta", "Canned Goods", "Juices", "Water", "Alcohol", "Soft Drinks", "Tea", "Coffee", "Herbs", "Baby Food", "Ready Meals", "Cereals", "Health Foods", "Organic", "Gluten-Free", "Vegan", "Halal", "Kosher", "International", "Local"
    ];
    const totalFood = products
        .filter(p => foodCategories.includes(p.category))
        .reduce((sum, p) => sum + p.quantity, 0);
    document.getElementById('totalFood').textContent = totalFood;
    const grandTotal = products
        .reduce((sum, p) => sum + (p.quantity * p.price), 0);
    document.getElementById('grandTotal').textContent = "₦" + grandTotal.toLocaleString();
}
document.addEventListener('click', function(e) {
    const cartIcon = document.getElementById('cartIcon');
    const cartDropdown = document.getElementById('cartDropdown');
    if (!cartIcon.contains(e.target)) {
        cartDropdown.classList.remove('active');
    }
});
renderProducts();