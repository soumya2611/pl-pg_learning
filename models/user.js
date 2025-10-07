const Sequelize = require("sequelize");
const sequelize = require("../util/database");

const user = sequelize.define("user", {
  id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  description: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  sort_order: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  status: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  parent_id: {
    type: Sequelize.INTEGER,

    allowNull: true,
  },
  order_name: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  order_price: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
});

module.exports = user;
