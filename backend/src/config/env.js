require('dotenv').config({ quiet: true });
const { z } = require('zod');

// Variables vacías en el panel del hosting cuentan como no definidas.
const optionalUrl = z.preprocess((v) => (v === '' ? undefined : v), z.string().url().optional());

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL es obligatoria'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET debe tener al menos 32 caracteres'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  CORS_ORIGIN: z.string().default('*'),
  // URL pública de este API (para armar URLs de imágenes con STORAGE_DRIVER=local o db)
  // En Render se toma sola de RENDER_EXTERNAL_URL si no se define.
  PUBLIC_URL: z.preprocess(
    (v) => (v === '' || v === undefined ? process.env.RENDER_EXTERNAL_URL : v),
    z.string().url().default('http://localhost:4000')
  ),
  // Dónde se guardan las imágenes subidas: carpeta local, la base (db) o bucket S3 compatible
  STORAGE_DRIVER: z.enum(['local', 'db', 's3']).default('local'),
  S3_ENDPOINT: optionalUrl,
  S3_REGION: z.string().default('auto'),
  S3_BUCKET: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  S3_PUBLIC_URL: optionalUrl,
}).superRefine((value, ctx) => {
  if (value.STORAGE_DRIVER !== 's3') return;
  for (const key of ['S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY', 'S3_PUBLIC_URL']) {
    if (!value[key]) ctx.addIssue({ code: 'custom', path: [key], message: 'obligatoria con STORAGE_DRIVER=s3' });
  }
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error('Variables de entorno inválidas:');
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

const env = parsed.data;

module.exports = {
  ...env,
  isProduction: env.NODE_ENV === 'production',
  corsOrigins: env.CORS_ORIGIN === '*' ? '*' : env.CORS_ORIGIN.split(',').map((o) => o.trim()),
};
