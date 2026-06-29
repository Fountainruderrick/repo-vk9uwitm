/**
 * Shared pagination logic.
 * Eliminates duplicated page/limit/offset calculation across controllers.
 */

function parsePaginationParams(query) {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

function buildPaginationMeta(page, limit, total) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

module.exports = { parsePaginationParams, buildPaginationMeta };
