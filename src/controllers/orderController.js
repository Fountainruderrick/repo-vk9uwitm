const orderService = require('../services/orderService');

async function getOrders(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const orders = await orderService.findAll(offset, limit);
    const total = await orderService.count();

    res.status(200).json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching orders:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function getOrderById(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid order ID',
      });
    }

    const order = await orderService.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error('Error fetching order:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function createOrder(req, res) {
  try {
    const { userId, items, shippingAddress } = req.body;

    const errors = [];
    if (!userId || isNaN(userId)) {
      errors.push('Valid user ID is required');
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      errors.push('At least one item is required');
    } else {
      items.forEach((item, index) => {
        if (!item.productId || isNaN(item.productId)) {
          errors.push(`Item ${index + 1}: valid product ID is required`);
        }
        if (!item.quantity || isNaN(item.quantity) || item.quantity < 1) {
          errors.push(`Item ${index + 1}: quantity must be at least 1`);
        }
      });
    }
    if (!shippingAddress || shippingAddress.trim().length === 0) {
      errors.push('Shipping address is required');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', '),
      });
    }

    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = await orderService.create({
      userId: parseInt(userId),
      items,
      shippingAddress: shippingAddress.trim(),
      totalAmount,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      data: order,
      message: 'Order created successfully',
    });
  } catch (error) {
    console.error('Error creating order:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function updateOrder(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid order ID',
      });
    }

    const order = await orderService.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Order not found',
      });
    }

    const { status, shippingAddress } = req.body;
    const errors = [];

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (status !== undefined && !validStatuses.includes(status)) {
      errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
    }
    if (shippingAddress !== undefined && shippingAddress.trim().length === 0) {
      errors.push('Shipping address cannot be empty');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', '),
      });
    }

    const updatedData = {};
    if (status) updatedData.status = status;
    if (shippingAddress) updatedData.shippingAddress = shippingAddress.trim();

    const updatedOrder = await orderService.update(id, updatedData);

    res.status(200).json({
      success: true,
      data: updatedOrder,
      message: 'Order updated successfully',
    });
  } catch (error) {
    console.error('Error updating order:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function deleteOrder(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid order ID',
      });
    }

    const order = await orderService.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Order not found',
      });
    }

    await orderService.delete(id);

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting order:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

module.exports = { getOrders, getOrderById, createOrder, updateOrder, deleteOrder };
