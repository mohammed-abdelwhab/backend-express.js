const Product = require("../models/productModel");
const Cart = require("../models/cartModel");

// helper function for validating the req.body data:
// --> read values, validate them, return the data object
function readProduct(body) {
  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();
  const imageUrl = String(body.imageUrl ?? "").trim();
  const price = Number(body.price);

  const isValid =
    title && description && imageUrl && Number.isFinite(price) && price > 0;

  return isValid ? { title, price, description, imageUrl } : null;
}

// ---------- get req controllers ----------//
exports.getAddProduct = (req, res) => {
  // .render() to render a template engine view
  res.render("admin/add-product", {
    path: req.originalUrl,
    pageTitle: "Add Product",
  });
};
exports.getAdminProducts = async (req, res, next) => {
  try {
    const products = await Product.fetchAll();
    res.render("admin/products", {
      pageTitle: "Admin products",
      products,
      path: req.originalUrl,
    });
  } catch (err) {
    next(err);
  }
};
exports.getEditProduct = async (req, res, next) => {
  try {
    const id = req.params.productId;
    const product = await Product.getProduct(id);

    //*if no product call next() so the 404 middleware handles this error*//
    if (!product) return next();

    res.render("admin/edit-product", {
      pageTitle: "Edit product",
      product,
    });
  } catch (err) {
    next(err);
  }
};

// ---------- post req controllers ----------//

exports.postAddProduct = async (req, res, next) => {
  try {
    const data = readProduct(req.body);

    if (!data) return res.status(422).send("Invalid input");

    const { title, price, description, imageUrl } = data;
    // the constructor function needs those 4 inputs:
    const product = new Product(title, price, description, imageUrl);
    await product.add();
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
};
exports.postDeleteProduct = async (req, res, next) => {
  try {
    const id = req.body.productId;
    await Product.deleteProduct(id);
    await Cart.removeProduct(id);
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
};
exports.postUpdateProduct = async (req, res, next) => {
  try {
    const { id } = req.body;
    const data = readProduct(req.body);

    if (!data) return res.status(422).send("Invalid input");

    const isUpdated = await Product.updateProduct(id, data);
    if (!isUpdated) return next();
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
};
