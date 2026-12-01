-- Banners propios para Accesorios (no tenía) y Prerolls (usaba un recorte angosto que se
-- pixelaba). Solo cambia si siguen con la imagen original: no pisa lo editado en el admin.
UPDATE "Category" SET "image" = 'categorias/dest-nic-banner.webp' WHERE "slug" = 'dest-nic' AND "image" IS NULL;
UPDATE "Category" SET "image" = 'categorias/prerolls-banner.webp' WHERE "slug" = 'prerolls' AND "image" = 'sluggers/sluggers-infused-preroll-1-5g-33-1.webp';
