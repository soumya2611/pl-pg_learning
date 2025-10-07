const Sequelize = require("sequelize");

//Create  a instance
const sequelize = new Sequelize({
  database: "learning",
  username: "postgres",
  password: "system",
  host: "localhost",
  dialect: "postgres",
});
// connecting the database

sequelize
  .authenticate()
  .then(() => {
    console.log("connected with db");
  })
  .catch((err) => console.error("unable to connect", err));

// creating a Model

const User = sequelize.define("Customer", {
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
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
});
// synchroize the model with the db;
sequelize
  .sync()
  .then(() => {
    console.log("db sync");
  })
  .catch((err) => {
    console.log("error in db sync", err);
  });

User.create({
  name: "asis",
  description: "hello asis",
  sort_order: 1,
  status: "ok",
})
  .then((user) => {
    console.log("new user created..", user.toJSON());
  })
  .catch((err) => {
    console.log("Error creating user:", err);
  });
