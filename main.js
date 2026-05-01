// ======================
// SHOPPING CART MANAGEMENT
// ======================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId, productName, price, quantity = 1) {
    const existingProduct = cart.find(item => item.id === productId);
    
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${productName} added to cart!`);
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function updateCartQuantity(productId, newQuantity) {
    const product = cart.find(item => item.id === productId);
    if (product) {
        product.quantity = parseInt(newQuantity);
        if (product.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCart();
        }
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; padding: 40px;">Your cart is empty</p>';
        updateCartTotal();
        return;
    }

    let cartHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>৳ ${item.price}</span>
                <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity('${item.id}', this.value)">
                <span>৳ ${itemTotal}</span>
                <button onclick="removeFromCart('${item.id}')" style="background: #ff6b6b; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
            </div>
        `;
    });

    cartContainer.innerHTML = cartHTML;
    updateCartTotal();
}

function updateCartTotal() {
    const totalElement = document.getElementById('cart-total');
    if (!totalElement) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalElement.textContent = `Total: ৳ ${total.toFixed(2)}`;
}

// ======================
// FORM HANDLING
// ======================
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    // Store login info in localStorage (in real app, validate with backend)
    localStorage.setItem('currentUser', JSON.stringify({
        email: email,
        role: role
    }));

    // Redirect based on role
    if (role === 'customer') {
        window.location.href = 'customer/dashboard.html';
    } else if (role === 'florist') {
        window.location.href = 'florist/dashboard.html';
    } else if (role === 'admin') {
        window.location.href = 'admin/dashboard.html';
    }
}

function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // In real app, send to backend
    console.log({
        name: name,
        email: email,
        subject: subject,
        message: message
    });

    alert('Thank you for contacting us! We will get back to you soon.');
    event.target.reset();
}

// ======================
// PRODUCT FUNCTIONS
// ======================
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

function sortProducts(sortBy) {
    const grid = document.querySelector('.product-grid');
    const products = Array.from(document.querySelectorAll('.product-card'));

    products.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price) || 0;
        const priceB = parseFloat(b.dataset.price) || 0;

        if (sortBy === 'price-low') {
            return priceA - priceB;
        } else if (sortBy === 'price-high') {
            return priceB - priceA;
        } else if (sortBy === 'name') {
            return a.dataset.name.localeCompare(b.dataset.name);
        }
        return 0;
    });

    products.forEach(product => grid.appendChild(product));
}

// ======================
// CHECKOUT
// ======================
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('Please log in first!');
        window.location.href = 'login.html';
        return;
    }

    // Create order (in real app, send to backend)
    const order = {
        orderId: 'ORD-' + Date.now(),
        date: new Date().toLocaleDateString(),
        items: cart,
        total: total,
        customer: currentUser.email,
        status: 'Pending'
    };

    // Save to localStorage (in real app, save to database)
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));

    alert('Order placed successfully! Your Order ID: ' + order.orderId);
    window.location.href = 'orders.html';
}

// ======================
// UTILITY FUNCTIONS
// ======================
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
}

function checkLoginStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = '../login.html';
    }
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
