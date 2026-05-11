const ErrorResponse = require('../utils/ErrorResponse');

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log for developer
  console.error('--- ERROR LOG ---');
  console.error(`Name: ${err.name || 'Error'}`);
  console.error(`Message: ${err.message}`);
  if (err.stack) console.error(`Stack: ${err.stack}`);
  console.error('-----------------');

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = new ErrorResponse(message, 404);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = new ErrorResponse(message, 400);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message);
    error = new ErrorResponse(message, 400);
  }

  // OpenAI API Errors
  if (err.response && err.response.data && err.response.data.error) {
      const message = 'AI service is temporarily unavailable. Please try again.';
      error = new ErrorResponse(message, err.response.status || 500, err.response.data.error.message);
  }

  // Handle case where error is already an ErrorResponse or has a status code
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Server Error';
  const internalError = error.internalError || (process.env.NODE_ENV === 'development' ? err.message : undefined);

  res.status(statusCode).json({
    success: false,
    message: message,
    error: internalError || 'Internal Server Error'
  });
};

module.exports = errorHandler;

