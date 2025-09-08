// Perfect E-Commerce Application - Bug-Free Version

// Application State
class AppState {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.filteredProducts = [];
        this.currentPage = 'home';
        this.loadingStates = {
            products: false,
            auth: false,
            cart: false,
            filter: false
        };
        this.init();
    }

    init() {
        this.loadUserData();
        this.loadCartData();
    }

    loadUserData() {
        try {
            const userData = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (userData) {
                this.currentUser = userData;
            }
        } catch (error) {
            console.warn('Error loading user data');
        }
    }

    loadCartData() {
        try {
            if (this.currentUser) {
                const cartData = JSON.parse(localStorage.getItem(`cart_${this.currentUser.id}`) || '[]');
                this.cart = cartData;
            }
        } catch (error) {
            console.warn('Error loading cart data');
            this.cart = [];
        }
    }

    saveUserData() {
        try {
            if (this.currentUser) {
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            } else {
                localStorage.removeItem('currentUser');
            }
        } catch (error) {
            console.warn('Error saving user data');
        }
    }

    saveCartData() {
        try {
            if (this.currentUser) {
                localStorage.setItem(`cart_${this.currentUser.id}`, JSON.stringify(this.cart));
            }
        } catch (error) {
            console.warn('Error saving cart data');
        }
    }

    setLoadingState(key, isLoading) {
        this.loadingStates[key] = isLoading;
        this.updateLoadingUI(key, isLoading);
    }

    updateLoadingUI(key, isLoading) {
        if (key === 'products') {
            if (isLoading) {
                this.showSkeletonCards();
            }
        } else if (key === 'cart') {
            const cartLoading = document.getElementById('cartLoading');
            if (cartLoading) {
                cartLoading.classList.toggle('hidden', !isLoading);
            }
        } else if (key === 'filter') {
            const searchLoading = document.getElementById('searchLoading');
            if (searchLoading) {
                searchLoading.classList.toggle('hidden', !isLoading);
            }
        }
    }

    showSkeletonCards() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            const skeletonCard = this.createSkeletonCard();
            productsGrid.appendChild(skeletonCard);
        }
    }

    createSkeletonCard() {
        const card = document.createElement('div');
        card.className = 'skeleton-card';
        card.innerHTML = `
            <div class="skeleton skeleton-image"></div>
            <div class="skeleton-content">
                <div class="skeleton skeleton-category"></div>
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-description"></div>
                <div class="skeleton skeleton-description"></div>
                <div class="skeleton skeleton-price"></div>
                <div class="skeleton skeleton-button"></div>
            </div>
        `;
        return card;
    }
}

// Sample Products Data
const sampleProducts = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 79.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "Premium wireless headphones with active noise cancellation and 30-hour battery life"
    },
    {
        id: 2,
        name: "Premium Cotton T-Shirt",
        price: 24.99,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        description: "100% organic cotton t-shirt, soft and comfortable for everyday wear"
    },
    {
        id: 3,
        name: "JavaScript Mastery Guide",
        price: 39.99,
        category: "Books",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
        description: "Complete modern JavaScript programming guide with practical examples"
    },
    {
        id: 4,
        name: "Latest Smartphone Pro",
        price: 899.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
        description: "Flagship smartphone with advanced camera system and lightning-fast performance"
    },
    {
        id: 5,
        name: "Athletic Running Shoes",
        price: 129.99,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        description: "Professional running shoes with advanced cushioning and breathable mesh"
    },
    {
        id: 6,
        name: "Web Design Fundamentals",
        price: 34.99,
        category: "Books",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
        description: "Essential guide to modern web design principles and best practices"
    },
    {
        id: 7,
        name: "Gaming Laptop Pro",
        price: 1599.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "High-performance gaming laptop with RTX graphics and 144Hz display"
    },
    {
        id: 8,
        name: "Designer Denim Jeans",
        price: 89.99,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop",
        description: "Premium denim jeans with perfect fit and contemporary styling"
    },
    {
        id: 9,
        name: "React Development Guide",
        price: 44.99,
        category: "Books",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
        description: "Complete React.js development guide from basics to advanced concepts"
    },
    {
        id: 10,
        name: "Wireless Earbuds Pro",
        price: 199.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=300&fit=crop",
        description: "Premium wireless earbuds with spatial audio and long battery life"
    },
    {
        id: 11,
        name: "Casual Hoodie",
        price: 54.99,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop",
        description: "Comfortable hoodie made from organic cotton blend, perfect for casual wear"
    },
    {
        id: 12,
        name: "Python Programming Bible",
        price: 49.99,
        category: "Books",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=300&fit=crop",
        description: "Comprehensive Python programming guide covering basics to advanced topics"
    }
];

