const express = require('express');

const ordersController = require('./ordersController');
const router = express.Router();

router.get('/orders/', ordersController.getAllOrders);

module.exports = router;