const Product = require("../models/productModel");

exports.getHome = async (req, res) => {
  const products = await Product.fetchAll();
  res.render("shop/start-page", {
    path: req.originalUrl,
    products,
    pageTitle: "Shop",
  });
};
exports.getProducts = async (req, res) => {
  const products = await Product.fetchAll();
  res.render("shop/products-list", {
    pageTitle: "products",
    products,
    path: req.originalUrl,
  });
};
exports.getProductDetails = async (req, res, next) => {
  const id = req.params.productId;
  const product = await Product.getProduct(id);
  //* --- a guard clause, if no product call next() so the 404 middleware handles this error -------*//
  if (!product) next();

  res.render("shop/product-details", {
    product,
    pageTitle: product.title,
    path: req.originalUrl,
  });
};
exports.getCart = (req, res) => {
  res.render("shop/cart", {
    path: req.originalUrl,
    pageTitle: "Cart",
  });
};
exports.getOrders = (req, res) => {
  res.render("shop/orders", {
    path: req.originalUrl,
    pageTitle: "Orders",
  });
};