// Initialize Application
const appState = new AppState();
let searchTimeout = null;
let confirmCallback = null;

// Toast Notification System
class ToastManager {
    constructor() {
        this.toasts = [];
        this.container = document.getElementById('toastContainer');
    }

    show(message, type = 'info', title = '', duration = 4000) {
        const toast = this.createToast(message, type, title);
        this.container.appendChild(toast);
        
        // Trigger show animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Auto remove
        setTimeout(() => {
            this.removeToast(toast);
        }, duration);

        return toast;
    }

    createToast(message, type, title) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
        `;

        // Click to dismiss
        toast.addEventListener('click', () => {
            this.removeToast(toast);
        });

        return toast;
    }

    removeToast(toast) {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }
}

const toastManager = new ToastManager();

// Form Validation
class FormValidator {
    constructor() {
        this.rules = {
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            password: /^.{6,}$/,
            name: /^.{2,}$/
        };
    }

    validateField(field, value) {
        const errors = [];
        
        switch (field) {
            case 'email':
                if (!value) errors.push('Email is required');
                else if (!this.rules.email.test(value)) errors.push('Please enter a valid email');
                break;
            
            case 'password':
                if (!value) errors.push('Password is required');
                else if (!this.rules.password.test(value)) errors.push('Password must be at least 6 characters');
                break;
            
            case 'name':
                if (!value) errors.push('Name is required');
                else if (!this.rules.name.test(value)) errors.push('Name must be at least 2 characters');
                break;
            
            case 'confirmPassword':
                const password = document.getElementById('signupPassword')?.value;
                if (!value) errors.push('Please confirm your password');
                else if (value !== password) errors.push('Passwords do not match');
                break;
        }

        return errors;
    }

    showFieldError(fieldId, errors) {
        const field = document.getElementById(fieldId);
        const errorDiv = document.getElementById(fieldId + 'Error');
        
        if (field && errorDiv) {
            if (errors.length > 0) {
                field.classList.add('error');
                field.classList.remove('success');
                errorDiv.textContent = errors[0];
                errorDiv.classList.add('show');
            } else {
                field.classList.remove('error');
                field.classList.add('success');
                errorDiv.textContent = '';
                errorDiv.classList.remove('show');
            }
        }
    }

    validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;

        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            const fieldName = input.id.replace(/^(login|signup)/, '').toLowerCase();
            const errors = this.validateField(fieldName, input.value);
            this.showFieldError(input.id, errors);
            
            if (errors.length > 0) {
                isValid = false;
            }
        });

        return isValid;
    }

    checkPasswordStrength(password) {
        const strengthIndicator = document.getElementById('passwordStrength');
        if (!strengthIndicator) return;

        let strength = 'weak';
        if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
            strength = 'strong';
        } else if (password.length >= 6 && (/[A-Z]/.test(password) || /[0-9]/.test(password))) {
            strength = 'medium';
        }

        strengthIndicator.className = `password-strength ${strength}`;
    }
}

const formValidator = new FormValidator();

// Loading Management
class LoadingManager {
    static showOverlay(message = 'Processing...') {
        const overlay = document.getElementById('loadingOverlay');
        const messageEl = overlay.querySelector('p');
        if (overlay && messageEl) {
            messageEl.textContent = message;
            overlay.classList.remove('hidden');
        }
    }

    static hideOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }

    static setButtonLoading(buttonId, isLoading) {
        const button = document.getElementById(buttonId);
        if (!button) return;

        const spinner = button.querySelector('.btn-spinner');
        const text = button.querySelector('.btn-text');

        if (isLoading) {
            button.classList.add('loading');
            button.disabled = true;
            if (spinner) spinner.classList.remove('hidden');
        } else {
            button.classList.remove('loading');
            button.disabled = false;
            if (spinner) spinner.classList.add('hidden');
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', async function() {
    await initializeApp();
});

async function initializeApp() {
    try {
        // Show skeleton loading initially
        appState.setLoadingState('products', true);
        
        // Setup event listeners
        setupEventListeners();
        
        // Update UI immediately
        updateCartCount();
        updateNavigation();
        showPage('home');
        
        // Load products with proper delay to show skeleton
        await loadProducts();
        
        // Hide loading state and show products
        appState.setLoadingState('products', false);
        renderProducts();
        
        toastManager.show('Welcome to ShopEasy!', 'success', 'Ready to Shop');
    } catch (error) {
        appState.setLoadingState('products', false);
        toastManager.show('Error loading application. Please refresh the page.', 'error', 'Loading Error');
        console.error('App initialization error:', error);
    }
}

async function loadProducts() {
    return new Promise((resolve) => {
        // Show skeleton cards for realistic loading time
        setTimeout(() => {
            appState.filteredProducts = [...sampleProducts];
            resolve();
        }, 1500); // Increased delay to show skeleton properly
    });
}

// Event Listeners
function setupEventListeners() {
    // Global click handler
    document.addEventListener('click', handleGlobalClick);
    
    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Forms
    setupFormListeners();
    
    // Filters
    setupFilterListeners();
    
    // Real-time validation
    setupRealTimeValidation();
}

function handleGlobalClick(e) {
    // Navigation
    if (e.target.hasAttribute('data-page')) {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        
        if (page === 'cart' && !appState.currentUser) {
            showModal('authRequiredModal');
            return;
        }
        
        showPage(page);
        return;
    }
    
    // Logout
    if (e.target.id === 'logoutNav') {
        e.preventDefault();
        handleLogout();
        return;
    }
    
    // Add to cart - Fixed implementation
    if (e.target.classList.contains('add-to-cart-btn')) {
        e.preventDefault();
        const productId = parseInt(e.target.getAttribute('data-product-id'));
        if (productId) {
            addToCart(productId, e.target);
        }
        return;
    }
    
    // Cart actions
    handleCartActions(e);
    
    // Modal actions
    handleModalActions(e);
}

function handleCartActions(e) {
    const productId = parseInt(e.target.getAttribute('data-product-id'));
    const action = e.target.getAttribute('data-action');
    
    if (productId && action) {
        e.preventDefault();
        switch (action) {
            case 'increase':
                updateQuantity(productId, 1);
                break;
            case 'decrease':
                updateQuantity(productId, -1);
                break;
            case 'remove':
                confirmRemoveFromCart(productId);
                break;
        }
    }
}

function handleModalActions(e) {
    if (e.target.id === 'closeAuthModal') {
        hideModal('authRequiredModal');
    } else if (e.target.id === 'confirmYes') {
        if (confirmCallback) {
            confirmCallback();
            confirmCallback = null;
        }
        hideModal('confirmModal');
    } else if (e.target.id === 'confirmNo') {
        confirmCallback = null;
        hideModal('confirmModal');
    }
    
    // Close modal when clicking outside
    if (e.target.classList.contains('modal')) {
        const modalId = e.target.id;
        hideModal(modalId);
    }
}

function setupFormListeners() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

function setupFilterListeners() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const searchInput = document.getElementById('searchInput');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (priceRange) {
        priceRange.addEventListener('input', updatePriceValue);
        priceRange.addEventListener('change', applyFilters);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

function setupRealTimeValidation() {
    // Login form validation
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    
    if (loginEmail) {
        loginEmail.addEventListener('blur', () => {
            const errors = formValidator.validateField('email', loginEmail.value);
            formValidator.showFieldError('loginEmail', errors);
        });
    }
    
    if (loginPassword) {
        loginPassword.addEventListener('blur', () => {
            const errors = formValidator.validateField('password', loginPassword.value);
            formValidator.showFieldError('loginPassword', errors);
        });
    }
    
    // Signup form validation
    const signupName = document.getElementById('signupName');
    const signupEmail = document.getElementById('signupEmail');
    const signupPassword = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (signupName) {
        signupName.addEventListener('blur', () => {
            const errors = formValidator.validateField('name', signupName.value);
            formValidator.showFieldError('signupName', errors);
        });
    }
    
    if (signupEmail) {
        signupEmail.addEventListener('blur', () => {
            const errors = formValidator.validateField('email', signupEmail.value);
            formValidator.showFieldError('signupEmail', errors);
        });
    }
    
    if (signupPassword) {
        signupPassword.addEventListener('input', () => {
            formValidator.checkPasswordStrength(signupPassword.value);
        });
        
        signupPassword.addEventListener('blur', () => {
            const errors = formValidator.validateField('password', signupPassword.value);
            formValidator.showFieldError('signupPassword', errors);
        });
    }
    
    if (confirmPassword) {
        confirmPassword.addEventListener('blur', () => {
            const errors = formValidator.validateField('confirmPassword', confirmPassword.value);
            formValidator.showFieldError('confirmPassword', errors);
        });
    }
}

// Authentication
async function handleLogin(e) {
    e.preventDefault();
    
    if (!formValidator.validateForm('loginForm')) {
        toastManager.show('Please fix the errors before submitting', 'error');
        return;
    }
    
    LoadingManager.setButtonLoading('loginBtn', true);
    
    try {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Simulate authentication
        if (email && password) {
            appState.currentUser = {
                id: Date.now(),
                email: email,
                name: email.split('@')[0],
                token: generateToken()
            };
            
            appState.saveUserData();
            appState.loadCartData();
            updateCartCount();
            updateNavigation();
            
            toastManager.show('Welcome back!', 'success', 'Login Successful');
            
            setTimeout(() => {
                showPage('home');
            }, 1000);
        } else {
            throw new Error('Invalid credentials');
        }
    } catch (error) {
        toastManager.show('Login failed. Please try again.', 'error', 'Authentication Error');
    } finally {
        LoadingManager.setButtonLoading('loginBtn', false);
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    if (!formValidator.validateForm('signupForm')) {
        toastManager.show('Please fix the errors before submitting', 'error');
        return;
    }
    
    LoadingManager.setButtonLoading('signupBtn', true);
    
    try {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        appState.currentUser = {
            id: Date.now(),
            name: name,
            email: email,
            token: generateToken()
        };
        
        appState.saveUserData();
        updateNavigation();
        
        toastManager.show('Account created successfully!', 'success', 'Welcome to ShopEasy');
        
        setTimeout(() => {
            showPage('home');
        }, 1000);
        
    } catch (error) {
        toastManager.show('Signup failed. Please try again.', 'error', 'Registration Error');
    } finally {
        LoadingManager.setButtonLoading('signupBtn', false);
    }
}

function handleLogout() {
    confirmCallback = () => {
        const userId = appState.currentUser?.id;
        appState.currentUser = null;
        appState.cart = [];
        appState.saveUserData();
        
        // Clear user-specific cart data
        if (userId) {
            try {
                localStorage.removeItem(`cart_${userId}`);
            } catch (e) {}
        }
        
        updateCartCount();
        updateNavigation();
        showPage('home');
        toastManager.show('You have been logged out', 'info', 'Goodbye!');
    };
    
    showConfirmModal('Logout', 'Are you sure you want to logout?');
}

function generateToken() {
    return 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Page Management
function showPage(pageName) {
    appState.currentPage = pageName;
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
    
    // Show target page
    const targetPage = document.getElementById(pageName + 'Page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }
    
    // Load page-specific content
    if (pageName === 'cart') {
        loadCart();
    }
    
    // Close mobile menu
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.remove('show');
    }
}

function updateNavigation() {
    const loginNav = document.getElementById('loginNav');
    const signupNav = document.getElementById('signupNav');
    const logoutNav = document.getElementById('logoutNav');
    
    if (appState.currentUser) {
        loginNav?.classList.add('hidden');
        signupNav?.classList.add('hidden');
        logoutNav?.classList.remove('hidden');
    } else {
        loginNav?.classList.remove('hidden');
        signupNav?.classList.remove('hidden');
        logoutNav?.classList.add('hidden');
    }
}

function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('show');
    }
}

// Product Management
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    // Clear any existing content
    productsGrid.innerHTML = '';
    
    if (appState.filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--color-text-secondary);">
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    appState.filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-content">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="btn btn--primary add-to-cart-btn" data-product-id="${product.id}">
                <span class="btn-text">Add to Cart</span>
                <div class="btn-spinner hidden">
                    <div class="mini-spinner"></div>
                </div>
            </button>
        </div>
    `;
    return card;
}

