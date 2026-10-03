require('dotenv').config();
const prisma = require('../src/lib/prisma');

// Migrado desde products-data.js (sitio original). Los 3 productos insignia
// (has3dModel: true) son los candidatos a visor 3D real; ajustable con el cliente.
const PRODUCTS = [
  { slug: 'vn1', emoji: '💨', image: 'product-lost-mary-5k.jpeg', name: 'LOST MARY 5K PUFF', price: 12000, description: 'Vaporizador desechable con 5,000 puffs de sabor consistente. Diseño compacto y ergonómico con sabores frescos y tropicales. Batería recargable para máxima duración.', category: 'vape-nic', tag: 'BESTSELLER', specs: { Puffs: '5,000', Tipo: 'Desechable recargable', Sabores: 'Múltiples', Batería: 'Recargable', Marca: 'Lost Mary' } },
  { slug: 'vn2', emoji: '🌊', image: 'product-mtrx-25k.jpeg', name: 'MTRX 25K PUFF', price: 27000, description: 'Desechable de alta duración con 25,000 puffs garantizados. Pantalla indicadora de batería y líquido. Flujo de aire ajustable y sabor constante de inicio a fin.', category: 'vape-nic', tag: 'TOP VENTAS', specs: { Puffs: '25,000', Tipo: 'Premium desechable', Pantalla: 'Indicador LED', Flujo: 'Ajustable', Marca: 'MTRX' } },
  { slug: 'vn3', emoji: '💫', image: 'product-vera-22k.jpeg', name: 'VERA 22K PUFF', price: 22000, description: 'Vaporizador con 22,000 puffs y pantalla LED digital. Carga USB-C, sabores intensos y un diseño premium que lo hace destacar. Para los que exigen lo mejor.', category: 'vape-nic', tag: 'PREMIUM', specs: { Puffs: '22,000', Pantalla: 'LED digital', Carga: 'USB-C', Tipo: 'Premium', Marca: 'Vera' } },
  { slug: 'vn4', emoji: '⚡', image: 'product-czar-9k.jpeg', name: 'CZAR 9K PUFF', price: 15000, description: 'Desechable compacto con 9,000 puffs de sabor intenso. Ideal para llevar a cualquier parte. Gran relación calidad-precio con batería de larga duración.', category: 'vape-nic', tag: 'POPULAR', specs: { Puffs: '9,000', Tipo: 'Compacto', Batería: 'Alta duración', Sabores: 'Intensos', Marca: 'Czar' } },
  { slug: 'vn5', emoji: '🔋', image: 'product-vint-50k.jpeg', name: 'VINT 50K PUFF', price: 37000, description: 'El rey de los desechables. 50,000 puffs de pura potencia y sabor. Pantalla digital, carga rápida y construcción robusta. Para quienes no quieren parar.', category: 'vape-nic', tag: 'EDICIÓN ÉLITE', specs: { Puffs: '50,000', Tipo: 'Élite desechable', Pantalla: 'Digital', Carga: 'Rápida', Marca: 'Vint' }, has3dModel: true },

  { slug: 'vt1', emoji: '🔌', image: 'product-brass-usb.jpeg', name: 'BATERÍA BRASS USB', price: 20000, description: 'Batería tipo Brass con entrada USB clásica. Compatible con todos los cartuchos 510. Voltaje ajustable para personalizar la intensidad de cada jalada. Diseño compacto y resistente.', category: 'vape-thc', tag: 'ESENCIAL', specs: { Conexión: 'USB clásico', Compatible: '510 universal', Voltaje: 'Ajustable', Diseño: 'Compacto', Tipo: 'Brass' } },
  { slug: 'vt2', emoji: '⚡', image: 'product-brass-typec.jpeg', name: 'BATERÍA BRASS C', price: 25000, description: 'Versión mejorada de la Brass con carga USB-C ultrarrápida. Misma compatibilidad 510 universal con voltaje ajustable. Carga más rápida y mayor vida útil de la batería.', category: 'vape-thc', tag: 'PREMIUM', specs: { Conexión: 'USB-C', Compatible: '510 universal', Voltaje: 'Ajustable', Carga: 'Rápida', Tipo: 'Brass Premium' } },

  { slug: 'dn1', emoji: '📄', name: 'PAPEL OCB', price: 5000, description: 'Papel de liar OCB, el clásico de toda la vida. Ultra fino, combustión uniforme y sabor neutro para no alterar el producto. El favorito de los entendidos.', category: 'dest-nic', tag: 'CLÁSICO', specs: { Tipo: 'Papel de liar', Grosor: 'Ultra fino', Sabor: 'Neutro', Combustión: 'Uniforme', Marca: 'OCB' } },
  { slug: 'dn2', emoji: '🌿', name: 'PAPEL HIGH HEMP', price: 5000, description: 'Papel 100% cáñamo orgánico. Sin blanqueadores, sin químicos. Combustión más limpia y lenta para disfrutar al máximo. La opción natural y consciente.', category: 'dest-nic', tag: 'ORGÁNICO', specs: { Material: 'Cáñamo orgánico', Químicos: 'Sin aditivos', Combustión: 'Lenta y limpia', Tipo: 'Orgánico', Marca: 'High Hemp' } },
  { slug: 'dn3', emoji: '🚬', name: 'BLUNTS WRAP X2', price: 3000, description: 'Pack de 2 hojas de tabaco para blunt. Sabores disponibles para una experiencia única. Papel resistente y fácil de liar. El clásico de las reuniones.', category: 'dest-nic', tag: 'PACK X2', specs: { Cantidad: '2 unidades', Material: 'Hoja de tabaco', Sabores: 'Disponibles', Tipo: 'Blunt wrap', Uso: 'Liar blunts' } },
  { slug: 'dn4', emoji: '🚬', name: 'BLUNTS WRAP X3', price: 4000, description: 'Pack de 3 hojas de tabaco para blunt. Mayor cantidad al mejor precio. Ideal para sesiones largas o grupos. Mismo sabor y calidad del wrap x2 pero con más unidades.', category: 'dest-nic', tag: 'PACK X3', specs: { Cantidad: '3 unidades', Material: 'Hoja de tabaco', Sabores: 'Disponibles', Tipo: 'Blunt wrap', Ahorro: 'Mejor precio/ud' } },
  { slug: 'dn5', emoji: '⭕', name: 'FILTROS', price: 2000, description: 'Pack de filtros de cartón para armar. Flujo perfecto, temperatura ideal y una fumada más limpia. Compatibles con todos los papeles. El accesorio que no puede faltar.', category: 'dest-nic', tag: 'ACCESORIO', specs: { Material: 'Cartón', Tipo: 'Filtros para armar', Flujo: 'Óptimo', Temperatura: 'Regulada', Uso: 'Universal' } },

  { slug: 'dt1', emoji: '💊', image: 'product-capsula-nacional.jpeg', name: 'CÁPSULA NACIONAL', price: 30000, description: 'Cápsula de THC de producción nacional. Efecto potente y consistente. Ideal para quienes buscan una experiencia controlada y discreta sin necesidad de vaporizador.', category: 'dest-thc', tag: 'NACIONAL', specs: { Tipo: 'Cápsula THC', Origen: 'Nacional', Efecto: 'Potente', Uso: 'Oral', Discreción: 'Total' } },
  { slug: 'dt2', emoji: '💎', image: 'product-capsula-importada.jpeg', name: 'CÁPSULA IMPORTADA', price: 45000, description: 'Cápsula de THC importada con fórmula de mayor concentración. Calidad premium garantizada. Efecto más intenso y de mayor duración. Para los que exigen lo mejor del mercado.', category: 'dest-thc', tag: 'IMPORTADA', specs: { Tipo: 'Cápsula THC', Origen: 'Importada', Concentración: 'Alta', Efecto: 'Intenso y duradero', Calidad: 'Premium' } },
  { slug: 'dt3', emoji: '🔥', image: 'product-sluggers.jpeg', name: 'SLUGGERS DESECHABLE 2ML', price: 160000, description: 'El desechable THC más potente del mercado. 2ml de aceite de la marca Sluggers, reconocida por su altísima potencia y calidad superior. Para los más experimentados.', category: 'dest-thc', tag: 'TOP TIER', specs: { Volumen: '2ml', Tipo: 'Desechable THC', Potencia: 'Máxima', Marca: 'Sluggers', Nivel: 'Experto' }, has3dModel: true },
  { slug: 'dt4', emoji: '🍯', image: 'product-whole-melt.jpeg', name: 'WHOLE MELT DESECHABLE 2ML', price: 80000, description: 'Desechable de 2ml con extracto Whole Melt. Terpenos completamente preservados para el sabor más auténtico y natural. Una experiencia de espectro completo en formato desechable.', category: 'dest-thc', tag: 'PREMIUM', specs: { Volumen: '2ml', Tipo: 'Whole melt extract', Terpenos: 'Preservados', Espectro: 'Completo', Formato: 'Desechable' } },
  { slug: 'dt5', emoji: '🍩', image: 'product-donuts.jpeg', name: 'DONUTS DESECHABLE 2ML', price: 80000, description: 'Desechable THC Donuts de 2ml. Una de las marcas más populares por su sabor característico y efecto balanceado. Alto THC con un perfil de terpenos inconfundible.', category: 'dest-thc', tag: 'POPULAR', specs: { Volumen: '2ml', Tipo: 'Desechable THC', Marca: 'Donuts', Sabor: 'Característico', Efecto: 'Balanceado' } },
  { slug: 'dt6', emoji: '🚀', image: 'product-space-club.jpeg', name: 'SPACE CLUB DESECHABLE 2ML', price: 80000, description: 'Space Club te lleva a otro nivel. Desechable de 2ml con alta potencia de THC para una experiencia que te despega del suelo. Sabores únicos y calidad garantizada.', category: 'dest-thc', tag: 'ESPACIAL', specs: { Volumen: '2ml', Tipo: 'Desechable THC', Marca: 'Space Club', Potencia: 'Alta', Experiencia: 'Intensa' } },
  { slug: 'dt7', emoji: '⚡', image: 'product-switch.jpeg', name: 'SWITCH 2 GRAMOS', price: 150000, description: 'El Switch de 2 gramos es el concentrado definitivo. Doble carga de THC puro para los que necesitan potencia sin límites. Compatible con baterías 510. El más solicitado por expertos.', category: 'dest-thc', tag: '2 GRAMOS', specs: { Volumen: '2g', Tipo: 'Concentrado THC', Conexión: '510 universal', Potencia: 'Extrema', Nivel: 'Experto' }, has3dModel: true },
  { slug: 'dt8', emoji: '🧪', image: 'product-kik.jpeg', name: 'KIK KALIBLOOM 4.20G', price: 120000, description: 'Kik Kalibloom Zombie Blend Sour Space Candy. Desechable premium con live resin CDT y THCA liquid diamond para una experiencia intensa, moderna y llena de sabor.', category: 'dest-thc', tag: 'NUEVO', specs: { Volumen: '4.20g', Tipo: 'Desechable THC', Línea: 'Zombie Blend', Sabor: 'Sour Space Candy', Marca: 'Kik Kalibloom' } },
];

async function main() {
  for (const product of PRODUCTS) {
    // specs se guarda como texto JSON (SQLite no tiene columna Json nativa)
    const data = { ...product, specs: product.specs ? JSON.stringify(product.specs) : null };
    await prisma.product.upsert({
      where: { slug: data.slug },
      // update vacío: si el producto ya existe NO se toca,
      // así no se pierden los cambios hechos con las herramientas.
      update: {},
      create: data,
    });
  }
  console.log(`Seed completo: ${PRODUCTS.length} productos verificados (solo se crean los que falten).`);
}

main()
  .catch((err) => {
    console.error('Error al sembrar la base de datos:', err.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
