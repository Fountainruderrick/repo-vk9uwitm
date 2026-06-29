const productService = require('../services/productService');

async function getProducts(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const products = await productService.findAll(offset, limit);
    const total = await productService.count();

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function getProductById(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid product ID',
      });
    }

    const product = await productService.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Error fetching product:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function createProduct(req, res) {
  try {
    const { name, description, price, category, stock } = req.body;

    const errors = [];
    if (!name || name.trim().length === 0) {
      errors.push('Name is required');
    }
    if (!description || description.trim().length === 0) {
      errors.push('Description is required');
    }
    if (price === undefined || price === null || isNaN(price) || price < 0) {
      errors.push('Price must be a non-negative number');
    }
    if (!category || category.trim().length === 0) {
      errors.push('Category is required');
    }
    if (stock !== undefined && (isNaN(stock) || stock < 0)) {
      errors.push('Stock must be a non-negative number');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', '),
      });
    }

    const existingProduct = await productService.findByName(name);
    if (existingProduct) {
      return res.status(409).json({
        success: false,
        error: 'Conflict',
        message: 'Product with this name already exists',
      });
    }

    const product = await productService.create({
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price),
      category: category.trim(),
      stock: stock ? parseInt(stock) : 0,
    });

    res.status(201).json({
      success: true,
      data: product,
      message: 'Product created successfully',
    });
  } catch (error) {
    console.error('Error creating product:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid product ID',
      });
    }

    const product = await productService.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Product not found',
      });
    }

    const { name, description, price, category, stock } = req.body;
    const errors = [];

    if (name !== undefined && name.trim().length === 0) {
      errors.push('Name cannot be empty');
    }
    if (description !== undefined && description.trim().length === 0) {
      errors.push('Description cannot be empty');
    }
    if (price !== undefined && (isNaN(price) || price < 0)) {
      errors.push('Price must be a non-negative number');
    }
    if (category !== undefined && category.trim().length === 0) {
      errors.push('Category cannot be empty');
    }
    if (stock !== undefined && (isNaN(stock) || stock < 0)) {
      errors.push('Stock must be a non-negative number');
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
    if (description) updatedData.description = description.trim();
    if (price !== undefined) updatedData.price = parseFloat(price);
    if (category) updatedData.category = category.trim();
    if (stock !== undefined) updatedData.stock = parseInt(stock);

    const updatedProduct = await productService.update(id, updatedData);

    res.status(200).json({
      success: true,
      data: updatedProduct,
      message: 'Product updated successfully',
    });
  } catch (error) {
    console.error('Error updating product:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Invalid product ID',
      });
    }

    const product = await productService.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Product not found',
      });
    }

    await productService.delete(id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting product:', error.message);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message,
    });
  }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
