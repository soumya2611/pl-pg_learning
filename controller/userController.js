const sequelize = require("../util/database");
const User = require("../models/user");
const path = require("path");
const fs = require("fs");
const errorHandler =require ('../middleware/errorHandler')
// const upload = require('../uploads')
const { Sequelize } = require("sequelize");
const addCategory = async (req, res) => {
  const { name, description, status } = req.body;
  const parent_id = 0;
  // console.log(req.body);
  try {
    const lastUser = await User.findOne({ order: [["sort_order", "DESC"]] });
    const sort_order = lastUser ? lastUser.sort_order + 1 : 1;

    await sequelize.query(
      `
        INSERT INTO "users" (name , description ,status,sort_order,parent_id,"createdAt","updatedAt") VALUES (:name , :description,:status,:sort_order,:parent_id,NOW(),NOW())`,
      {
        replacements: { name, description, status, sort_order, parent_id },
        type: sequelize.QueryTypes.INSERT,
      }
    );
    return res.status(201).json({
      success: true,
      message: "new User added...",
    });
  } catch (error) {
    // console.log(error);
  }
};

const addSubCategory = async (req, res) => {
  const { parent_id, name, description, status, order_name, order_price } =
    req.body;
  try {
    const lastUser = await User.findOne({ order: [["sort_order", "DESC"]] });
    const sort_order = lastUser ? lastUser.sort_order + 1 : 1;

    await sequelize.query(
      `   INSERT INTO "users" (parent_id, name, description, sort_order, status, order_name, order_price ,"createdAt","updatedAt") VALUES (:parent_id, :name, :description, :sort_order, :status, :order_name, :order_price,NOW() ,NOW() )`,
      {
        replacements: {
          parent_id,
          name,
          description,
          sort_order,
          status,
          order_name,
          order_price,
        },
        type: Sequelize.QueryTypes.INSERT,
      }
    );
    return res
      .status(201)
      .json({ success: true, message: "New SubCategory Added" });
  } catch (error) {
    // console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await sequelize.query(
      `
        SELECT id,name,description,sort_order,status from "users" where parent_id =0 ORDER BY sort_order ASC
            `,
      {
        type: sequelize.QueryTypes.SELECT,
      }
    );
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    // console.log(error);
  }
};
const getSubCategories = async (req, res) => {
  try {
    const categories = await sequelize.query(
      `
        SELECT id,name,description,sort_order,status,parent_id from "users" where parent_id !=0 ORDER BY sort_order ASC
            `,
      {
        type: sequelize.QueryTypes.SELECT,
      }
    );
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    // console.log(error);
  }
};

const updateCategories = async (req, res) => {
  const { name, description, status } = req.body;
  const id = req.params.id;

  try {
    await sequelize.query(
      `
        UPDATE "users" 
        SET  name =:name ,description =:description , status =:status,"updatedAt" =NOW() WHERE id =:id
        `,
      {
        replacements: { name, description, status, id },
        type: sequelize.QueryTypes.UPDATE,
      }
    );
    return res.status(200).json({ success: true, message: "updated chnages" });
  } catch (error) {
    // console.log(error);
    res
      .status(500)
      .json({ success: false, message: "internal Server Error", error });
  }
};

