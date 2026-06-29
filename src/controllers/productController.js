const productService = require('../services/productService');
const { isNonEmptyString, isNonNegativeNumber, isValidId, validateFields } = require('../utils/validation');
const { success, created, validationError, notFound, conflict, serverError } = require('../utils/response');
const { createGetAll, createGetById, createDelete } = require('../utils/controllerFactory');

const getProducts = createGetAll(productService, 'Product');
const getProductById = createGetById(productService, 'Product');
const deleteProduct = createDelete(productService, 'Product');

async function createProduct(req, res) {
  try {
    const { name, description, price, category, stock } = req.body;

    const errors = validateFields({
      name: {
        value: name,
        rules: [{ check: isNonEmptyString, message: 'Name is required' }],
      },
      description: {
        value: description,
        rules: [{ check: isNonEmptyString, message: 'Description is required' }],
      },
      price: {
        value: price,
        rules: [{ check: isNonNegativeNumber, message: 'Price must be a non-negative number' }],
      },
      category: {
        value: category,
        rules: [{ check: isNonEmptyString, message: 'Category is required' }],
      },
    });

    if (stock !== undefined && !isNonNegativeNumber(stock)) {
      errors.push('Stock must be a non-negative number');
    }

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const existingProduct = await productService.findByName(name);
    if (existingProduct) {
      return conflict(res, 'Product with this name already exists');
    }

    const product = await productService.create({
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price),
      category: category.trim(),
      stock: stock ? parseInt(stock) : 0,
    });

    return created(res, product, 'Product created successfully');
  } catch (err) {
    return serverError(res, err, 'creating product');
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return validationError(res, 'Invalid product ID');
    }

    const product = await productService.findById(id);
    if (!product) {
      return notFound(res, 'Product');
    }

    const { name, description, price, category, stock } = req.body;
    const errors = [];

    if (name !== undefined && !isNonEmptyString(name)) {
      errors.push('Name cannot be empty');
    }
    if (description !== undefined && !isNonEmptyString(description)) {
      errors.push('Description cannot be empty');
    }
    if (price !== undefined && !isNonNegativeNumber(price)) {
      errors.push('Price must be a non-negative number');
    }
    if (category !== undefined && !isNonEmptyString(category)) {
      errors.push('Category cannot be empty');
    }
    if (stock !== undefined && !isNonNegativeNumber(stock)) {
      errors.push('Stock must be a non-negative number');
    }

    if (errors.length > 0) {
      return validationError(res, errors.join(', '));
    }

    const updatedData = {};
    if (name) updatedData.name = name.trim();
    if (description) updatedData.description = description.trim();
    if (price !== undefined) updatedData.price = parseFloat(price);
    if (category) updatedData.category = category.trim();
    if (stock !== undefined) updatedData.stock = parseInt(stock);

    const updatedProduct = await productService.update(id, updatedData);
    return success(res, updatedProduct, { message: 'Product updated successfully' });
  } catch (err) {
    return serverError(res, err, 'updating product');
  }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
