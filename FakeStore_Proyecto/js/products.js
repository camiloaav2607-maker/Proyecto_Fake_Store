// products.js - Módulo para manejar la visualización y filtrado de productos

let allProducts = [];
let filteredProducts = [];

/**
 * Inicializa la carga y visualización de productos
 */
async function initProducts() {
    showLoading();
    
    try {
        // Obtener productos de la API
        allProducts = await fetchProducts();
        filteredProducts = [...allProducts];
        
        // Cargar categorías en el filtro
        await loadCategories();
        
        // Renderizar productos
        renderProducts(filteredProducts);
        
        hideLoading();
    } catch (error) {
        console.error('Error al inicializar productos:', error);
        showError();
    }
}

/**
 * Carga las categorías en el selector
 */
async function loadCategories() {
    try {
        const categories = await fetchCategories();
        const categoryFilter = document.getElementById('categoryFilter');
        
        if (categoryFilter) {
            // Limpiar opciones existentes excepto "Todas"
            categoryFilter.innerHTML = '<option value="all">Todas</option>';
            
            // Agregar cada categoría
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = capitalizeFirstLetter(category);
                categoryFilter.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error al cargar categorías:', error);
    }
}

/**
 * Muestra el estado de carga
 */
function showLoading() {
    const loadingState = document.getElementById('loadingState');
    const productsGrid = document.getElementById('productsGrid');
    const errorState = document.getElementById('errorState');
    
    if (loadingState) loadingState.style.display = 'block';
    if (productsGrid) productsGrid.style.display = 'none';
    if (errorState) errorState.style.display = 'none';
}

/**
 * Oculta el estado de carga
 */
function hideLoading() {
    const loadingState = document.getElementById('loadingState');
    const productsGrid = document.getElementById('productsGrid');
    
    if (loadingState) loadingState.style.display = 'none';
    if (productsGrid) productsGrid.style.display = 'grid';
}

/**
 * Muestra el estado de error
 */
function showError() {
    const loadingState = document.getElementById('loadingState');
    const productsGrid = document.getElementById('productsGrid');
    const errorState = document.getElementById('errorState');
    
    if (loadingState) loadingState.style.display = 'none';
    if (productsGrid) productsGrid.style.display = 'none';
    if (errorState) errorState.style.display = 'block';
}

/**
 * Renderiza los productos en el DOM
 * @param {Array} products - Array de productos a renderizar
 */
function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;
    
    // Limpiar grid
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #6b7280;">
                <p style="font-size: 1.2rem;">No se encontraron productos</p>
                <p>Intenta con otros filtros o búsqueda</p>
            </div>
        `;
        return;
    }
    
    // Crear y agregar cada tarjeta de producto
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

/**
 * Crea el elemento HTML de una tarjeta de producto
 * @param {Object} product - Producto
 * @returns {HTMLElement} Elemento de la tarjeta
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <button class="add-to-cart-btn" data-product-id="${product.id}">
                Agregar 🛒
            </button>
        </div>
    `;
    
    // Agregar evento al botón
    const addButton = card.querySelector('.add-to-cart-btn');
    addButton.addEventListener('click', () => addToCart(product));
    
    return card;
}

/**
 * Filtra productos por categoría
 * @param {string} category - Categoría a filtrar
 */
function filterByCategory(category) {
    if (category === 'all') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(product => product.category === category);
    }
    
    // Aplicar también el filtro de búsqueda si existe
    const searchInput = document.getElementById('searchInput');
    if (searchInput && searchInput.value.trim() !== '') {
        filterBySearch(searchInput.value.trim());
    } else {
        renderProducts(filteredProducts);
    }
}

/**
 * Filtra productos por búsqueda de texto
 * @param {string} searchTerm - Término de búsqueda
 */
function filterBySearch(searchTerm) {
    const term = searchTerm.toLowerCase();
    
    const searchResults = filteredProducts.filter(product => {
        return product.title.toLowerCase().includes(term) ||
               product.description.toLowerCase().includes(term) ||
               product.category.toLowerCase().includes(term);
    });
    
    renderProducts(searchResults);
}

/**
 * Ordena los productos según el criterio seleccionado
 * @param {string} sortType - Tipo de ordenamiento
 */
function sortProducts(sortType) {
    let sortedProducts = [...filteredProducts];
    
    switch(sortType) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':
            sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
            break;
        default:
            // Mantener orden original
            break;
    }
    
    renderProducts(sortedProducts);
}

/**
 * Capitaliza la primera letra de un string
 * @param {string} string - String a capitalizar
 * @returns {string} String capitalizado
 */
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}