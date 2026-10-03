const env = require('../../config/env');

// Interfaz común: save(key, buffer, contentType) -> URL pública.
// El driver se elige con STORAGE_DRIVER; el resto del código no sabe cuál es.
module.exports = env.STORAGE_DRIVER === 's3' ? require('./s3') : require('./local');
