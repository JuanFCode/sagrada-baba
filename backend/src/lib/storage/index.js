const env = require('../../config/env');

// Interfaz común: save(key, buffer, contentType) -> URL pública.
// El driver se elige con STORAGE_DRIVER; el resto del código no sabe cuál es.
const DRIVERS = { local: './local', s3: './s3', db: './db' };

module.exports = require(DRIVERS[env.STORAGE_DRIVER]);
