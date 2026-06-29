// In-memory store for demonstration
let orders = [
  { id: 1, userId: 1, items: [{ productId: 1, quantity: 2, price: 29.99 }], totalAmount: 59.98, status: 'delivered', shippingAddress: '123 Main St', createdAt: '2024-01-01T00:00:00Z' },
  { id: 2, userId: 2, items: [{ productId: 2, quantity: 1, price: 49.99 }], totalAmount: 49.99, status: 'processing', shippingAddress: '456 Oak Ave', createdAt: '2024-01-03T00:00:00Z' },
];
let nextId = 3;

async function findAll(offset, limit) {
  return orders.slice(offset, offset + limit);
}

async function count() {
  return orders.length;
}

async function findById(id) {
  return orders.find((o) => o.id === parseInt(id)) || null;
}

async function create(data) {
  const order = {
    id: nextId++,
    ...data,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  return order;
}

async function update(id, data) {
  const index = orders.findIndex((o) => o.id === parseInt(id));
  if (index === -1) return null;
  orders[index] = { ...orders[index], ...data, updatedAt: new Date().toISOString() };
  return orders[index];
}

async function deleteOrder(id) {
  const index = orders.findIndex((o) => o.id === parseInt(id));
  if (index === -1) return false;
  orders.splice(index, 1);
  return true;
}

module.exports = { findAll, count, findById, create, update, delete: deleteOrder };