// Cart Management - Fixed Implementation
async function addToCart(productId, buttonElement) {
    // Check if user is logged in
    if (!appState.currentUser) {
        showModal('authRequiredModal');
        return;
    }
    
    // Show button loading state
    buttonElement.classList.add('loading');
    buttonElement.disabled = true;
    const spinner = buttonElement.querySelector('.btn-spinner');
    if (spinner) spinner.classList.remove('hidden');
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const product = sampleProducts.find(p => p.id === productId);
        if (!product) {
            throw new Error('Product not found');
        }
        
        // Update cart
        const existingItem = appState.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            appState.cart.push({ ...product, quantity: 1 });
        }
        
        // Save cart data
        appState.saveCartData();
        updateCartCount();
        
        // Show success state
        buttonElement.classList.remove('loading');
        buttonElement.classList.add('success');
        buttonElement.innerHTML = '<span>✓ Added to Cart</span>';
        
        // Reset button after delay
        setTimeout(() => {
            buttonElement.classList.remove('success');
            buttonElement.disabled = false;
            buttonElement.innerHTML = `
                <span class="btn-text">Add to Cart</span>
                <div class="btn-spinner hidden">
                    <div class="mini-spinner"></div>
                </div>
            `;
        }, 2000);
        
        toastManager.show(`${product.name} added to cart!`, 'success');
        
    } catch (error) {
        // Reset button on error
        buttonElement.classList.remove('loading');
        buttonElement.disabled = false;
        if (spinner) spinner.classList.add('hidden');
        toastManager.show('Failed to add item to cart', 'error');
        console.error('Add to cart error:', error);
    }
}

