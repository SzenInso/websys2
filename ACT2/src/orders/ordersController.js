const orders = require('./orders');

function getAllOrders(req, res){
    let result =orders;
    if (req.query.status) {
        result = result.filter((orders) => orders.status == req.query.status)
    }
    if (req.query.strtAmount&&req.query.endAmount) {
        //     - by total amount (range like from 10 to 100)
        result = result.filter((orders) => orders.totalAmount >= req.query.strtAmount && orders.totalAmount<=req.query.endAmount)
    }
    res.send(result)
}

module.exports = {
    getAllOrders,
}