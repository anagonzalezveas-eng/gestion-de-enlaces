/**
 * Main Application Logic
 */

// Imports removed for local file support
// import { linkService } from './crud.js';
// import { categoryService } from './categories.js';

// State
const state = {
    categories: [],
    links: [],
    currentCategoryId: 'all',
    searchQuery: ''
};

// DOM Elements
const elements = {
    categoryNav: document.getElementById('category-nav'),
    linksGrid: document.getElementById('links-grid'),
    searchInput: document.querySelector('.search-input'),
    pageTitle: document.getElementById('page-title'),
    btnAddLink: document.getElementById('btn-add-link'),
    // Modal Elements
    modalOverlay: document.getElementById('modal-overlay'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    addLinkForm: document.getElementById('add-link-form'),
    categorySelect: document.getElementById('category')
};

/**
 * Initialize Application
 */
async function init() {
    console.log('Initializing App...');
    try {
        // Validation check
        if (!window.categoryService || !window.linkService) {
            throw new Error('Servicios no cargados correctamente (categoryService o linkService faltan)');
        }

        // Load data in parallel
        const [categories, links] = await Promise.all([
            window.categoryService.getAll(),
            window.linkService.getAll()
        ]);

        state.categories = categories;
        state.links = links;

        renderCategories();
        renderLinks();
    } catch (error) {
        console.error('Failed to initialize:', error);
        elements.linksGrid.innerHTML = `
            <div class="error-container" style="color: red; padding: 20px; border: 1px solid red; border-radius: 8px;">
                <h3>⚠️ Error de Inicialización</h3>
                <p>${error.message}</p>
                <small>${error.stack || ''}</small>
                <p>Por favor verifica que todos los archivos (database.js, categories.js, crud.js) estén en la carpeta js/.</p>
            </div>
        `;
    }

    setupEventListeners();
}

/**
 * Render Categories Sidebar
 */
function renderCategories() {
    const nav = elements.categoryNav;
    nav.innerHTML = '';

    // "All" Category
    const allItem = createCategoryItem({
        id: 'all',
        name: 'Todas las categorías',
        icon: '🏠'
    });
    nav.appendChild(allItem);

    // Dynamic Categories
    state.categories.sort((a, b) => a.order - b.order).forEach(cat => {
        nav.appendChild(createCategoryItem(cat));

        // Also populate modal select
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        elements.categorySelect.appendChild(option);
    });
}

function createCategoryItem(category) {
    const item = document.createElement('div');
    item.className = `category-item ${state.currentCategoryId === category.id ? 'active' : ''}`;
    item.onclick = () => filterByCategory(category.id, category.name);

    item.innerHTML = `
        <span class="cat-icon">${category.icon || '#'}</span>
        <span class="cat-name">${category.name}</span>
    `;
    return item;
}

/**
 * Render Links Grid
 */
function renderLinks() {
    const grid = elements.linksGrid;
    grid.innerHTML = '';

    // Filter
    let filteredLinks = state.links;

    // 1. By Category
    if (state.currentCategoryId !== 'all') {
        filteredLinks = filteredLinks.filter(link =>
            link.categoryIds.includes(state.currentCategoryId)
        );
    }

    // 2. By Search
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filteredLinks = filteredLinks.filter(link =>
            link.title.toLowerCase().includes(query) ||
            link.description.toLowerCase().includes(query)
        );
    }

    // Render
    if (filteredLinks.length === 0) {
        grid.innerHTML = '<div class="no-results">No se encontraron enlaces.</div>';
        return;
    }

    filteredLinks.forEach(link => {
        grid.appendChild(createLinkCard(link));
    });
}

function createLinkCard(link) {
    const card = document.createElement('div');
    // card.href = link.url; // Removed as it's not an <a> tag anymore
    card.className = 'link-card';

    // Handle card click to open link
    card.onclick = (e) => {
        window.open(link.url, '_blank', 'noopener,noreferrer');
    };

    const domain = new URL(link.url).hostname.replace('www.', '');

    // Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete-card';
    deleteBtn.innerHTML = '&times;'; // HTML entity for multiplication sign (X)
    deleteBtn.title = 'Eliminar enlace';
    deleteBtn.onclick = (e) => {
        e.stopPropagation(); // Prevent card click
        deleteLink(link.id);
    };

    card.innerHTML = `
        <div class="card-header">
            <img src="${link.favicon || 'https://via.placeholder.com/40'}" alt="" class="link-favicon" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🔗</text></svg>'">
            <div class="link-info">
                <h3>${link.title}</h3>
                <span class="link-domain">${domain}</span>
            </div>
        </div>
        <p class="link-desc">${link.description || ''}</p>
        <div class="card-footer">
            ${(link.tags || []).slice(0, 3).map(tag => `<span class="tag">#${tag}</span>`).join('')}
        </div>
    `;

    card.appendChild(deleteBtn);
    return card;
}

async function deleteLink(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este enlace?')) {
        try {
            const success = await window.linkService.delete(id);
            if (success) {
                // Remove from state if not sharing reference (though likely sharing)
                // But just in case, let's filter just to be safe if reference broken
                // state.links = state.links.filter(l => l.id !== id); 
                // Since we rely on index splicing in crud, we re-render
                renderLinks();
                console.log('Enlace eliminado');
            } else {
                alert('No se pudo eliminar el enlace. Intenta recargar la página.');
            }
        } catch (error) {
            console.error('Error deleting link:', error);
            alert('Error al eliminar');
        }
    }
}

/**
 * Filtering Logic
 */
function filterByCategory(id, name) {
    state.currentCategoryId = id;
    elements.pageTitle.textContent = name;

    // Update active state in sidebar
    const items = document.querySelectorAll('.category-item');
    items.forEach(item => {
        if (item.querySelector('.cat-name').textContent === name) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    renderLinks();
}

/**
 * Event Listeners
 */
function setupEventListeners() {
    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderLinks();
    });

    elements.btnAddLink.addEventListener('click', () => {
        openModal();
    });

    // Modal Events
    elements.btnCloseModal.addEventListener('click', closeModal);
    elements.btnCancelModal.addEventListener('click', closeModal);
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) closeModal();
    });

    // Form Submit
    elements.addLinkForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const newLinkData = {
            url: formData.get('url'),
            title: formData.get('title'),
            description: formData.get('description'),
            categoryIds: [formData.get('category')], // Array as per schema
            tags: [], // Optional: can add tags input later
            favicon: `https://www.google.com/s2/favicons?domain=${new URL(formData.get('url')).hostname}&sz=64`
        };

        try {
            const createdLink = await window.linkService.create(newLinkData);
            if (createdLink) {
                // Update local state is handled by reference, re-render is enough
                renderLinks();
                closeModal();

                // Trigger Confetti
                if (window.confetti) {
                    window.confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                }
                console.log('¡Enlace agregado correctamente!');
            }
        } catch (error) {
            console.error('Error adding link:', error);
            alert('Hubo un error al agregar el enlace.');
        }
    });
}

/**
 * Modal Functions
 */
function openModal() {
    elements.modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    elements.modalOverlay.classList.add('hidden');
    document.body.style.overflow = ''; // Restore scrolling
    elements.addLinkForm.reset();
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Loaded. Starting App...');
    init();
});
