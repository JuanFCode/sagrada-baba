const { z } = require('zod');
const prisma = require('../../lib/prisma');

// Valores por defecto: aplican mientras el admin no los cambie.
// Para agregar un ajuste nuevo basta con sumarlo aquí y en el schema.
const DEFAULTS = {
  announcement: '',
  whatsappNumber: '573147704404',
  instagramUrl: '',
  tiktokUrl: '',
  shippingFee: 0,
  // Imagen PNG (fondo transparente) del personaje del hero. Vacío = astronauta vectorial.
  heroCharacterImage: '',
};

const urlOrEmpty = z.union([z.literal(''), z.string().trim().url('Enlace inválido.')]);

const updateSettingsSchema = z
  .object({
    announcement: z.string().trim().max(160),
    whatsappNumber: z
      .string()
      .transform((v) => v.replace(/\D/g, ''))
      .pipe(z.string().min(10, 'Número de WhatsApp inválido (incluye el indicativo, ej. 57…).').max(15)),
    instagramUrl: urlOrEmpty,
    tiktokUrl: urlOrEmpty,
    shippingFee: z.coerce.number().int().min(0, 'El domicilio no puede ser negativo.'),
    heroCharacterImage: z.string().trim().max(500),
  })
  .partial();

// En la base todo se guarda como texto; aquí se devuelve con el tipo del default.
function parse(key, raw) {
  return typeof DEFAULTS[key] === 'number' ? Number(raw) : raw;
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
        update: { value: String(value) },
        create: { key, value: String(value) },
      })
    )
  );
  return getAll();
}

module.exports = { getAll, update, updateSettingsSchema, DEFAULTS };
