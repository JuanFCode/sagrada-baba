// Error con código HTTP. Lánzalo desde servicios/controladores y el
// errorHandler lo convierte en { error: message } con ese status.
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }

  static badRequest(message = 'Solicitud inválida.') {
    return new HttpError(400, message);
  }

  static unauthorized(message = 'No autenticado.') {
    return new HttpError(401, message);
  }

  static forbidden(message = 'No tienes permiso para esta acción.') {
    return new HttpError(403, message);
  }

  static notFound(message = 'Recurso no encontrado.') {
    return new HttpError(404, message);
  }

  static conflict(message = 'El recurso ya existe.') {
    return new HttpError(409, message);
  }
}

module.exports = HttpError;
