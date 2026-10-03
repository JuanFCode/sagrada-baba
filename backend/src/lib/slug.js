// "LOST MARY 5K" -> "lost-mary-5k"
function slugify(text) {
  return (
    text
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'producto'
  );
}

module.exports = { slugify };
