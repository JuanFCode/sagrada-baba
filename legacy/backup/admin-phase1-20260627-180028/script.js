// ====== PRODUCTS DATA ======
const products = {
  // VAPORIZADORES
  vn1: { emoji:'💨', img:'product-lost-mary-5k.jpeg', name:'LOST MARY 5K PUFF', price:'$12.000', desc:'Vaporizador desechable con 5,000 puffs de sabor consistente. Diseño compacto y ergonómico con sabores frescos y tropicales. Batería recargable para máxima duración.', specs:[['Puffs','5,000'],['Tipo','Desechable recargable'],['Sabores','Múltiples'],['Batería','Recargable'],['Marca','Lost Mary']], back:'vape-nic' },
  vn2: { emoji:'🌊', img:'product-mtrx-25k.jpeg', name:'MTRX 25K PUFF', price:'$27.000', desc:'Desechable de alta duración con 25,000 puffs garantizados. Pantalla indicadora de batería y líquido. Flujo de aire ajustable y sabor constante de inicio a fin.', specs:[['Puffs','25,000'],['Tipo','Premium desechable'],['Pantalla','Indicador LED'],['Flujo','Ajustable'],['Marca','MTRX']], back:'vape-nic' },
  vn3: { emoji:'💫', img:'product-vera-22k.jpeg', name:'VERA 22K PUFF', price:'$22.000', desc:'Vaporizador con 22,000 puffs y pantalla LED digital. Carga USB-C, sabores intensos y un diseño premium que lo hace destacar. Para los que exigen lo mejor.', specs:[['Puffs','22,000'],['Pantalla','LED digital'],['Carga','USB-C'],['Tipo','Premium'],['Marca','Vera']], back:'vape-nic' },
  vn4: { emoji:'⚡', img:'product-czar-9k.jpeg', name:'CZAR 9K PUFF', price:'$15.000', desc:'Desechable compacto con 9,000 puffs de sabor intenso. Ideal para llevar a cualquier parte. Gran relación calidad-precio con batería de larga duración.', specs:[['Puffs','9,000'],['Tipo','Compacto'],['Batería','Alta duración'],['Sabores','Intensos'],['Marca','Czar']], back:'vape-nic' },
  vn5: { emoji:'🔋', img:'product-vint-50k.jpeg', name:'VINT 50K PUFF', price:'$37.000', desc:'El rey de los desechables. 50,000 puffs de pura potencia y sabor. Pantalla digital, carga rápida y construcción robusta. Para quienes no quieren parar.', specs:[['Puffs','50,000'],['Tipo','Élite desechable'],['Pantalla','Digital'],['Carga','Rápida'],['Marca','Vint']], back:'vape-nic' },
  // BATERIAS
  vt1: { emoji:'🔌', img:'product-brass-usb.jpeg', name:'BATERÍA BRASS USB', price:'$20.000', desc:'Batería tipo Brass con entrada USB clásica. Compatible con todos los cartuchos 510. Voltaje ajustable para personalizar la intensidad de cada jalada. Diseño compacto y resistente.', specs:[['Conexión','USB clásico'],['Compatible','510 universal'],['Voltaje','Ajustable'],['Diseño','Compacto'],['Tipo','Brass']], back:'vape-thc' },
  vt2: { emoji:'⚡', img:'product-brass-typec.jpeg', name:'BATERÍA BRASS C', price:'$25.000', desc:'Versión mejorada de la Brass con carga USB-C ultrarrápida. Misma compatibilidad 510 universal con voltaje ajustable. Carga más rápida y mayor vida útil de la batería.', specs:[['Conexión','USB-C'],['Compatible','510 universal'],['Voltaje','Ajustable'],['Carga','Rápida'],['Tipo','Brass Premium']], back:'vape-thc' },
  // OTROS
  dn1: { emoji:'📄', name:'PAPEL OCB', price:'$5.000', desc:'Papel de liar OCB, el clásico de toda la vida. Ultra fino, combustión uniforme y sabor neutro para no alterar el producto. El favorito de los entendidos.', specs:[['Tipo','Papel de liar'],['Grosor','Ultra fino'],['Sabor','Neutro'],['Combustión','Uniforme'],['Marca','OCB']], back:'dest-nic' },
  dn2: { emoji:'🌿', name:'PAPEL HIGH HEMP', price:'$5.000', desc:'Papel 100% cáñamo orgánico. Sin blanqueadores, sin químicos. Combustión más limpia y lenta para disfrutar al máximo. La opción natural y consciente.', specs:[['Material','Cáñamo orgánico'],['Químicos','Sin aditivos'],['Combustión','Lenta y limpia'],['Tipo','Orgánico'],['Marca','High Hemp']], back:'dest-nic' },
  dn3: { emoji:'🚬', name:'BLUNTS WRAP X2', price:'$3.000', desc:'Pack de 2 hojas de tabaco para blunt. Sabores disponibles para una experiencia única. Papel resistente y fácil de liar. El clásico de las reuniones.', specs:[['Cantidad','2 unidades'],['Material','Hoja de tabaco'],['Sabores','Disponibles'],['Tipo','Blunt wrap'],['Uso','Liar blunts']], back:'dest-nic' },
  dn4: { emoji:'🚬', name:'BLUNTS WRAP X3', price:'$4.000', desc:'Pack de 3 hojas de tabaco para blunt. Mayor cantidad al mejor precio. Ideal para sesiones largas o grupos. Mismo sabor y calidad del wrap x2 pero con más unidades.', specs:[['Cantidad','3 unidades'],['Material','Hoja de tabaco'],['Sabores','Disponibles'],['Tipo','Blunt wrap'],['Ahorro','Mejor precio/ud']], back:'dest-nic' },
  dn5: { emoji:'⭕', name:'FILTROS', price:'$2.000', desc:'Pack de filtros de cartón para armar. Flujo perfecto, temperatura ideal y una fumada más limpia. Compatibles con todos los papeles. El accesorio que no puede faltar.', specs:[['Material','Cartón'],['Tipo','Filtros para armar'],['Flujo','Óptimo'],['Temperatura','Regulada'],['Uso','Universal']], back:'dest-nic' },
  // DESTILADOS THC
  dt1: { emoji:'💊', img:'product-capsula-nacional.jpeg', name:'CÁPSULA NACIONAL', price:'$30.000', desc:'Cápsula de THC de producción nacional. Efecto potente y consistente. Ideal para quienes buscan una experiencia controlada y discreta sin necesidad de vaporizador.', specs:[['Tipo','Cápsula THC'],['Origen','Nacional'],['Efecto','Potente'],['Uso','Oral'],['Discreción','Total']], back:'dest-thc' },
  dt2: { emoji:'💎', img:'product-capsula-importada.jpeg', name:'CÁPSULA IMPORTADA', price:'$45.000', desc:'Cápsula de THC importada con fórmula de mayor concentración. Calidad premium garantizada. Efecto más intenso y de mayor duración. Para los que exigen lo mejor del mercado.', specs:[['Tipo','Cápsula THC'],['Origen','Importada'],['Concentración','Alta'],['Efecto','Intenso y duradero'],['Calidad','Premium']], back:'dest-thc' },
  dt3: { emoji:'🔥', img:'product-sluggers.jpeg', name:'SLUGGERS DESECHABLE 2ML', price:'$160.000', desc:'El desechable THC más potente del mercado. 2ml de aceite de la marca Sluggers, reconocida por su altísima potencia y calidad superior. Para los más experimentados.', specs:[['Volumen','2ml'],['Tipo','Desechable THC'],['Potencia','Máxima'],['Marca','Sluggers'],['Nivel','Experto']], back:'dest-thc' },
  dt4: { emoji:'🍯', img:'product-whole-melt.jpeg', name:'WHOLE MELT DESECHABLE 2ML', price:'$80.000', desc:'Desechable de 2ml con extracto Whole Melt. Terpenos completamente preservados para el sabor más auténtico y natural. Una experiencia de espectro completo en formato desechable.', specs:[['Volumen','2ml'],['Tipo','Whole melt extract'],['Terpenos','Preservados'],['Espectro','Completo'],['Formato','Desechable']], back:'dest-thc' },
  dt5: { emoji:'🍩', img:'product-donuts.jpeg', name:'DONUTS DESECHABLE 2ML', price:'$80.000', desc:'Desechable THC Donuts de 2ml. Una de las marcas más populares por su sabor característico y efecto balanceado. Alto THC con un perfil de terpenos inconfundible.', specs:[['Volumen','2ml'],['Tipo','Desechable THC'],['Marca','Donuts'],['Sabor','Característico'],['Efecto','Balanceado']], back:'dest-thc' },
  dt6: { emoji:'🚀', img:'product-space-club.jpeg', name:'SPACE CLUB DESECHABLE 2ML', price:'$80.000', desc:'Space Club te lleva a otro nivel. Desechable de 2ml con alta potencia de THC para una experiencia que te despega del suelo. Sabores únicos y calidad garantizada.', specs:[['Volumen','2ml'],['Tipo','Desechable THC'],['Marca','Space Club'],['Potencia','Alta'],['Experiencia','Intensa']], back:'dest-thc' },
  dt7: { emoji:'⚡', img:'product-switch.jpeg', name:'SWITCH 2 GRAMOS', price:'$150.000', desc:'El Switch de 2 gramos es el concentrado definitivo. Doble carga de THC puro para los que necesitan potencia sin límites. Compatible con baterías 510. El más solicitado por expertos.', specs:[['Volumen','2g'],['Tipo','Concentrado THC'],['Conexión','510 universal'],['Potencia','Extrema'],['Nivel','Experto']], back:'dest-thc' },
  dt8: { emoji:'🧪', img:'product-kik.jpeg', name:'KIK KALIBLOOM 4.20G', price:'$120.000', desc:'Kik Kalibloom Zombie Blend Sour Space Candy. Desechable premium con live resin CDT y THCA liquid diamond para una experiencia intensa, moderna y llena de sabor.', specs:[['Volumen','4.20g'],['Tipo','Desechable THC'],['Línea','Zombie Blend'],['Sabor','Sour Space Candy'],['Marca','Kik Kalibloom']], back:'dest-thc' },
};

