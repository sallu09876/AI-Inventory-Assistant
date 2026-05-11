const express = require('express');
const {
  getProducts,
  getCategories,
  getSummary
} = require('../controllers/inventory.controller');

const router = express.Router();

router.get('/products', getProducts);
router.get('/categories', getCategories);
router.get('/summary', getSummary);

module.exports = router;
