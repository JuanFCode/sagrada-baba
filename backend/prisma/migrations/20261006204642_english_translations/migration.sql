-- AlterTable
ALTER TABLE "Banner" ADD COLUMN     "ctaLabelEn" TEXT,
ADD COLUMN     "subtitleEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "nameEn" TEXT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "nameEn" TEXT,
ADD COLUMN     "specsEn" TEXT,
ADD COLUMN     "tagEn" TEXT;

-- Inglés de las categorías y del banner del inicio. Solo llena lo vacío: no pisa
-- lo que se haya editado desde el admin.
UPDATE "Category" SET "nameEn" = v.name_en, "descriptionEn" = v.desc_en
FROM (VALUES
  ('vape-nic', 'Vapes', 'Nicotine disposables with thousands of puffs and bold flavors.'),
  ('vape-thc', 'Batteries', 'Adjustable-voltage 510 batteries for your cartridges.'),
  ('dest-thc', 'Distillates', 'High-potency disposables and capsules for connoisseurs.'),
  ('dest-nic', 'Accessories', 'Papers, wraps and filters: the ritual essentials.'),
  ('prerolls', 'Prerolls', 'Infused joints with premium flower, diamonds and hash, with a glass tip.')
) AS v(slug, name_en, desc_en)
WHERE "Category"."slug" = v.slug AND "Category"."nameEn" IS NULL;

UPDATE "Banner" SET "titleEn" = 'Welcome to the ritual', "ctaLabelEn" = 'Shop now'
WHERE "title" = 'Bienvenido al ritual' AND "titleEn" IS NULL;
