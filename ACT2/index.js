const express = require('express');
const app = express();

const ordersRoutes = require('./src/orders/ordersRoutes');
const customersRoutes = require('./src/customers/customersRoutes');
const productsRoutes = require('./src/products/productsRoutes');

app.use(ordersRoutes);
app.use(customersRoutes);
app.use(productsRoutes);

app.listen(3000, () => {
    console.log('Server has started on http://localhost: 3000')
});