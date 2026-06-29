const userService = require('../services/userService');

async function getUsers(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const users = await userService.findAll(offset, limit);
    const total = await userService.count();

    res.status(200).json({
      success: true,
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching users:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function getUserById(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid user ID',
      });
    }

    const user = await userService.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Error fetching user:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function createUser(req, res) {
  try {
    const { name, email, password } = req.body;

    const errors = [];
    if (!name || name.trim().length === 0) {
      errors.push('Name is required');
    }
    if (!email || email.trim().length === 0) {
      errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Invalid email format');
    }
    if (!password || password.length < 8) {
      errors.push('Password must be at least 8 characters');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', '),
      });
    }

    const existingUser = await userService.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Conflict',
        message: 'User with this email already exists',
      });
    }

    const user = await userService.create({ name: name.trim(), email: email.trim().toLowerCase(), password });

    res.status(201).json({
      success: true,
      data: user,
      message: 'User created successfully',
    });
  } catch (error) {
    console.error('Error creating user:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid user ID',
      });
    }

    const user = await userService.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'User not found',
      });
    }

    const { name, email } = req.body;
    const errors = [];

    if (name !== undefined && name.trim().length === 0) {
      errors.push('Name cannot be empty');
    }
    if (email !== undefined) {
      if (email.trim().length === 0) {
        errors.push('Email cannot be empty');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Invalid email format');
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', '),
      });
    }

    const updatedData = {};
    if (name) updatedData.name = name.trim();
    if (email) updatedData.email = email.trim().toLowerCase();

    const updatedUser = await userService.update(id, updatedData);

    res.status(200).json({
      success: true,
      data: updatedUser,
      message: 'User updated successfully',
    });
  } catch (error) {
    console.error('Error updating user:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid user ID',
      });
    }

    const user = await userService.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'User not found',
      });
    }

    await userService.delete(id);

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting user:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