const updateSubCategories = async (req, res) => {
  const { name, description, status, order_name, order_price } = req.body;
  const id = req.params.id;

  try {
    await sequelize.query(
      `UPDATE "users"
            SET  name =:name , description =:description ,status=:status,order_name=:order_name , order_price =order_price  ,"updatedAt"= NOW() WHERE id =:id`,
      {
        replacements: {
          name,
          description,
          status,
          order_name,
          order_price,
          id,
        },
        type: sequelize.QueryTypes.UPDATE,
      }
    );
    return res.status(200).json({ success: true, message: "updated chnages" });
  } catch (error) {
    // console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

const deleteCategories = async (req, res) => {
  const id = req.params.id;
  try {
    const category = await sequelize.query(
      `SELECT * FROM "users" WHERE id = :id`,
      {
        replacements: { id },
        type: sequelize.QueryTypes.SELECT,
      }
    );

    if (category.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Category with id ${id} not found`,
      });
    }
    await sequelize.query(
      `
        DELETE FROM "users"
        WHERE id=:id 
        `,
      {
        replacements: {
          id,
        },
        type: sequelize.QueryTypes.DELETE,
      }
    );
    await sequelize.query(
      `
        DELETE FROM "users"
        WHERE parent_id=:id 
        `,
      {
        replacements: {
          id,
        },
        type: sequelize.QueryTypes.DELETE,
      }
    );
    return res
      .status(200)
      .json({ success: true, message: "Successfully deleted" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const deleteSubCategories = async (req, res) => {
  const id = req.params.id;

  try {
    const category = await sequelize.query(
      `SELECT * FROM "users" WHERE id = :id`,
      {
        replacements: { id },
        type: sequelize.QueryTypes.SELECT,
      }
    );

    if (category.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Category with id ${id} not found`,
      });
    }

    await sequelize.query(
      `  DELETE FROM "users" WHERE id=:id
       `,
      {
        replacements: { id },
        type: sequelize.QueryTypes.DELETE,
      }
    );
    return res
      .status(200)
      .json({ success: true, message: "subcategory deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getPaginatedValue = async (req, res) => {
  try {
    let { page, limit } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 4;

    const offset = (page - 1) * limit;

    const [countResult] = await sequelize.query(
      ` SELECT COUNT (*) as total FROM "users"`
    );
    ///////COUNTED THE TOTAL PAGES
    const total = parseInt(countResult[0].total);

    const rows = await sequelize.query(
      ` 
            SELECT * FROM "users" ORDER BY id ASC LIMIT :limit OFFSET :offset
        `,
      {
        replacements: { limit, offset },
        type: sequelize.QueryTypes.SELECT,
      }
    );
    // console.log(rows);
    return res.status(200).json({
      succcess: true,
      page,
      limit,
      TotalNumbersOfRows: total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });
  } catch (error) {
    // console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal SErver Error..." });
  }
};

const getUser = async (req, res) => {
  try {
    const [results] = await sequelize.query(`SELECT * FROM "users"`, {
      type: sequelize.QueryTypes.SELECT,
    });
    res.status(200).json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ message: "InterNal Server Error" });
  }
};

const updateUser = async (req, res) => {
  try {
    const parent_id = req.params.id;
    const { name, description, sort_order, status } = req.body;

    await sequelize.query(
      `     UPDATE "users"
            SET
            name =:name ,
            description =:description,
            sort_order =:sort_order ,
            status =:status,
            "updatedAt" = NOW()
            WHERE parent_id =:parent_id
            `,
      {
        replacements: { name, description, sort_order, status, parent_id },
        type: sequelize.QueryTypes.UPDATE,
      }
    );
    return res.status(200).json({ success: true, message: "updated chnages" });
  } catch (error) {
    // console.log(error);
    res
      .status(500)
      .json({ success: false, message: "internal Server Error", error });
  }
};

const fileUploadTest = async (req, res) => {
  const file = req.files.image;
  //  console.log(file)
  if (!file) {
    console.log("not recieved..");
  }
  const fileName = file.name;
  // console.log('fileName', file.name);
  console.log('path', __dirname)
  
  const uploadFile = path.join(__dirname, "../uploads");
  if (!fs.existsSync(uploadFile)) {
    fs.mkdirSync(uploadFile, { recursive: true });
  }
  const date = new Date();
  const formatDate = `${date.getDate()}_${date.getMonth()}_${date.getUTCFullYear()}`
  // console.log(formatDate)
  const filePath = path.join(uploadFile, formatDate+"_"+fileName);
  // console.log(filePath)
  file.mv(filePath, function(err){
    if (err) {
      console.log("error", err);
      return res.status(500).json("error", err);
    }
    return res.status(200).json("File Uploaded");
  });
};

const multiFileUpload = (req, res) => {
  const file = Object.values(req.files).flat() // 
 
  try {
      const uploadDirectory = path.join(__dirname, "../new-uploads");
      if (!fs.existsSync(uploadDirectory)) {
        fs.mkdirSync(uploadDirectory);
      }
    file.forEach((f) => {
      const fileName = Date.now() + "_" + f.name;
      const filePath = path.join(uploadDirectory,fileName)
        f.mv(filePath, (err) => {
          if (err) {
           console.log("error in uploading", err);
          }
        });
      });
    return res.status(200).json({success:true , message:'File Uploaded Successfully'})
  } catch (error) {
  console.log("error in uploading")
    return res.status(500).json({success:false , message:'Internal Server Error...'})
  }
}

module.exports = {
  addCategory,
  getUser,
  updateUser,
  addSubCategory,
  getCategories,
  getSubCategories,
  updateCategories,
  updateSubCategories,
  deleteCategories,
  deleteSubCategories,
  getPaginatedValue,
  fileUploadTest,
  multiFileUpload,
};
