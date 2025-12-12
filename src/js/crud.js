/**
 * CRUD Operations for Links and Categories
 * Data source: Local JSON (simulated)
 */

window.linkService = {
    // Método para crear un enlace
    create: async (data) => {
        console.log('Creating link:', data);

        // Simulación: Agregar a los datos locales en memoria
        if (window.initialData && window.initialData.links) {
            // Generar ID único simple
            const newId = 'link-' + Date.now();
            const newLink = {
                id: newId,
                ...data,
                clicks: 0,
                isFeatured: false,
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            // Agregar al inicio del array
            window.initialData.links.unshift(newLink);
            return newLink;
        }

        return null;
    },

    // Obtener todos los enlaces
    getAll: async () => {
        try {
            // Check for local data first (File System mode)
            if (window.initialData) {
                return window.initialData.links || [];
            }
            // Fallback to fetch (Server mode)
            const response = await fetch('/data/database.json');
            if (!response.ok) throw new Error('Error limitando la base de datos');
            const db = await response.json();
            return db.links || [];
        } catch (error) {
            console.error('Error fetching links:', error);
            // Fallback content if everything fails
            return [];
        }
    },

    // Método para eliminar un enlace
    delete: async (id) => {
        console.log('Deleting link:', id);
        if (window.initialData && window.initialData.links) {
            const index = window.initialData.links.findIndex(link => link.id === id);
            if (index !== -1) {
                window.initialData.links.splice(index, 1);
                return true;
            }
        }
        return false;
    }
};
