// Customers:
// - The server should be able to return all customers, and apply filters:
//     - by gender
//     - by age
//     - by date created (range like from July 1 to July 10)


const express = require('express');

const customersController = require('./customersController');
const router = express.Router();

router.get('/customers/', customersController.getAllCustomers);

module.exports = router;