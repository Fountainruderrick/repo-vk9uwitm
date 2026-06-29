const crypto = require('crypto');

// In-memory store for demonstration
let users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', password: 'hashed_pw', createdAt: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', password: 'hashed_pw', createdAt: '2024-01-02T00:00:00Z' },
];
let nextId = 3;

async function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      resolve(`${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

async function findAll(offset, limit) {
  const result = users.slice(offset, offset + limit);
  return result.map((user) => {
    const { password, ...safeUser } = user;
    return safeUser;
  });
}

async function count() {
  return users.length;
}

async function findById(id) {
  const user = users.find((u) => u.id === parseInt(id));
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
}

async function findByEmail(email) {
  return users.find((u) => u.email === email.toLowerCase()) || null;
}

async function create(data) {
  const hashedPassword = await hashPassword(data.password);
  const user = {
    id: nextId++,
    ...data,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  const { password, ...safeUser } = user;
  return safeUser;
}

async function update(id, data) {
  const index = users.findIndex((u) => u.id === parseInt(id));
  if (index === -1) return null;
  users[index] = { ...users[index], ...data, updatedAt: new Date().toISOString() };
  const { password, ...safeUser } = users[index];
  return safeUser;
}

async function deleteUser(id) {
  const index = users.findIndex((u) => u.id === parseInt(id));
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

module.exports = { findAll, count, findById, findByEmail, create, update, delete: deleteUser };
