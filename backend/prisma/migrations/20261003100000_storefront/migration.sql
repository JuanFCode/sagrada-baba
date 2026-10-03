-- Tienda: categorías administrables, galería, banners, ajustes y newsletter.

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "brand" TEXT,
ADD COLUMN     "compareAtPrice" INTEGER,
ADD COLUMN     "featured" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "Category" (
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "image" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("slug")
);

-- CreateTable
CREATE TABLE "ProductImage" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ProductImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Banner" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "image" TEXT NOT NULL,
    "ctaLabel" TEXT,
    "ctaUrl" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Banner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Setting" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "Setting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "Subscriber" (
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("email")
);

-- CreateIndex
CREATE INDEX "ProductImage_productId_sortOrder_idx" ON "ProductImage"("productId", "sortOrder");

-- CreateIndex
CREATE INDEX "Product_featured_active_idx" ON "Product"("featured", "active");

-- Categorías existentes (antes eran texto libre en Product.category).
-- Deben existir antes de crear la llave foránea.
INSERT INTO "Category" ("slug", "name", "description", "sortOrder") VALUES
  ('vape-nic', 'Vaporizadores', 'Desechables de nicotina con miles de puffs y sabores intensos.', 1),
  ('vape-thc', 'Baterías', 'Baterías 510 de voltaje ajustable para tus cartuchos.', 2),
  ('dest-thc', 'Destilados', 'Desechables y cápsulas de alta potencia para expertos.', 3),
  ('dest-nic', 'Accesorios', 'Papeles, blunts y filtros: lo esencial para el ritual.', 4)
ON CONFLICT ("slug") DO NOTHING;

-- Cualquier otra categoría usada por productos (por seguridad).
INSERT INTO "Category" ("slug", "name")
SELECT DISTINCT "category", "category" FROM "Product"
ON CONFLICT ("slug") DO NOTHING;

-- Portada de cada categoría: la primera foto de sus productos.
UPDATE "Category" c SET "image" = (
  SELECT p."image" FROM "Product" p
  WHERE p."category" = c."slug" AND p."image" IS NOT NULL
  ORDER BY p."createdAt" LIMIT 1
);

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_category_fkey" FOREIGN KEY ("category") REFERENCES "Category"("slug") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductImage" ADD CONSTRAINT "ProductImage_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

