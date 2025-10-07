const sequelize = require("./util/database");
const router = require('./view/routes')
const express = require('express');
const upload = require('express-fileupload')
const errorHandler = require('./middleware/errorHandler')
const app = express();
app.use(express.json());
app.use(upload());
app.use(errorHandler);
app.use(router);

// const Customer = require("./models/customer");
const Order = require("./models/order");
const User = require("./models/user")


// one to many relation 
// Customer.hasMany(Order);
User.hasMany(Order, { foreignKey: 'parent_id' });
Order.belongsTo(User,{foreignKey:'parent_id'})

let customerId = null;

// sequelize
//   //   .sync()
//   .sync({ force: true })
//   .then((result) => {
//     return Customer.create({ name: "anish dash", email: "ansis@gmail.com" });
//   })
//     .then((customer) => {
//         customerId = customer.id;
//     console.log("new customer added", customer);
//     return customer.createOrder({ total: 150 });
//   })
//   .then((order) => {
//       console.log("new order", order);
//      return Order.findAll({where :customerId});
//   }).then(orders => console.log('all the orders are',orders))
//   .catch((err) => {
//     console.log(err);
//   });


async function createCustomerAndOrder() {
    try {
      await sequelize.sync(); //{force:true}
      //creating user
      // await User.create({
      //   name: "Soumya",
      //   description: "Test user",
      //   sort_order: 1,
      //   status: "active",
      //   parent_id: 100,
      // });

      //creating customer:
      // const customer = await Customer.create({ name: "asis das", email: "asis@gmail.com" });

      // console.log('new customer added', customer)

      // const order = await customer.createOrder({ total: 250 });

      // console.log('new order', order)

      // const orders = await Order.findAll({ where: { customerId: customer.id } })
      // console.log('all orders are',orders)
    } 
    catch(err) {
    console.log(err)    
 }   
}
createCustomerAndOrder()

const PORT = 8000;
app.listen(PORT, () => {
    console.log('running')
})