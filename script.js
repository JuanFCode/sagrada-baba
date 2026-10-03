const catalogData = window.SAGRADA_CATALOG_DATA || { products: {}, catalogGroups: {}, productTags: {} };
const products = catalogData.products;
const catalogGroups = catalogData.catalogGroups;
const productTags = catalogData.productTags;
const isMobileLite = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;

function shortDescription(text) {
  return text.length > 76 ? text.slice(0, 73).trim() + '...' : text;
}

function renderProductCard(id) {
  const p = products[id];
  const visual = p.img
    ? `<img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product-emoji',textContent:'${p.emoji}'}))">`
    : `<div class="product-emoji">${p.emoji}</div>`;

  return `
    <div class="product-card" data-product-id="${id}">
      ${visual}
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${shortDescription(p.desc)}</div>
        <div class="card-stars">★★★★★</div>
        <div class="product-tag">${productTags[id] || 'DISPONIBLE'}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <div class="product-price">${p.price}</div>
        <div class="product-card-arrow">›</div>
      </div>
    </div>`;
}

function renderProductLists() {
  document.querySelectorAll('[data-product-group]').forEach((list) => {
    const ids = catalogGroups[list.dataset.productGroup] || [];
    list.innerHTML = ids.map(renderProductCard).join('');
  });
}

// ====== WHATSAPP ======
const WA_NUMBER = '573147704404'; // Cambia este número por tu WhatsApp (ej: 5213001234567)

