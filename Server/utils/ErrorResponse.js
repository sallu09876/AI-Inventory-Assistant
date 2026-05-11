class ErrorResponse extends Error {
  constructor(message, statusCode, internalError = null) {
    super(message);
    this.statusCode = statusCode;
    this.internalError = internalError;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ErrorResponse;
