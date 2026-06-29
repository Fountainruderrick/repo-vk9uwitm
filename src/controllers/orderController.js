const orderService = require('../services/orderService');
const { isValidId, isNonEmptyString, isPositiveInteger, validateFields } = require('../utils/validation');
const { success, created, validationError, notFound, serverError } = require('../utils/response');
const { createGetAll, createGetById, createDelete } = require('../utils/controllerFactory');

const getOrders = createGetAll(orderService, 'Order');
const getOrderById = createGetById(orderService, 'Order');
const deleteOrder = createDelete(orderService, 'Order');

async function createOrder(req, res) {
  try {
    const { userId, items, shippingAddress } = req.body;

    const errors = validateFields({
      userId: {
        value: userId,
        rules: [{ check: isValidId, message: 'Valid user ID is required' }],
      },
      shippingAddress: {
        value: shippingAddress,
        rules: [{ check: isNonEmptyString, message: 'Shipping address is required' }],
      },
    });

    if (!items || !Array.isArray(items) || items.length === 0) {
      errors.push('At least one item is required');
    } else {
      items.forEach((item, index) => {
        if (!isValidId(item.productId)) {
          errors.push(`Item ${index + 1}: valid product ID is required`);
        }
        if (!isPositiveInteger(item.quantity)) {
          errors.push(`Item ${index + 1}: quantity must be at least 1`);
        }
        if (item.price === undefined || item.price === null || isNaN(item.price) || Number(item.price) < 0) {
          errors.push(`Item ${index + 1}: price must be a non-negative number`);
        }
      });
    }

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const totalAmount = items.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);

    const order = await orderService.create({
      userId: parseInt(userId),
      items,
      shippingAddress: shippingAddress.trim(),
      totalAmount,
      status: 'pending',
    });

    return created(res, order, 'Order created successfully');
  } catch (err) {
    return serverError(res, err, 'creating order');
  }
}

async function updateOrder(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return validationError(res, 'Invalid order ID');
    }

    const order = await orderService.findById(id);
    if (!order) {
      return notFound(res, 'Order');
    }

    const { status, shippingAddress } = req.body;
    const errors = [];

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (status !== undefined && !validStatuses.includes(status)) {
      errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
    }
    if (shippingAddress !== undefined && !isNonEmptyString(shippingAddress)) {
      errors.push('Shipping address cannot be empty');
    }

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const updatedData = {};
    if (status) updatedData.status = status;
    if (shippingAddress) updatedData.shippingAddress = shippingAddress.trim();

    const updatedOrder = await orderService.update(id, updatedData);
    return success(res, updatedOrder, { message: 'Order updated successfully' });
  } catch (err) {
    return serverError(res, err, 'updating order');
  }
}

module.exports = { getOrders, getOrderById, createOrder, updateOrder, deleteOrder };
