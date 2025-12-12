/**
 * Category Management
 */

window.categoryService = {
    // Obtener todas las categorías
    getAll: async () => {
        try {
            // Check for local data first (File System mode)
            if (window.initialData) {
                return window.initialData.categories || [];
            }
            const response = await fetch('/data/database.json');
            if (!response.ok) throw new Error('Error cargando categorías');
            const db = await response.json();
            return db.categories || [];
        } catch (error) {
            console.error('Error fetching categories:', error);
            return [];
        }
    },

    // Obtener categoría por ID
    getById: async (id) => {
        try {
            const categories = await window.categoryService.getAll();
            return categories.find(cat => cat.id === id);
        } catch (error) {
            console.error('Error finding category:', error);
            return null;
        }
    }
};
