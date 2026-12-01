-- Fotos subidas desde el admin guardadas en la base (STORAGE_DRIVER=db): el disco de
-- Render se borra en cada deploy y las imágenes se perdían.
CREATE TABLE "StoredFile" (
    "key" TEXT NOT NULL,
    "contentType" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StoredFile_pkey" PRIMARY KEY ("key")
);
