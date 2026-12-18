const Product = require("../models/productModel");

exports.getHome = async (req, res, next) => {
  try {
    const products = await Product.fetchAll();
    res.render("shop/start-page", {
      path: req.originalUrl,
      products,
      pageTitle: "Shop",
    });
  } catch (err) {
    next(err);
  }
};
exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.fetchAll();
    res.render("shop/products-list", {
      pageTitle: "products",
      products,
      path: req.originalUrl,
    });
  } catch (err) {
    next(err);
  }
};
exports.getProductDetails = async (req, res, next) => {
  try {
    const id = req.params.productId;
    const product = await Product.getProduct(id);

    if (!product) return next();

    res.render("shop/product-details", {
      product,
      pageTitle: product.title,
      path: req.originalUrl,
    });
  } catch (err) {
    next(err);
  }
};
exports.getCart = (req, res, next) => {
  res.render("shop/cart", {
    path: req.originalUrl,
    pageTitle: "Cart",
  });
};
exports.getOrders = (req, res, next) => {
  res.render("shop/orders", {
    path: req.originalUrl,
    pageTitle: "Orders",
  });
};
