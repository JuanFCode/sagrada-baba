// Valida req.body con un schema de zod y lo reemplaza por el resultado
// ya parseado (tipos convertidos, campos desconocidos eliminados).
// Si falla, el ZodError llega al errorHandler y responde 400.
function validateBody(schema) {
  return (req, res, next) => {
    req.body = schema.parse(req.body ?? {});
    next();
  };
}

module.exports = validateBody;
