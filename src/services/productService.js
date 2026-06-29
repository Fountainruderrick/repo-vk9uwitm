// In-memory store for demonstration
let products = [
  { id: 1, name: 'Widget A', description: 'A useful widget', price: 29.99, category: 'widgets', stock: 100, createdAt: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Gadget B', description: 'A fancy gadget', price: 49.99, category: 'gadgets', stock: 50, createdAt: '2024-01-02T00:00:00Z' },
];
let nextId = 3;

async function findAll(offset, limit) {
  return products.slice(offset, offset + limit);
}

async function count() {
  return products.length;
}

async function findById(id) {
  return products.find((p) => p.id === parseInt(id)) || null;
}

async function findByName(name) {
  return products.find((p) => p.name.toLowerCase() === name.toLowerCase()) || null;
}

async function create(data) {
  const product = {
    id: nextId++,
    ...data,
    createdAt: new Date().toISOString(),
  };
  products.push(product);
  return product;
}

async function update(id, data) {
  const index = products.findIndex((p) => p.id === parseInt(id));
  if (index === -1) return null;
  products[index] = { ...products[index], ...data, updatedAt: new Date().toISOString() };
  return products[index];
}

async function deleteProduct(id) {
  const index = products.findIndex((p) => p.id === parseInt(id));
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}

module.exports = { findAll, count, findById, findByName, create, update, delete: deleteProduct };
