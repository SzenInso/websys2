const express = require('express');

const productsController = require('./productsController');
const router = express.Router();

router.get('/products/', productsController.getAllProducts);

module.exports = router;