const express = require('express');
const requestId = require('./middleware/requestid');
const logger = require('./middleware/logger');
const expensesRouter = require('./routes/expenses.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const methodNotAllowed = require('./middleware/methodNotAllowed');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
  .get((req, res) => {
    res.json({
      message: 'Expenses API',
      student: 'Ali Nadirov',
      group: 'SE-2535',
      variant: 9,
      resource: 'Expenses',
      endpoints: [
        'GET /api/expenses',
        'GET /api/expenses/:id',
        'POST /api/expenses',
        'PUT /api/expenses/:id',
        'PATCH /api/expenses/:id',
        'DELETE /api/expenses/:id'
      ]
    });
  })
  .all(methodNotAllowed('GET, HEAD'));

app.use('/api/expenses', expensesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