function openWhatsApp(msg) {
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function consultarDisponibilidad() {
  const name = document.getElementById('d-name').textContent;
  const price = document.getElementById('d-price').textContent;
  const msg = `Hola! 👋 Quiero consultar disponibilidad de:\n\n💀 *${name}*\n💰 Precio: ${price}\n\n¿Está disponible? 🔥`;
  openWhatsApp(msg);
}

function comprarAhora() {
  const name = document.getElementById('d-name').textContent;
  const price = document.getElementById('d-price').textContent;
  const msg = `Hola! Quiero comprar:\n\n💀 *${name}*\n💰 Precio: ${price}\n\nMe interesa hacer el pedido 🛒`;
  openWhatsApp(msg);
}

// ====== NAV ======
let currentPage = 'home';
let prevPage = 'home';

function goTo(id) {
  const current = document.getElementById(currentPage);
  const next = document.getElementById(id);
  if (!next || id === currentPage) return;

  current.classList.add('exit-left');
  setTimeout(() => {
    current.classList.remove('active','exit-left');
    next.classList.add('active');
  }, 300);

  prevPage = currentPage;
  currentPage = id;
}

function goBack() {
  const product = document.getElementById('detail');
  const backId = product.dataset.back || 'menu';
  goTo(backId);
}

function openDetail(id) {
  const p = products[id];
  if (!p) return;
  document.getElementById('d-emoji').textContent = p.emoji;
  const dImg = document.getElementById('d-img');
  if (p.img) {
    dImg.src = p.img;
    dImg.alt = p.name;
    dImg.style.display = 'block';
    document.getElementById('d-emoji').style.display = 'none';
  } else {
    dImg.style.display = 'none';
    document.getElementById('d-emoji').style.display = 'block';
    document.getElementById('d-emoji').style.fontSize = '80px';
  }
  document.getElementById('d-name').textContent = p.name;
  document.getElementById('d-price').textContent = p.price;
  document.getElementById('d-desc').textContent = p.desc;

  let specsHtml = '';
  p.specs.forEach(([k,v]) => {
    specsHtml += `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`;
  });
  document.getElementById('d-specs').innerHTML = specsHtml;
  document.getElementById('detail').dataset.back = p.back;

  goTo('detail');
}

// ====== RIPPLE ======
document.addEventListener('click', function(e) {
  if (isMobileLite) return;
  const btn = e.target.closest('.cat-btn, .product-card, .enter-btn, .about-catalog-btn');
  if (!btn) return;
  const r = document.createElement('span');
  r.className = 'ripple-effect';
  const rect = btn.getBoundingClientRect();
  r.style.left = (e.clientX - rect.left - 5) + 'px';
  r.style.top = (e.clientY - rect.top - 5) + 'px';
  btn.appendChild(r);
  setTimeout(() => r.remove(), 700);
});

// ====== PARTICLES ======
function createParticles(container) {
  if (!container || isMobileLite) return;
  const colors = ['rgba(150,80,255,0.5)','rgba(255,140,0,0.4)','rgba(200,100,255,0.3)'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random()*4+2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*10+8}s;
      animation-delay:${Math.random()*5}s;
    `;
    container.appendChild(p);
  }
}

function createMysticParticles(page, count = 14) {
  if (!page || isMobileLite) return;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('span');
    spark.className = `mystic-particle${i % 3 === 0 ? ' is-purple' : ''}`;
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.setProperty('--rise-duration', `${Math.random() * 8 + 10}s`);
    spark.style.setProperty('--rise-delay', `${Math.random() * 10}s`);
    spark.style.setProperty('--rise-drift', `${Math.random() * 70 - 35}px`);
    spark.style.opacity = `${Math.random() * 0.55 + 0.25}`;
    page.appendChild(spark);
  }
}

function initMysticAtmosphere() {
  if (isMobileLite) {
    document.body.classList.add('mobile-lite');
    return;
  }

  document.querySelectorAll('.page').forEach((page) => {
    const count = page.id === 'home' ? 18 : 12;
    createMysticParticles(page, count);
  });

  let lastX = window.innerWidth / 2;
  let lastY = window.innerHeight / 2;
  let lastTrail = 0;

  window.addEventListener('pointermove', (event) => {
    const x = `${(event.clientX / window.innerWidth) * 100}%`;
    const y = `${(event.clientY / window.innerHeight) * 100}%`;
    document.body.style.setProperty('--mx', x);
    document.body.style.setProperty('--my', y);
    document.body.style.setProperty('--tilt-x', ((event.clientX / window.innerWidth) - 0.5).toFixed(3));
    document.body.style.setProperty('--tilt-y', ((event.clientY / window.innerHeight) - 0.5).toFixed(3));

    const now = performance.now();
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    const distance = Math.hypot(dx, dy);

    if (distance > 12 && now - lastTrail > 42) {
      const trail = document.createElement('span');
      trail.className = 'cursor-star';
      trail.style.left = `${event.clientX}px`;
      trail.style.top = `${event.clientY}px`;
      trail.style.setProperty('--trail-angle', `${Math.atan2(dy, dx) * 180 / Math.PI}deg`);
      trail.style.setProperty('--trail-x', `${Math.max(-38, Math.min(38, dx * 0.55))}px`);
      trail.style.setProperty('--trail-y', `${Math.max(-38, Math.min(38, dy * 0.55))}px`);
      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 800);
      lastTrail = now;
    }

    lastX = event.clientX;
    lastY = event.clientY;
  }, { passive: true });
}

function initAgeGate() {
  const gate = document.getElementById('ageGate');
  if (!gate) return;

  localStorage.removeItem('sagrada-baba-age-confirmed');
  gate.classList.remove('is-hidden');
  document.body.classList.add('age-locked');
}

function confirmAgeGate() {
  const gate = document.getElementById('ageGate');
  document.body.classList.remove('age-locked');
  if (gate) gate.classList.add('is-hidden');
}

function denyAgeGate() {
  const message = document.getElementById('ageGateMessage');
  if (message) {
    message.textContent = 'Acceso reservado para mayores de edad.';
  }
}

document.body.classList.toggle('mobile-lite', isMobileLite);
renderProductLists();
createParticles(document.getElementById('homeParticles'));
initMysticAtmosphere();
initAgeGate();

// ====== EVENT BINDINGS ======
document.addEventListener('click', function(e) {
  const target = e.target.closest('[data-page-target], [data-action], [data-whatsapp-message], [data-product-id], [data-external-url]');
  if (!target) return;

  if (target.dataset.pageTarget) {
    goTo(target.dataset.pageTarget);
    return;
  }

  if (target.dataset.productId) {
    openDetail(target.dataset.productId);
    return;
  }

  if (target.dataset.whatsappMessage) {
    openWhatsApp(target.dataset.whatsappMessage);
    return;
  }

  if (target.dataset.externalUrl) {
    window.open(target.dataset.externalUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  if (target.dataset.action === 'confirm-age') {
    confirmAgeGate();
    return;
  }

  if (target.dataset.action === 'deny-age') {
    denyAgeGate();
    return;
  }

  if (target.dataset.action === 'go-back') {
    goBack();
    return;
  }

  if (target.dataset.action === 'consultar-disponibilidad') {
    consultarDisponibilidad();
    return;
  }

  if (target.dataset.action === 'comprar-ahora') {
    comprarAhora();
  }
});

