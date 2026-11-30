const { rateLimit } = require("express-rate-limit");

const rateAuthLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 3,

  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (req, res) => {
    const resetTime = req.rateLimit?.resetTime;

    const retryAfter = resetTime
      ? Math.max(0, Math.ceil((resetTime.getTime() - Date.now()) / 1000))
      : 60;

    res.set("Retry-After", String(retryAfter));

    res.status(429).json({
      status: 429,
      message: "Limite de requêtes dépassée. Réessayez plus tard.",
      retryAfter,
    });
  },
});

module.exports = rateAuthLimiter;
