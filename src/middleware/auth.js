const { error } = require('../utils/response');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return error(res, {
      status: 401,
      error: 'Unauthorized',
      message: 'Missing or invalid authentication token',
    });
  }

  const token = authHeader.slice(7);

  if (!token || token.trim().length === 0) {
    return error(res, {
      status: 401,
      error: 'Unauthorized',
      message: 'Missing or invalid authentication token',
    });
  }

  // In production, verify JWT or session token here.
  // For now, accept any non-empty bearer token and attach a placeholder user.
  req.user = { token };
  next();
}

module.exports = { authenticate };
