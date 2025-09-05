// Customers:
// - The server should be able to return all customers, and apply filters:
//     - by gender
//     - by age
//     - by date created (range like from July 1 to July 10)

const customers = require('./customers');

function getAllCustomers(req, res){
    let result = customers;

    if (req.query.gender) {
        result = result.filter((customers) => req.query.gender.toLowerCase() === customers.gender.toLowerCase())
    }
    if (req.query.age) {
        result = result.filter((customer) => {
            let today = new Date();
            let bDay = new Date(customer.birthday);
            let milliAge = today - bDay;
            let age = parseInt(milliAge / 31556952000)
            return req.query.age == age
        })
    }
    if (req.query.startDate && req.query.endDate) {
        let startDate = new Date(req.query.startDate); 
        let endDate = new Date(req.query.endDate);

        result = result.filter((customer) => {
            let createdAt = new Date(customer.createdAt); 
            return createdAt >= startDate && createdAt <= endDate;
        });
    }

    res.send(result)
}

module.exports = {
    getAllCustomers
}