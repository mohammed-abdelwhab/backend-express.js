const Product = require("../models/productModel");

exports.getHome = (req, res) => {
  res.render("shop/start-page", {
    url: req.originalUrl,
    pageTitle: "Add User",
  });
};
exports.getProducts = async (req, res) => {
  const products = await Product.fetchAll();
  res.render("shop/products-list", {
    pageTitle: "products",
    products,
    url: req.originalUrl,
  });
};
exports.getCart = (req, res) => {
  res.render("shop/cart", {
    url: req.originalUrl,
    pageTitle: "Cart",
  });
};
exports.getCheckout = (req, res) => {
  res.render("shop/checkout", {
    url: req.originalUrl,
    pageTitle: "Checkout",
  });
};
