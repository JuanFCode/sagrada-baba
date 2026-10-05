-- Categoría de prerolls (Sluggers 1.5g). La foto de portada la pone el seed.
INSERT INTO "Category" ("slug", "name", "description", "image", "sortOrder") VALUES
  ('prerolls', 'Prerolls', 'Joints infusionados con flor premium, diamonds y hash, con boquilla de vidrio.', 'sluggers/sluggers-infused-preroll-1-5g-33-1.webp', 5)
ON CONFLICT ("slug") DO NOTHING;
