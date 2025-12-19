// api.js - Módulo para consumir la API de FakeStore

/**
 * Obtiene todos los productos de la API
 * @returns {Promise<Array>} Array de productos
 */
async function fetchProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error al obtener productos:', error);
        throw error;
    }
}

/**
 * Obtiene las categorías únicas de los productos
 * @returns {Promise<Array>} Array de categorías
 */
async function fetchCategories() {
    try {
        const response = await fetch('https://fakestoreapi.com/products/categories');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const categories = await response.json();
        return categories;
    } catch (error) {
        console.error('Error al obtener categorías:', error);
        throw error;
    }
}

/**
 * Obtiene productos por categoría específica
 * @param {string} category - Nombre de la categoría
 * @returns {Promise<Array>} Array de productos de la categoría
 */
async function fetchProductsByCategory(category) {
    try {
        const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const products = await response.json();
        return products;
    } catch (error) {
        console.error(`Error al obtener productos de la categoría ${category}:`, error);
        throw error;
    }
}