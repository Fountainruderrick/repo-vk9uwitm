const { error } = require('../utils/response');

const requests = new Map();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 100;

function rateLimit(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (!requests.has(ip)) {
    requests.set(ip, { count: 1, startTime: now });
    return next();
  }

  const record = requests.get(ip);

  if (now - record.startTime > WINDOW_MS) {
    requests.set(ip, { count: 1, startTime: now });
    return next();
  }

  record.count++;

  if (record.count > MAX_REQUESTS) {
    return error(res, {
      status: 429,
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Please try again later.',
    });
  }

  next();
}

// Cleanup stale entries every 30 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of requests) {
    if (now - record.startTime > WINDOW_MS) {
      requests.delete(ip);
    }
  }
}, 30 * 60 * 1000).unref();

module.exports = { rateLimit };
