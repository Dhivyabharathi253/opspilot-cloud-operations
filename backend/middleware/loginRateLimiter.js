const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

const createLoginRateLimiter = ({ windowMs = WINDOW_MS, maxAttempts = MAX_ATTEMPTS } = {}) => {
  const attempts = new Map();

  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of attempts) {
      if (record.resetAt <= now) {
        attempts.delete(ip);
      }
    }
  }, windowMs);
  cleanup.unref();

  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    const now = Date.now();
    let record = attempts.get(ip);

    if (!record || record.resetAt <= now) {
      record = { count: 0, resetAt: now + windowMs };
      attempts.set(ip, record);
    }

    if (record.count >= maxAttempts) {
      res.set("Retry-After", String(Math.ceil((record.resetAt - now) / 1000)));
      return res.status(429).json({ message: "Too many login attempts. Please try again later." });
    }

    record.count += 1;
    return next();
  };
};

module.exports = createLoginRateLimiter;
