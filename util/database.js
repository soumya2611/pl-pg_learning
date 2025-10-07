const Sequelize = require('sequelize'); // class function
const sequelize = new Sequelize("learning", "postgres", "system", {
    dialect: "postgres",
    host: "localhost"
});

module.exports = sequelize;