// cart.js - Módulo para manejar el carrito de compras

// Objeto que almacena el carrito
let cart = {};

/**
 * Inicializa el carrito cargando datos desde localStorage
 */
function initCart() {
    const savedCart = localStorage.getItem('capStoreCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (error) {
            console.error('Error al cargar el carrito:', error);
            cart = {};
        }
    }
    renderCart();
    updateCartCount();
}

/**
 * Guarda el carrito en localStorage
 */
function saveCart() {
    try {
        localStorage.setItem('capStoreCart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error al guardar el carrito:', error);
    }
}

/**
 * Agrega un producto al carrito
 * @param {Object} product - Producto a agregar
 */
function addToCart(product) {
    const productId = product.id;
    
    if (cart[productId]) {
        // Si el producto ya existe, incrementar cantidad
        cart[productId].quantity += 1;
    } else {
        // Si es nuevo, agregarlo con cantidad 1
        cart[productId] = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        };
    }
    
    saveCart();
    renderCart();
    updateCartCount();
    showCartNotification(`${product.title} agregado al carrito`);
}

/**
 * Elimina un producto del carrito
 * @param {number} productId - ID del producto a eliminar
 */
function removeFromCart(productId) {
    if (cart[productId]) {
        delete cart[productId];
        saveCart();
        renderCart();
        updateCartCount();
    }
}

/**
 * Incrementa la cantidad de un producto en el carrito
 * @param {number} productId - ID del producto
 */
function increaseQuantity(productId) {
    if (cart[productId]) {
        cart[productId].quantity += 1;
        saveCart();
        renderCart();
        updateCartCount();
    }
}

/**
 * Decrementa la cantidad de un producto en el carrito
 * @param {number} productId - ID del producto
 */
function decreaseQuantity(productId) {
    if (cart[productId]) {
        if (cart[productId].quantity > 1) {
            cart[productId].quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
        saveCart();
        renderCart();
        updateCartCount();
    }
}

/**
 * Vacía completamente el carrito
 */
function clearCart() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        cart = {};
        saveCart();
        renderCart();
        updateCartCount();
    }
}

/**
 * Calcula el total del carrito
 * @returns {number} Total del carrito
 */
function calculateTotal() {
    let total = 0;
    for (let productId in cart) {
        total += cart[productId].price * cart[productId].quantity;
    }
    return total;
}

/**
 * Obtiene la cantidad total de items en el carrito
 * @returns {number} Cantidad total de items
 */
function getCartItemCount() {
    let count = 0;
    for (let productId in cart) {
        count += cart[productId].quantity;
    }
    return count;
}

/**
 * Actualiza el contador del carrito en el header
 */
function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = getCartItemCount();
    }
}

/**
 * Renderiza el carrito en la barra lateral
 */
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmptyMessage = document.getElementById('cartEmpty');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (!cartItemsContainer) return;
    
    // Limpiar contenedor
    cartItemsContainer.innerHTML = '';
    
    const cartItems = Object.values(cart);
    
    if (cartItems.length === 0) {
        cartEmptyMessage.style.display = 'block';
        cartItemsContainer.style.display = 'none';
    } else {
        cartEmptyMessage.style.display = 'none';
        cartItemsContainer.style.display = 'flex';
        
        // Renderizar cada item del carrito
        cartItems.forEach(item => {
            const cartItemElement = createCartItemElement(item);
            cartItemsContainer.appendChild(cartItemElement);
        });
    }
    
    // Actualizar total
    const total = calculateTotal();
    if (cartTotalElement) {
        cartTotalElement.textContent = `$${total.toFixed(2)}`;
    }
}

/**
 * Crea el elemento HTML de un item del carrito
 * @param {Object} item - Item del carrito
 * @returns {HTMLElement} Elemento del item
 */
function createCartItemElement(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="cart-item-image">
        <div class="cart-item-details">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                Eliminar
            </button>
        </div>
    `;
    
    return cartItem;
}

/**
 * Muestra una notificación temporal cuando se agrega un producto
 * @param {string} message - Mensaje a mostrar
 */
function showCartNotification(message) {
    // Crear notificación
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);