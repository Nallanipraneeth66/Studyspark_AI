const VALID_DIFFICULTIES = ['easy', 'medium', 'hard'];
const VALID_COUNTS = [5, 10, 15, 20];
const MAX_TOPIC_LENGTH = 5000;

export function validateGenerateRequest(req, res, next) {
  const { topic, difficulty, count } = req.body;

  // Topic is required
  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Please provide a topic or notes to study.',
        code: 'VALIDATION_ERROR',
      },
    });
  }

  if (topic.trim().length > MAX_TOPIC_LENGTH) {
    return res.status(400).json({
      success: false,
      error: {
        message: `Topic must be ${MAX_TOPIC_LENGTH} characters or less.`,
        code: 'VALIDATION_ERROR',
      },
    });
  }

  // Sanitize and set defaults
  req.body.topic = topic.trim();

  if (difficulty && !VALID_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Difficulty must be easy, medium, or hard.',
        code: 'VALIDATION_ERROR',
      },
    });
  }

  if (count !== undefined) {
    const numCount = Number(count);
    if (!VALID_COUNTS.includes(numCount)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Count must be 5, 10, 15, or 20.',
          code: 'VALIDATION_ERROR',
        },
      });
    }
    req.body.count = numCount;
  }

  next();
}
