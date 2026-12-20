const express = require("express");

const router = express.Router();

const adminController = require("../controllers/adminController");

//! NOTE:
//The routes are filtered in the .use() middleware in the app file so i don't need to explicitly write the full route name -> all start with /admin

router.get("/products", adminController.getAdminProducts);

router.get("/add-product", adminController.getAddProduct);

router.post("/add-product", adminController.postAddProduct);

router.post("/delete-product", adminController.postDeleteProduct);

router.post("/edit-product", adminController.postUpdateProduct);

router.get("/edit-product/:productId", adminController.getEditProduct);

module.exports = router;
