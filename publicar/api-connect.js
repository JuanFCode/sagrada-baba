// ====== CONEXIÓN CON EL BACKEND (SAGRADA BABA API) ======
// Este archivo conecta el catálogo con el backend Express.
// 1. Pide los productos a la API (/api/products).
// 2. Si responde, reemplaza los datos locales y vuelve a pintar el catálogo.
// 3. Si el backend está apagado o inalcanzable, no pasa nada:
//    la página sigue funcionando con products-data.js (respaldo).

// Backend publicado en Render (gratis) + base de datos en Neon.
// Para probar contra un backend local, cambia por 'http://localhost:4000'.
const SAGRADA_API_URL = window.SAGRADA_API_URL || 'https://sagrada-baba-api.onrender.com';

function formatearPrecio(valor) {
  return '$' + Number(valor).toLocaleString('es-CO');
}

// Convierte la respuesta de la API al formato que usa script.js
function transformarCatalogo(apiProducts) {
  const productos = {};
  const grupos = {};
  const tags = {};

  apiProducts.forEach(function (p) {
    productos[p.slug] = {
      emoji: p.emoji || '🛍️',
      img: p.image || undefined,
      name: p.name,
      price: formatearPrecio(p.price),
      desc: p.description,
      specs: p.specs ? Object.entries(p.specs) : [],
      back: p.category,
    };

    if (!grupos[p.category]) grupos[p.category] = [];
    grupos[p.category].push(p.slug);

    if (p.tag) tags[p.slug] = p.tag;
  });

  return { productos, grupos, tags };
}

// Vacía un objeto y lo rellena SIN cambiar la referencia,
// porque script.js guarda referencias directas a estos objetos.
function reemplazarContenido(objetivo, nuevo) {
  Object.keys(objetivo).forEach(function (k) { delete objetivo[k]; });
  Object.keys(nuevo).forEach(function (k) { objetivo[k] = nuevo[k]; });
}

async function conectarBackend() {
  try {
    const opciones = {};
    if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) {
      opciones.signal = AbortSignal.timeout(5000); // máx. 5s de espera
    }

    const res = await fetch(SAGRADA_API_URL + '/api/products', opciones);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const data = await res.json();
    if (!Array.isArray(data.products) || data.products.length === 0) {
      throw new Error('La API no devolvió productos');
    }

    const { productos, grupos, tags } = transformarCatalogo(data.products);
    const catalogo = window.SAGRADA_CATALOG_DATA;

    reemplazarContenido(catalogo.products, productos);
    reemplazarContenido(catalogo.catalogGroups, grupos);
    reemplazarContenido(catalogo.productTags, tags);

    // Vuelve a pintar las listas con los datos frescos del backend
    renderProductLists();

    console.log('[Sagrada Baba] ✅ Conectado al backend: ' + data.products.length + ' productos cargados desde ' + SAGRADA_API_URL);
  } catch (err) {
    console.warn('[Sagrada Baba] ⚠️ Backend no disponible (' + err.message + '). Usando catálogo local de respaldo.');
  }
}

conectarBackend();
