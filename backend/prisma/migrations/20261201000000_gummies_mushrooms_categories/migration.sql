-- Categorías de gomitas y hongos (portada y banner: public/images/categorias/, generados
-- con frontend/scripts/compose-category-covers.mjs). No pisa una categoría que ya exista.
INSERT INTO "Category" ("slug", "name", "nameEn", "description", "descriptionEn", "image", "sortOrder") VALUES
  ('gomitas', 'Gomitas', 'Gummies', 'Gomitas de sabores intensos, suaves y fáciles de llevar a cualquier parte.', 'Soft, flavor-packed gummies that are easy to take anywhere.', 'categorias/gomitas-banner.webp', 6),
  ('hongos', 'Hongos', 'Mushrooms', 'Hongos seleccionados para un ritual consciente.', 'Selected mushrooms for a mindful ritual.', 'categorias/hongos-banner.webp', 7)
ON CONFLICT ("slug") DO NOTHING;
