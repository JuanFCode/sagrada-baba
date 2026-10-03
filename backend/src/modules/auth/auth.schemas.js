const { z } = require('zod');

const email = z
  .string({ error: 'El correo es obligatorio.' })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: 'Correo inválido.' }));

const registerSchema = z.object({
  name: z.string({ error: 'El nombre es obligatorio.' }).trim().min(2, 'El nombre es muy corto.').max(80),
  email,
  password: z
    .string({ error: 'La contraseña es obligatoria.' })
    .min(8, 'La contraseña debe tener al menos 8 caracteres.')
    .max(128),
});

const loginSchema = z.object({
  email,
  password: z.string({ error: 'La contraseña es obligatoria.' }).min(1, 'La contraseña es obligatoria.'),
});

module.exports = { registerSchema, loginSchema };
