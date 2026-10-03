const originalData = window.SAGRADA_CATALOG_DATA || { products: {}, catalogGroups: {}, productTags: {} };
const state = structuredClone(originalData);
let selectedId = Object.keys(state.products)[0] || '';

const categoryNames = {
  'dest-thc': 'Destilados THC',
  'vape-nic': 'Vaporizadores',
  'vape-thc': 'Baterías',
  'dest-nic': 'Otros'
};

const $ = (id) => document.getElementById(id);
const fields = {
  id: $('productId'),
  name: $('productName'),
  price: $('productPrice'),
  category: $('productCategory'),
  tag: $('productTag'),
  emoji: $('productEmoji'),
  img: $('productImg'),
  desc: $('productDesc'),
  specs: $('productSpecs')
};

function getProductCategory(id) {
  return Object.entries(state.catalogGroups).find(([, ids]) => ids.includes(id))?.[0] || 'dest-thc';
}

function ensureCategory(category) {
  if (!state.catalogGroups[category]) state.catalogGroups[category] = [];
}

function normalizeId(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

function specsToText(specs = []) {
  return specs.map(([key, value]) => `${key}: ${value}`).join('\n');
}

function textToSpecs(text) {
  return text.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
    const [key, ...rest] = line.split(':');
    return [(key || '').trim(), rest.join(':').trim()];
  }).filter(([key]) => key);
}

function renderList() {
  const list = $('productList');
  const search = $('searchInput').value.trim().toLowerCase();
  const category = $('categoryFilter').value;
  const ids = Object.keys(state.products).filter((id) => {
    const p = state.products[id];
    const productCategory = getProductCategory(id);
    const matchesCategory = category === 'all' || productCategory === category;
    const haystack = `${id} ${p.name} ${p.price} ${state.productTags[id] || ''}`.toLowerCase();
    return matchesCategory && haystack.includes(search);
  });

  $('productCount').textContent = Object.keys(state.products).length;
  list.innerHTML = ids.map((id) => {
    const p = state.products[id];
    const visual = p.img ? `<img src="${p.img}" alt="${p.name}">` : `<div class="admin-product-fallback">${p.emoji || '✦'}</div>`;
    return `
      <button class="admin-product-item${id === selectedId ? ' is-active' : ''}" data-id="${id}" type="button">
        ${visual}
        <span><span class="admin-product-name">${p.name}</span><span class="admin-product-meta">${categoryNames[getProductCategory(id)] || getProductCategory(id)} · ${state.productTags[id] || 'DISPONIBLE'}</span></span>
        <span class="admin-product-price">${p.price}</span>
      </button>`;
  }).join('') || '<div class="admin-product-meta">No hay productos con ese filtro.</div>';
}

function loadSelected() {
  const p = state.products[selectedId];
  if (!p) return;
  fields.id.value = selectedId;
  fields.name.value = p.name || '';
  fields.price.value = p.price || '';
  fields.category.value = getProductCategory(selectedId);
  fields.tag.value = state.productTags[selectedId] || '';
  fields.emoji.value = p.emoji || '';
  fields.img.value = p.img || '';
  fields.desc.value = p.desc || '';
  fields.specs.value = specsToText(p.specs);
  $('editingLabel').textContent = p.name || selectedId;
  renderPreview();
}

function saveCurrent() {
  if (!selectedId || !state.products[selectedId]) return;
  const newId = normalizeId(fields.id.value || selectedId);
  const oldId = selectedId;
  const category = fields.category.value;
  const product = {
    emoji: fields.emoji.value.trim() || '✦',
    img: fields.img.value.trim(),
    name: fields.name.value.trim() || 'PRODUCTO NUEVO',
    price: fields.price.value.trim() || '$0',
    desc: fields.desc.value.trim(),
    specs: textToSpecs(fields.specs.value),
    back: category
  };

  if (!product.img) delete product.img;
  if (newId !== oldId) {
    delete state.products[oldId];
    delete state.productTags[oldId];
    Object.keys(state.catalogGroups).forEach((group) => {
      state.catalogGroups[group] = state.catalogGroups[group].filter((id) => id !== oldId);
    });
    selectedId = newId;
  }

  state.products[selectedId] = product;
  state.productTags[selectedId] = fields.tag.value.trim() || 'DISPONIBLE';
  Object.keys(state.catalogGroups).forEach((group) => {
    state.catalogGroups[group] = state.catalogGroups[group].filter((id) => id !== selectedId);
  });
  ensureCategory(category);
  state.catalogGroups[category].push(selectedId);
}

function renderPreview() {
  const p = state.products[selectedId];
  if (!p) return;
  $('previewCard').innerHTML = `
    <div class="product-card" style="cursor:default;">
      ${p.img ? `<img class="product-img" src="${p.img}" alt="${p.name}">` : `<div class="product-emoji">${p.emoji || '✦'}</div>`}
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc || 'Sin descripción'}</div>
        <div class="card-stars">★★★★★</div>
        <div class="product-tag">${state.productTags[selectedId] || 'DISPONIBLE'}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;"><div class="product-price">${p.price}</div></div>
    </div>`;
}

