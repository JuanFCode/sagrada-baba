const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const env = require('../../config/env');

// Producción: cualquier bucket compatible con S3 (Cloudflare R2, Supabase Storage, AWS S3…).
const client = new S3Client({
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
  forcePathStyle: true,
});

async function save(key, buffer, contentType) {
  await client.send(
    new PutObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: contentType,
      CacheControl: 'public, max-age=31536000, immutable',
    })
  );
  return `${env.S3_PUBLIC_URL.replace(/\/$/, '')}/${key}`;
}

module.exports = { save };
