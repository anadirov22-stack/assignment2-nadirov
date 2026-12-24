function validateExpense(data, partial = false) {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    data = {};
  }

  if (!partial || data.description !== undefined) {
    if (typeof data.description !== 'string' || data.description.trim() === '') {
      errors.push('description is required and must be a non-empty string');
    }
  }

  if (!partial || data.amount !== undefined) {
    if (!Number.isFinite(data.amount) || data.amount <= 0) {
      errors.push('amount must be a number greater than 0');
    }
  }

  if (!partial || data.category !== undefined) {
    if (typeof data.category !== 'string' || data.category.trim() === '') {
      errors.push('category is required and must be a non-empty string');
    }
  }

  if (!partial || data.date !== undefined) {
    const validDate =
      typeof data.date === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(data.date) &&
      !Number.isNaN(Date.parse(data.date)) &&
      new Date(data.date).toISOString().slice(0, 10) === data.date;

    if (!validDate) {
      errors.push('date must be a valid date in YYYY-MM-DD format');
    }
  }

  if (partial && !['description', 'amount', 'category', 'date'].some(field => data[field] !== undefined)) {
    errors.push('at least one supported field is required');
  }

  return errors;
}

module.exports = { validateExpense };
