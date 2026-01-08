/**
 * Sanguchito - Menú Digital
 * Carga y renderiza el menú dinámicamente desde menu-data.json
 */

// Constantes
const MENU_DATA_URL = 'menu-data.json';
const MENU_CONTAINER_ID = 'menuContent';

// Formatea el precio con separador de miles y moneda local
function formatPrice(price) {
    // Formateador para moneda chilena (o ajustar según país)
    const formatter = new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    return formatter.format(price);
}

// Crea el HTML de un item del menú
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    
    const itemHeader = document.createElement('div');
    itemHeader.className = 'item-header';
    
    const itemName = document.createElement('span');
    itemName.className = 'item-name';
    itemName.textContent = item.name;
    
    const itemDots = document.createElement('span');
    itemDots.className = 'item-dots';
    itemDots.setAttribute('aria-hidden', 'true');
    
    const itemPrice = document.createElement('span');
    itemPrice.className = 'item-price';
    itemPrice.textContent = formatPrice(item.price);
    
    itemHeader.appendChild(itemName);
    itemHeader.appendChild(itemDots);
    itemHeader.appendChild(itemPrice);
    menuItem.appendChild(itemHeader);
    
    if (item.description) {
        const itemDescription = document.createElement('p');
        itemDescription.className = 'item-description';
        itemDescription.textContent = item.description;
        menuItem.appendChild(itemDescription);
    }
    
    return menuItem;
}

// Crea el HTML de una categoría completa
function createCategory(category) {
    const categorySection = document.createElement('section');
    categorySection.className = 'category';
    
    const categoryTitle = document.createElement('h2');
    categoryTitle.className = 'category-title';
    categoryTitle.textContent = category.name;
    
    categorySection.appendChild(categoryTitle);
    
    if (category.subtitle) {
        const categorySubtitle = document.createElement('p');
        categorySubtitle.className = 'category-subtitle';
        categorySubtitle.textContent = category.subtitle;
        categorySection.appendChild(categorySubtitle);
    }
    
    const itemsList = document.createElement('div');
    itemsList.className = 'items-list';
    
    category.items.forEach(item => {
        const menuItem = createMenuItem(item);
        itemsList.appendChild(menuItem);
    });
    
    categorySection.appendChild(itemsList);
    
    return categorySection;
}

// Renderiza todo el menú
function renderMenu(menuData) {
    const container = document.getElementById(MENU_CONTAINER_ID);
    
    if (!container) {
        console.error('No se encontró el contenedor del menú');
        return;
    }
    
    // Limpiar contenido previo
    container.innerHTML = '';
    
    // Crear y agregar cada categoría
    menuData.categories.forEach(category => {
        const categoryElement = createCategory(category);
        container.appendChild(categoryElement);
    });
}

// Muestra un mensaje de error
function showError(message) {
    const container = document.getElementById(MENU_CONTAINER_ID);
    
    if (container) {
        container.innerHTML = `
            <div class="error">
                <p><strong>Error al cargar el menú</strong></p>
                <p>${message}</p>
            </div>
        `;
    }
}

// Muestra un mensaje de carga
function showLoading() {
    const container = document.getElementById(MENU_CONTAINER_ID);
    
    if (container) {
        container.innerHTML = `
            <div class="loading">
                <p>Cargando menú...</p>
            </div>
        `;
    }
}

// Carga el menú desde el archivo JSON
async function loadMenu() {
    showLoading();
    
    try {
        const response = await fetch(MENU_DATA_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const menuData = await response.json();
        
        // Validar estructura básica
        if (!menuData.categories || !Array.isArray(menuData.categories)) {
            throw new Error('El formato del archivo JSON no es válido');
        }
        
        renderMenu(menuData);
        
    } catch (error) {
        console.error('Error cargando el menú:', error);
        showError('No se pudo cargar el menú. Por favor, intenta nuevamente más tarde.');
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadMenu);
} else {
    loadMenu();
}
