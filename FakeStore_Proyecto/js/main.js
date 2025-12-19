// main.js - Archivo principal que inicializa la aplicación y maneja eventos

/**
 * Inicializa la aplicación cuando el DOM está completamente cargado
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🧢 Cap Store - Aplicación iniciada');
    
    // Inicializar módulos
    initCart();
    initProducts();
    initEventListeners();
});

/**
 * Inicializa todos los event listeners de la aplicación
 */
function initEventListeners() {
    // Event listeners para el carrito
    initCartEventListeners();
    
    // Event listeners para filtros
    initFilterEventListeners();
}

/**
 * Inicializa los event listeners del carrito
 */
function initCartEventListeners() {
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');
    const clearCartBtn = document.getElementById('clearCart');
    const cartSidebar = document.getElementById('cartSidebar');
    
    // Abrir carrito (click)
    if (cartToggle) {
        cartToggle.addEventListener('click', () => {
            openCart();
        });
    }
    
    // Cerrar carrito (click)
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            closeCartSidebar();
        });
    }
    
    // Cerrar carrito al hacer click en el overlay (click)
    if (overlay) {
        overlay.addEventListener('click', () => {
            closeCartSidebar();
        });
    }
    
    // Vaciar carrito (click)
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            clearCart();
        });
    }
    
    // Cerrar carrito con tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartSidebar.classList.contains('active')) {
            closeCartSidebar();
        }
    });
}

/**
 * Inicializa los event listeners de filtros y búsqueda
 */
function initFilterEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    // Búsqueda en tiempo real (input)
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.trim();
            filterBySearch(searchTerm);
        });
    }
    
    // Filtro por categoría (change)
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            const category = e.target.value;
            filterByCategory(category);
            
            // Resetear ordenamiento
            if (sortFilter) {
                sortFilter.value = 'default';
            }
        });
    }
    
    // Ordenamiento (change)
    if (sortFilter) {
        sortFilter.addEventListener('change', (e) => {
            const sortType = e.target.value;
            sortProducts(sortType);
        });
    }
}

/**
 * Abre el carrito lateral
 */
function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar) {
        cartSidebar.classList.add('active');
    }
    
    if (overlay) {
        overlay.classList.add('active');
    }
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el carrito lateral
 */
function closeCartSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar) {
        cartSidebar.classList.remove('active');
    }
    
    if (overlay) {
        overlay.classList.remove('active');
    }
    
    // Restaurar scroll del body
    document.body.style.overflow = '';
}

/**
 * Maneja errores globales
 */
window.addEventListener('error', (e) => {
    console.error('Error global capturado:', e.error);
});

/**
 * Maneja promesas rechazadas no capturadas
 */
window.addEventListener('unhandledrejection', (e) => {
    console.error('Promesa rechazada no capturada:', e.reason);
});