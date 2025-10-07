const Order = require("../models/order");
const User = require("../models/user");
const sequelize = require("../util/database");
const getAllOrder = async (req, res) => {
  try {
    const allOrders = await Order.findAll();
    return res
      .status(200)
      .json({ success: true, message: "all orders", allOrders });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};
const addNewOrder = async (req, res) => {
  const { total } = req.body;
  console.log(total)
  const parent_id = req.params.id;

  try {
    await sequelize.query(
      `  INSERT INTO "orders" (total , parent_id , "createdAt" ,"updatedAt") VALUES (:total, :parent_id,NOW(),NOW())`, {
      replacements: { total, parent_id },
      type: sequelize.QueryTypes.INSERT,
    }
    );
    return res.status(201).json({success:true , message:"Order Added Successfully"})
  } catch (error) {
    return res.status(500).json({success:false , message:'internale server error'})
  }
}


const addOrder = async (req, res) => {
  const userId = req.params.id; // parent_id
  const { name,description,order_name,order_price, } = req.body;

  try {
    // Find the user instance
    const user = await User.findByPk(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Create order using the association
    const order = await user.createOrder({ total,order_name,order_price });
    // ✅ parent_id is automatically set by Sequelize

    return res.status(201).json({
      success: true,
      message: "Order added successfully",
      order,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ success: false, message: "Something went wrong" });
  }
};



module.exports = { getAllOrder, addNewOrder, addOrder };
