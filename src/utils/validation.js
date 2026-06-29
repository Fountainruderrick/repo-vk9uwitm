/**
 * Shared validation utilities.
 * Eliminates duplicated validation logic across controllers.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidId(id) {
  return id && !isNaN(id);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidEmail(email) {
  return EMAIL_REGEX.test(email);
}

function isNonNegativeNumber(value) {
  return value !== undefined && value !== null && !isNaN(value) && Number(value) >= 0;
}

function isPositiveInteger(value) {
  return !isNaN(value) && Number.isInteger(Number(value)) && Number(value) >= 1;
}

/**
 * Validate fields against a schema.
 * Schema format: { fieldName: { value, rules: [{ check: fn, message: string }] } }
 */
function validateFields(schema) {
  const errors = [];
  for (const [_field, config] of Object.entries(schema)) {
    for (const rule of config.rules) {
      if (!rule.check(config.value)) {
        errors.push(rule.message);
        break; // stop at first error per field
      }
    }
  }
  return errors;
}

module.exports = {
  isValidId,
  isNonEmptyString,
  isValidEmail,
  isNonNegativeNumber,
  isPositiveInteger,
  validateFields,
  EMAIL_REGEX,
};
