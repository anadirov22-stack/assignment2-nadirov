const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');

const router = express.Router();

router.route('/')
  .get(controller.getAll)
  .post(validate(false), controller.create)
  .all((req, res) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  });

router.route('/:id')
  .get(controller.getOne)
  .put(validate(false), controller.replace)
  .patch(validate(true), controller.patch)
  .delete(controller.remove)
  .all((req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  });

module.exports = router;