const catalogGroups = {
  'vape-nic': ['vn1', 'vn2', 'vn3', 'vn4', 'vn5'],
  'vape-thc': ['vt1', 'vt2'],
  'dest-nic': ['dn1', 'dn2', 'dn3', 'dn4', 'dn5'],
  'dest-thc': ['dt1', 'dt2', 'dt3', 'dt4', 'dt5', 'dt6', 'dt7', 'dt8'],
};

const productTags = {
  vn1:'BESTSELLER', vn2:'TOP VENTAS', vn3:'PREMIUM', vn4:'POPULAR', vn5:'EDICIÓN ÉLITE',
  vt1:'ESENCIAL', vt2:'PREMIUM',
  dn1:'CLÁSICO', dn2:'ORGÁNICO', dn3:'PACK X2', dn4:'PACK X3', dn5:'ACCESORIO',
  dt1:'NACIONAL', dt2:'IMPORTADA', dt3:'TOP TIER', dt4:'PREMIUM', dt5:'POPULAR', dt6:'ESPACIAL', dt7:'2 GRAMOS', dt8:'NUEVO',
};

function shortDescription(text) {
  return text.length > 76 ? text.slice(0, 73).trim() + '...' : text;
}

function renderProductCard(id) {
  const p = products[id];
  const visual = p.img
    ? `<img class="product-img" src="${p.img}" alt="${p.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product-emoji',textContent:'${p.emoji}'}))">`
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
  if (!container) return;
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
  if (!page) return;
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

