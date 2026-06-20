// Sample product data
const products = [
    {
        id: 1,
        name: "TCCA 90% Chlorine",
        category: "Swimming Pool",
        price: 19000.00,
        image: "https://5.imimg.com/data5/SELLER/Default/2026/1/572931456/VP/MZ/AX/117139811/tcca-90-chlorine-500x500.jpeg",
        description: "90% TCCA Chlorine (Trichloroisocyanuric Acid) is a highly concentrated, slow-dissolving compound widely used as an efficient disinfectant and algaecide in swimming pools and water treatment due to its high active chlorine content.",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Powder Detergent",
        category: "Laundry",
        price: 2000.00,
        image: "https://tse3.mm.bing.net/th/id/OIP.k2bNoAM30FZGHMXNInTiDAHaHa?pid=Api&P=0&h=180",
        description: "A granulated laundry cleaning agent that is highly effective at lifting mud, clay, and ground-in dirt, making it a cost-effective choice for heavy-duty stains and hard-water washing.",
        badge: "New"
    },
    {
        id: 3,
        name: "Air Freshner",
        category: "Home and Kitchen",
        price: 750.00,
        image: "https://merckhtrade.com/wp-content/uploads/2017/11/air-freshener-595x740.png",
        description: "A consumer product designed to mask or eliminate unpleasant odors while emitting a pleasant fragrance to improve the scent of indoor spaces.",
        badge: "Eco"
    },
    {
        id: 4,
        name: "Dicalite",
        category: "Swimming Pool",
        price: 4300.00,
        image: "https://tse4.mm.bing.net/th/id/OIP.Kl7giqdXNzBfdQUyDghSEwHaHP?pid=Api&P=0&h=180",
        description: "A commercial brand of high-quality diatomaceous earth and perlite mineral products widely used as efficient filtration aids, functional fillers, and soil conditioners across various industries.",
        badge: "Popular"
    },
    {
        id: 5,
        name: "Blue Flame Gel",
        category: "Home and Kitchen",
        price: 400.00,
        image: "https://cdn.shopify.com/s/files/1/0102/4419/4404/products/singlecan6x8_900x.jpg?v=1676333855",
        description: "An alcohol-based, clean-burning fuel gel primarily used in the catering and hospitality industry to safely heat chafing dishes and food warmers without producing smoke, soot, or odors.",
        badge: "Bestseller"
    },
    {
        id: 6,
        name: "Algaecide",
        category: "Swimming Pool",
        price: 500.00,
        image: "https://m.media-amazon.com/images/I/71g08RL3TDL.jpg",
        description: "A specialized chemical treatment formulated to kill existing algae growth and prevent future blooms in swimming pools, ponds, and water management systems.",
        badge: null
    },
  
];

// Cart state
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const clearCartBtn = document.getElementById('clearCart');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize the app
function init() {
    renderProducts(products);
    setupEventListeners();
    updateCart();
}

// Render products to the grid
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--gray);">No products found matching your criteria.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="view-details" data-id="${product.id}">Details</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Category filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        });
    });

    // Search functionality
    searchBtn.addEventListener('click', filterProducts);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterProducts();
    });

    // Add to cart buttons (delegated)
    productsGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        } else if (e.target.classList.contains('view-details')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            showProductDetails(productId);
        }
    });

    // Cart management
    clearCartBtn.addEventListener('click', clearCart);
    
    // Modal
    closeModal.addEventListener('click', () => {
        productModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
}

// Filter products based on category and search
function filterProducts() {
    const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
    const searchTerm = searchInput.value.toLowerCase();
    
    let filteredProducts = products;
    
    // Filter by category
    if (activeCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === activeCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) || 
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts(filteredProducts);
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
    showToast(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update item quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Clear the entire cart
function clearCart() {
    cart = [];
    updateCart();
    showToast('Cart cleared!');
}

// Update cart UI
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        
        // Add event listeners for cart item controls
        cartItems.addEventListener('click', (e) => {
            if (e.target.classList.contains('decrease') || e.target.parentElement.classList.contains('decrease')) {
                const productId = parseInt(e.target.getAttribute('data-id') || e.target.parentElement.getAttribute('data-id'));
                updateQuantity(productId, -1);
            } else if (e.target.classList.contains('increase') || e.target.parentElement.classList.contains('increase')) {
                const productId = parseInt(e.target.getAttribute('data-id') || e.target.parentElement.getAttribute('data-id'));
                updateQuantity(productId, 1);
            } else if (e.target.classList.contains('remove-item') || e.target.parentElement.classList.contains('remove-item')) {
                const productId = parseInt(e.target.getAttribute('data-id') || e.target.parentElement.getAttribute('data-id'));
                removeFromCart(productId);
                showToast('Item removed from cart!');
            }
        });
    }
    
    // Update cart summary
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;
    
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
}

// Show product details in modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-details">
            <div class="product-category">${product.category}</div>
            <h2>${product.name}</h2>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <div class="modal-description">
                <p>${product.description}</p>
            </div>
            <div class="modal-actions">
                <button class="add-to-cart" data-id="${product.id}" style="flex: 1;">Add to Cart</button>
                <button class="view-details" style="background-color: var(--secondary);">Buy Now</button>
            </div>
        </div>
    `;
    
    // Add event listener for add to cart button in modal
    const addToCartBtn = modalBody.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => {
        addToCart(productId);
        productModal.style.display = 'none';
    });
    
    productModal.style.display = 'flex';
}

// Show toast notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);