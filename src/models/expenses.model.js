const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const dataFile = path.join(__dirname, '../../data/expenses.json');
const fields = ['description', 'amount', 'category', 'date'];

async function readAll() {
  const text = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(text);
}

async function writeAll(expenses) {
  await fs.writeFile(dataFile, JSON.stringify(expenses, null, 2));
}

function allowedFields(body) {
  return Object.fromEntries(
    fields
      .filter(field => body[field] !== undefined)
      .map(field => [field, body[field]])
  );
}

async function findAll(category) {
  const expenses = await readAll();

  if (typeof category !== 'string' || !category) return expenses;

  return expenses.filter(
    expense => expense.category.toLowerCase() === category.toLowerCase()
  );
}

async function findById(id) {
  const expenses = await readAll();
  return expenses.find(expense => expense.id === id) || null;
}

async function create(body) {
  const expenses = await readAll();
  const now = new Date().toISOString();

  const expense = {
    id: randomUUID(),
    ...allowedFields(body),
    createdAt: now,
    updatedAt: now
  };

  expenses.push(expense);
  await writeAll(expenses);
  return expense;
}

async function update(id, body, partial = false) {
  const expenses = await readAll();
  const index = expenses.findIndex(expense => expense.id === id);

  if (index === -1) return null;

  const previous = expenses[index];
  const updated = {
    ...(partial ? previous : {}),
    ...allowedFields(body),
    id: previous.id,
    createdAt: previous.createdAt,
    updatedAt: new Date().toISOString()
  };

  expenses[index] = updated;
  await writeAll(expenses);
  return updated;
}

async function remove(id) {
  const expenses = await readAll();
  const index = expenses.findIndex(expense => expense.id === id);

  if (index === -1) return false;

  expenses.splice(index, 1);
  await writeAll(expenses);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
