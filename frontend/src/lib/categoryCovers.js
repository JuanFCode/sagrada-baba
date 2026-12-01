// Portadas compuestas por categoría (frontend/scripts/compose-category-covers.mjs).
// Una categoría nueva creada desde el admin usa su propia foto, o el fondo cósmico.
const COVERS = new Set(['vape-nic', 'vape-thc', 'dest-thc', 'dest-nic', 'prerolls', 'gomitas', 'hongos'])

export const coverFor = (category) =>
  category && COVERS.has(category.slug) ? `categorias/${category.slug}.webp` : category?.image || 'cosmos-hero.webp'
