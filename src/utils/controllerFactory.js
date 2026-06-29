/**
 * Controller factory for common CRUD operations.
 * Eliminates the duplicated getById/delete patterns that are identical
 * across all three controllers except for service reference and resource name.
 */

const { isValidId } = require('./validation');
const { success, notFound, validationError, serverError } = require('./response');
const { parsePaginationParams, buildPaginationMeta } = require('./pagination');

function createGetAll(service, resourceName) {
  return async function getAll(req, res) {
    try {
      const { page, limit, offset } = parsePaginationParams(req.query);
      const items = await service.findAll(offset, limit);
      const total = await service.count();
      const pagination = buildPaginationMeta(page, limit, total);
      return success(res, items, { pagination });
    } catch (err) {
      return serverError(res, err, `fetching ${resourceName}s`);
    }
  };
}

function createGetById(service, resourceName) {
  return async function getById(req, res) {
    try {
      const { id } = req.params;
      if (!isValidId(id)) {
        return validationError(res, `Invalid ${resourceName} ID`);
      }
      const item = await service.findById(id);
      if (!item) {
        return notFound(res, resourceName);
      }
      return success(res, item);
    } catch (err) {
      return serverError(res, err, `fetching ${resourceName}`);
    }
  };
}

function createDelete(service, resourceName) {
  return async function deleteItem(req, res) {
    try {
      const { id } = req.params;
      if (!isValidId(id)) {
        return validationError(res, `Invalid ${resourceName} ID`);
      }
      const item = await service.findById(id);
      if (!item) {
        return notFound(res, resourceName);
      }
      const deleted = await service.delete(id);
      if (!deleted) {
        return serverError(res, new Error(`Failed to delete ${resourceName} with id ${id}`), `deleting ${resourceName}`);
      }
      return success(res, undefined, { message: `${resourceName} deleted successfully` });
    } catch (err) {
      return serverError(res, err, `deleting ${resourceName}`);
    }
  };
}

module.exports = { createGetAll, createGetById, createDelete };
