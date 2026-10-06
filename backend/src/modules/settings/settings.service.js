const { z } = require('zod');
const prisma = require('../../lib/prisma');

// Valores por defecto: aplican mientras el admin no los cambie.
// Para agregar un ajuste nuevo basta con sumarlo aquí y en el schema.
const DEFAULTS = {
  announcement: '',
  announcementEn: '',
  whatsappNumber: '573147704404',
  instagramUrl: '',
  tiktokUrl: '',
  shippingFee: 0,
  // Imagen PNG/WebP (fondo transparente) del personaje del hero. Vacío = astronauta vectorial.
  heroCharacterImage: 'personaje-principal.webp',
  // Hasta 3 personajes (PNG/WebP transparentes) para la sección "La tripulación" del inicio.
  crewImages: [],
};

const urlOrEmpty = z.union([z.literal(''), z.string().trim().url('Enlace inválido.')]);

const updateSettingsSchema = z
  .object({
    announcement: z.string().trim().max(160),
    announcementEn: z.string().trim().max(160),
    whatsappNumber: z
      .string()
      .transform((v) => v.replace(/\D/g, ''))
      .pipe(z.string().min(10, 'Número de WhatsApp inválido (incluye el indicativo, ej. 57…).').max(15)),
    instagramUrl: urlOrEmpty,
    tiktokUrl: urlOrEmpty,
    shippingFee: z.coerce.number().int().min(0, 'El domicilio no puede ser negativo.'),
    heroCharacterImage: z.string().trim().max(500),
    crewImages: z.array(z.string().trim().min(1).max(500)).max(3, 'Máximo 3 personajes.'),
  })
  .partial();

// En la base todo se guarda como texto; aquí se devuelve con el tipo del default.
function parse(key, raw) {
  if (typeof DEFAULTS[key] === 'number') return Number(raw);
  if (Array.isArray(DEFAULTS[key])) {
    try {
      return JSON.parse(raw);
    } catch {
      return DEFAULTS[key];
    }
  }
  return raw;
}

function serialize(value) {
  return Array.isArray(value) ? JSON.stringify(value) : String(value);
}

async function getAll() {
  const rows = await prisma.setting.findMany({ where: { key: { in: Object.keys(DEFAULTS) } } });
  return rows.reduce((settings, row) => ({ ...settings, [row.key]: parse(row.key, row.value) }), { ...DEFAULTS });
}

async function update(data) {
  await prisma.$transaction(
    Object.entries(data).map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        update: { value: serialize(value) },
        create: { key, value: serialize(value) },
      })
    )
  );
  return getAll();
}

module.exports = { getAll, update, updateSettingsSchema, DEFAULTS };
