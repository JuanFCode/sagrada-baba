const { z } = require('zod');
const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');
const { optionalText, requiredText, sortOrder } = require('../../lib/schemas');

const bannerSchema = z.object({
  title: requiredText('El título', 80),
  subtitle: optionalText(160),
  titleEn: optionalText(80),
  subtitleEn: optionalText(160),
  ctaLabelEn: optionalText(30),
  image: requiredText('La imagen', 500),
  ctaLabel: optionalText(30),
  // Ruta interna (/categoria/vape-nic) o enlace completo
  ctaUrl: optionalText(500),
  sortOrder,
  active: z.boolean().optional(),
  showMascot: z.boolean().optional(),
});

const createBannerSchema = bannerSchema;
const updateBannerSchema = bannerSchema.partial();

function list({ includeInactive = false } = {}) {
  return prisma.banner.findMany({
    where: includeInactive ? undefined : { active: true },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
  });
}

function create(data) {
  return prisma.banner.create({ data });
}

async function update(id, data) {
  const exists = await prisma.banner.findUnique({ where: { id } });
  if (!exists) throw HttpError.notFound('Banner no encontrado.');
  return prisma.banner.update({ where: { id }, data });
}

async function remove(id) {
  await prisma.banner.delete({ where: { id } });
}

module.exports = { list, create, update, remove, createBannerSchema, updateBannerSchema };
