// Products:
// - The server should be able to return all products, and apply filters:
//     - by name (e.g. "fan" should return both "Fan" and "Electric Fan" products)
//     - by description (e.g. same as name, it should support partial matching)
//     - price (only range of prices like from 10,000 to 20,000)
//     - stock (only range of stock like from 10 to 90)

const products = require('./products');

function getAllProducts(req, res){
    let result = products;

    if (req.query.name) {
        result = result.filter((product) => product.name.toLowerCase().includes(req.query.name.toLowerCase())
        );
    }
    if (req.query.description) {
        result = result.filter((product) => product.description.toLowerCase().includes(req.query.description.toLowerCase())
        );
    }
    if (req.query.strtPrice && req.query.endPrice) {
        result = result.filter((products) => products.price >= req.query.strtPrice && products.price <= req.query.endPrice)
    }
    if (req.query.strtStock && req.query.endStock) {
        result = result.filter((products) => products.stock >= req.query.strtStock && products.stock <= req.query.endStock)
    }
    res.send(result)
}

module.exports = {
    getAllProducts
}