function addProduct() {
  const base = fields.category.value || $('categoryFilter').value;
  const category = base === 'all' ? 'dest-thc' : base;
  let index = Object.keys(state.products).length + 1;
  let id = `nuevo-${index}`;
  while (state.products[id]) id = `nuevo-${++index}`;
  state.products[id] = { emoji:'✦', name:'PRODUCTO NUEVO', price:'$0', desc:'Describe aquí el producto.', specs:[['Tipo','Nuevo']], back:category };
  state.productTags[id] = 'NUEVO';
  ensureCategory(category);
  state.catalogGroups[category].push(id);
  selectedId = id;
  renderList();
  loadSelected();
}

function duplicateProduct() {
  if (!selectedId) return;
  const category = getProductCategory(selectedId);
  let copyId = `${selectedId}-copia`;
  let n = 2;
  while (state.products[copyId]) copyId = `${selectedId}-copia-${n++}`;
  state.products[copyId] = structuredClone(state.products[selectedId]);
  state.products[copyId].name = `${state.products[copyId].name} COPIA`;
  state.productTags[copyId] = state.productTags[selectedId] || 'DISPONIBLE';
  state.catalogGroups[category].push(copyId);
  selectedId = copyId;
  renderList();
  loadSelected();
}

function deleteProduct() {
  if (!selectedId) return;
  const ok = confirm(`¿Eliminar ${state.products[selectedId].name}?`);
  if (!ok) return;
  delete state.products[selectedId];
  delete state.productTags[selectedId];
  Object.keys(state.catalogGroups).forEach((group) => {
    state.catalogGroups[group] = state.catalogGroups[group].filter((id) => id !== selectedId);
  });
  selectedId = Object.keys(state.products)[0] || '';
  renderList();
  loadSelected();
}

function formatObjectLiteral(obj) {
  return JSON.stringify(obj, null, 2);
}

function buildDataFile() {
  saveCurrent();
  return `// ====== SAGRADA BABA CATALOG DATA ======\n// Archivo generado desde admin.html.\nwindow.SAGRADA_CATALOG_DATA = {\n  products: ${formatObjectLiteral(state.products)},\n  catalogGroups: ${formatObjectLiteral(state.catalogGroups)},\n  productTags: ${formatObjectLiteral(state.productTags)}\n};\n`;
}

function exportData() {
  const blob = new Blob([buildDataFile()], { type:'text/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'products-data.js';
  a.click();
  URL.revokeObjectURL(url);
}

async function saveDirectData() {
  const content = buildDataFile();
  if (!window.showSaveFilePicker) {
    alert('Tu navegador no permite guardado directo. Usaré exportar catálogo.');
    exportData();
    return;
  }

  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: 'products-data.js',
      types: [{
        description: 'Datos del catálogo Sagrada Baba',
        accept: { 'text/javascript': ['.js'] }
      }]
    });
    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    alert('Catálogo guardado correctamente.');
  } catch (error) {
    if (error.name !== 'AbortError') {
      alert('No se pudo guardar directo. Puedes usar Exportar catálogo.');
    }
  }
}

function importDataFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '');
    const directData = text.match(/window\.SAGRADA_CATALOG_DATA\s*=\s*({[\s\S]*?});?\s*$/);
    if (directData) {
      const imported = Function(`return (${directData[1]})`)();
      state.products = imported.products || {};
      state.catalogGroups = imported.catalogGroups || {};
      state.productTags = imported.productTags || {};
      selectedId = Object.keys(state.products)[0] || '';
      renderList();
      loadSelected();
      return;
    }

    const matchProducts = text.match(/const products = ([\s\S]*?);\s*const catalogGroups/);
    const matchGroups = text.match(/const catalogGroups = ([\s\S]*?);\s*const productTags/);
    const matchTags = text.match(/const productTags = ([\s\S]*?);\s*window\.SAGRADA_CATALOG_DATA/);
    if (!matchProducts || !matchGroups || !matchTags) {
      alert('No pude leer ese archivo. Exporta o importa products-data.js.');
      return;
    }
    state.products = Function(`return (${matchProducts[1]})`)();
    state.catalogGroups = Function(`return (${matchGroups[1]})`)();
    state.productTags = Function(`return (${matchTags[1]})`)();
    selectedId = Object.keys(state.products)[0] || '';
    renderList();
    loadSelected();
  };
  reader.readAsText(file);
}

$('productList').addEventListener('click', (event) => {
  const item = event.target.closest('[data-id]');
  if (!item) return;
  saveCurrent();
  selectedId = item.dataset.id;
  renderList();
  loadSelected();
});
$('searchInput').addEventListener('input', renderList);
$('categoryFilter').addEventListener('change', renderList);
$('addProductBtn').addEventListener('click', addProduct);
$('duplicateBtn').addEventListener('click', duplicateProduct);
$('deleteBtn').addEventListener('click', deleteProduct);
$('exportBtn').addEventListener('click', exportData);
$('saveDirectBtn').addEventListener('click', saveDirectData);
$('importBtn').addEventListener('click', () => $('importFile').click());
$('importFile').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (file) importDataFile(file);
});
$('productForm').addEventListener('input', () => {
  saveCurrent();
  renderList();
  renderPreview();
});

renderList();
loadSelected();
