const Product = require("../models/productModel");
const Cart = require("../models/cartModel");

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
exports.getCart = async (req, res, next) => {
  try {
    const cart = await Cart.getCart();
    res.render("shop/cart", {
      path: req.originalUrl,
      pageTitle: "Cart",
      cart,
    });
  } catch (err) {
    next(err);
  }
};
exports.getOrders = (req, res) => {
  res.render("shop/orders", {
    path: req.originalUrl,
    pageTitle: "Orders",
  });
};

// ---------- post requests ---------- //
exports.postAddToCart = async (req, res, next) => {
  try {
    const id = req.body.productId;
    // check first if the product exist and isn't deleted by admin
    const prod = await Product.getProduct(id);
    if (!prod) return next();

    await Cart.addProduct(id);
    res.redirect("/cart");
  } catch (err) {
    next(err);
  }
};

exports.postModifyQuantity = async (req, res, next) => {
  try {
    const productId = req.body.productId;
    const delta = Number(req.body.delta);

    if (delta !== 1 && delta !== -1)
      return res.status(422).send("Invalid input");

    const isModified = await Cart.changeQuantity(productId, delta);
    if (!isModified) return next();

    res.redirect("/cart");
  } catch (err) {
    next(err);
  }
};

exports.postRemoveFromCart = async (req, res, next) => {
  try {
    const id = req.body.productId;
    await Cart.removeProduct(id);

    res.redirect("/cart");
  } catch (err) {
    next(err);
  }
};