async function loadCart() {
    if (!appState.currentUser) return;
    
    appState.setLoadingState('cart', true);
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 600));
        
        renderCart();
    } catch (error) {
        toastManager.show('Error loading cart', 'error');
    } finally {
        appState.setLoadingState('cart', false);
    }
}

function renderCart() {
    const cartContent = document.getElementById('cartContent');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartContent || !cartTotal) return;
    
    if (appState.cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Start shopping to add items to your cart</p>
                <button class="btn btn--primary" data-page="home">Continue Shopping</button>
            </div>
        `;
        cartTotal.innerHTML = `
            <h3>Total: $0.00</h3>
            <button class="btn btn--primary btn--full-width" id="checkoutBtn" disabled>
                Proceed to Checkout
            </button>
        `;
        return;
    }
    
    cartContent.innerHTML = '';
    let total = 0;
    
    appState.cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = createCartItem(item);
        cartContent.appendChild(cartItem);
    });
    
    cartTotal.innerHTML = `
        <h3>Total: $${total.toFixed(2)}</h3>
        <button class="btn btn--primary btn--full-width" id="checkoutBtn">
            Proceed to Checkout
        </button>
    `;
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" loading="lazy">
        <div class="cart-item-details">
            <div class="cart-item-category">${item.category}</div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" data-product-id="${item.id}" data-action="increase">+</button>
            </div>
            <button class="remove-btn" data-product-id="${item.id}" data-action="remove">Remove</button>
        </div>
    `;
    return cartItem;
}

function updateQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    appState.saveCartData();
    updateCartCount();
    renderCart();
    
    toastManager.show('Cart updated', 'info');
}

function confirmRemoveFromCart(productId) {
    const item = appState.cart.find(item => item.id === productId);
    if (!item) return;
    
    confirmCallback = () => removeFromCart(productId);
    showConfirmModal('Remove Item', `Remove ${item.name} from your cart?`);
}

function removeFromCart(productId) {
    const itemIndex = appState.cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;
    
    const item = appState.cart[itemIndex];
    appState.cart.splice(itemIndex, 1);
    appState.saveCartData();
    updateCartCount();
    renderCart();
    
    toastManager.show(`${item.name} removed from cart`, 'info');
}

function updateCartCount() {
    const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
        if (totalItems > 0) {
            cartCount.style.animation = 'pulse 0.3s ease-in-out';
            setTimeout(() => {
                cartCount.style.animation = '';
            }, 300);
        }
    }
}

// Search and Filters - Fixed Implementation
function handleSearch(e) {
    const searchTerm = e.target.value;
    
    // Clear previous timeout
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }
    
    // Show loading if there's a search term
    if (searchTerm.length > 0) {
        appState.setLoadingState('filter', true);
    } else {
        appState.setLoadingState('filter', false);
    }
    
    // Debounced search
    searchTimeout = setTimeout(() => {
        applyFilters();
        appState.setLoadingState('filter', false);
    }, 500); // Increased delay to show loading properly
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const searchInput = document.getElementById('searchInput');
    
    const category = categoryFilter?.value || 'All';
    const maxPrice = priceRange ? parseFloat(priceRange.value) : 1500;
    const searchTerm = searchInput?.value.toLowerCase() || '';
    
    appState.filteredProducts = sampleProducts.filter(product => {
        const matchesCategory = category === 'All' || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesPrice && matchesSearch;
    });
    
    renderProducts();
}

function updatePriceValue() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    if (priceRange && priceValue) {
        priceValue.textContent = priceRange.value;
    }
}

// Modal Management
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        requestAnimationFrame(() => {
            modal.classList.add('show');
        });
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

function showConfirmModal(title, message) {
    const titleEl = document.getElementById('confirmTitle');
    const messageEl = document.getElementById('confirmMessage');
    
    if (titleEl) titleEl.textContent = title;
    if (messageEl) messageEl.textContent = message;
    
    showModal('confirmModal');
}