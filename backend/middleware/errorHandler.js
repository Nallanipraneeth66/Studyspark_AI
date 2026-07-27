export function errorHandler(err, req, res, _next) {
  console.error(`[${new Date().toISOString()}] Error:`, err.message);

  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';

  const errorMessages = {
    CONFIG_ERROR: 'Server configuration error. Please contact support.',
    VALIDATION_ERROR: err.message,
    EMPTY_RESPONSE: 'The AI could not generate content for this topic. Try a different topic or adjust settings.',
    MALFORMED_JSON: 'The AI returned an unexpected format. Please try again.',
    INVALID_SHAPE: 'The AI response was not in the expected format. Please try again.',
    TIMEOUT: 'The request took too long. Please try again with a simpler topic or fewer items.',
    AI_ERROR: 'The AI service is temporarily unavailable. Please try again in a moment.',
    INTERNAL_ERROR: 'An unexpected error occurred. Please try again.',
  };

  const message = errorMessages[code] || errorMessages.INTERNAL_ERROR;

  res.status(statusCode).json({
    success: false,
    error: { message, code },
  });
}
