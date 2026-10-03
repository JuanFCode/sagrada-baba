// Carrusel inicial del inicio. Se edita desde el admin (pestaña Banners).
// `subtitle` se muestra como la etiqueta píldora verde sobre el título.
module.exports = [
  {
    title: 'El universo es tu ritual',
    subtitle: 'Alinea tus astros',
    image: 'cosmos-hero.webp',
    ctaLabel: 'Ver tienda',
    ctaUrl: '/catalogo',
    sortOrder: 1,
    showMascot: true,
  },
  {
    title: 'Vint 50K',
    subtitle: 'Edición élite',
    image: 'product-vint-50k.jpeg',
    ctaLabel: 'Comprar',
    ctaUrl: '/producto/vn5',
    sortOrder: 2,
  },
  {
    title: 'Destilados top tier',
    subtitle: 'Solo para expertos',
    image: 'product-sluggers.jpeg',
    ctaLabel: 'Explorar',
    ctaUrl: '/categoria/dest-thc',
    sortOrder: 3,
  },
];
