const express = require("express");

const  {getAllCustomer , addCustomer , updateCustomer, deleteCustomer,  }  = require("../controller/customerController");
const { getAllOrder, addNewOrder, addOrder } = require("../controller/orderController");
const { addUser, getUser, updateUser, addCategory, addSubCategory, getCategories, getSubCategories, updateCategories, updateSubCategories, deleteCategories, deleteSubCategories, getPaginatedValue, fileUploadTest, multiFileUpload } = require("../controller/userController");

const router = express.Router();

router.get("/", getAllCustomer);
router.post("/addCustomer", addCustomer);
router.put("/update", updateCustomer);
router.delete('/delte', deleteCustomer);
router.get('/orders', getAllOrder)
router.post('/orders/:id',addOrder)

router.post("/addcategory", addCategory);
router.post("/addsubcategory", addSubCategory);
router.get("/getcategory", getCategories);
router.get("/getsubcategory", getSubCategories);
router.put("/updatecategory/:id",updateCategories)
router.put("/updatesubcategory/:id",updateSubCategories)
router.delete("/category/:id",deleteCategories)
router.delete("/subcategory/:id", deleteSubCategories);
router.get('/paginated',getPaginatedValue)
router.post("/upload", fileUploadTest);
router.post("/uploadd", multiFileUpload);


 
router.get("/user", getUser);
router.put("/user/:id",updateUser)



module.exports = router;
