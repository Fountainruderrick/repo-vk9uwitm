const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { error } = require('./utils/response');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use((_req, res) => {
  return error(res, { status: 404, error: 'Not found', message: 'The requested resource does not exist' });
});

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return error(res, { status: 400, error: 'Bad request', message: 'Invalid JSON in request body' });
  }
  console.error('Unhandled error:', err.stack || err);
  return error(res, { status: 500, error: 'Internal server error', message: 'An unexpected error occurred' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
