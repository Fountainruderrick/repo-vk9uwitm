/**
 * Standardized API response helpers.
 * Eliminates duplicated response envelope formatting across controllers.
 */

function success(res, data, { status = 200, message, pagination } = {}) {
  const body = { success: true, data };
  if (message) body.message = message;
  if (pagination) body.pagination = pagination;
  return res.status(status).json(body);
}

function created(res, data, message) {
  return success(res, data, { status: 201, message });
}

function error(res, { status = 500, error: errorType = 'Internal server error', message }) {
  return res.status(status).json({
    success: false,
    error: errorType,
    message,
  });
}

function validationError(res, message) {
  return error(res, { status: 400, error: 'Validation error', message });
}

function notFound(res, resourceName) {
  return error(res, { status: 404, error: 'Not found', message: `${resourceName} not found` });
}

function conflict(res, message) {
  return error(res, { status: 409, error: 'Conflict', message });
}

function serverError(res, err, context) {
  console.error(`Error ${context}:`, err.stack || err.message);
  return error(res, { status: 500, error: 'Internal server error', message: `An error occurred while ${context}` });
}

module.exports = { success, created, error, validationError, notFound, conflict, serverError };
