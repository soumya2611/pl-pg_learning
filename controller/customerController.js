const Customer = require("../models/customer");
const sequelize = require("../util/database");
const getAllCustomer = async (req, res) => {
  try {
    //    const customers = await Customer.findAll();
          const [results, metadata] = await sequelize.query(
            "SELECT * from customers"
      );
      return res.status(200).json({results , metadata})
    // if (customers.length === 0) {
    //   return res.status(200).json({ message: "no data found" });
    // } else {
    //   return res.status(200).json({
    //     message: "success",
    //     customers,
    //   });
    // }
  } catch (error) {
    // console.log(error);
  }
};

const addCustomer = async (req, res) => {
  const { name, email } = req.body;
  // console.log("name ", name);
  try {
    const isCustomer = await Customer.findOne({
      where: { email: email },
    });

    if (isCustomer) {
      return res.status(400).json({
        success: false,
        message: "email already present",
      });
    }

    await Customer.create(req.body);
    return res.status(201).json({
      success: true,
      message: "New Customer Added ",
    });
  } catch (error) {
    // console.log(error);
  }
};

const updateCustomer = async (req, res) => {
  try {
      const { name, email } = req.body;
      // console.log(name)

      const isCustomer = await Customer.findOne({ where: { email: email } });
      
      if (!isCustomer) {
          return res.status(400).json({success:false , message:"No email Found "})
      }

      const updatedCustomer = await Customer.update(req.body,{where :{email}})
      return res.status(200).json({message:true , updatedCustomer  })

  } catch (error) {
    // console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};

const deleteCustomer = async (req, res) => {
    const { email } = req.body;
    const checkIsCustomer = await Customer.findOne({ where: { email: email } });
    if (!checkIsCustomer) {
        return res.status(400).json({ success: false, message: 'Not A valid email id' });
    }
    await Customer.destroy({ where: { email } });
    return res.status(200).json({success:true , message:'deleted successfully'})
}

module.exports = { getAllCustomer, addCustomer, updateCustomer,deleteCustomer };
