const userService = require('../services/userService');
const { isNonEmptyString, isValidEmail, isValidId, validateFields } = require('../utils/validation');
const { success, created, validationError, notFound, conflict, serverError } = require('../utils/response');
const { createGetAll, createGetById, createDelete } = require('../utils/controllerFactory');

const getUsers = createGetAll(userService, 'User');
const getUserById = createGetById(userService, 'User');
const deleteUser = createDelete(userService, 'User');

async function createUser(req, res) {
  try {
    const { name, email, password } = req.body;

    const errors = validateFields({
      name: {
        value: name,
        rules: [{ check: isNonEmptyString, message: 'Name is required' }],
      },
      email: {
        value: email,
        rules: [
          { check: isNonEmptyString, message: 'Email is required' },
          { check: isValidEmail, message: 'Invalid email format' },
        ],
      },
      password: {
        value: password,
        rules: [{ check: (v) => v && v.length >= 8, message: 'Password must be at least 8 characters' }],
      },
    });

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const existingUser = await userService.findByEmail(email);
    if (existingUser) {
      return conflict(res, 'User with this email already exists');
    }

    const user = await userService.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    return created(res, user, 'User created successfully');
  } catch (err) {
    return serverError(res, err, 'creating user');
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return validationError(res, 'Invalid user ID');
    }

    const user = await userService.findById(id);
    if (!user) {
      return notFound(res, 'User');
    }

    const { name, email } = req.body;
    const errors = [];

    if (name !== undefined && !isNonEmptyString(name)) {
      errors.push('Name cannot be empty');
    }
    if (email !== undefined) {
      if (!isNonEmptyString(email)) {
        errors.push('Email cannot be empty');
      } else if (!isValidEmail(email)) {
        errors.push('Invalid email format');
      }
    }

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const updatedData = {};
    if (name) updatedData.name = name.trim();
    if (email) updatedData.email = email.trim().toLowerCase();

    const updatedUser = await userService.update(id, updatedData);
    return success(res, updatedUser, { message: 'User updated successfully' });
  } catch (err) {
    return serverError(res, err, 'updating user');
  }
}

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
