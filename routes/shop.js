const express = require("express");

const shopController = require("../controllers/shopController");

const router = express.Router();

router.get("/", shopController.getHome);
router.get("/cart", shopController.getCart);
router.get("/products", shopController.getProducts);
//-- order matters: the dynamic route must come after the main route --//
router.get("/products/:productId", shopController.getProductDetails);
router.get("/orders", shopController.getOrders);

router.post("/cart", shopController.postAddToCart);
router.post("/cart/quantity", shopController.postModifyQuantity);
router.post("/cart-delete-item", shopController.postRemoveFromCart);
module.exports = router;
