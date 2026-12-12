const Product = require("../models/productModel");

//** The methods from the user controller are promises so we need async/awit also here */

exports.getAddProduct = (req, res) => {
  // .render() to render a template engine view
  res.render("admin/add-product", {
    path: req.originalUrl,
    pageTitle: "Add Product",
  });
};
exports.getAdminProducts = async (req, res) => {
  const products = await Product.fetchAll();
  res.render("admin/products", {
    pageTitle: "Admin products",
    products,
    path: req.originalUrl,
  });
};

exports.postAddProduct = async (req, res) => {
  const { title, price, description, imageUrl } = req.body;

  const product = new Product(title.trim(), price, description, imageUrl);

  await product.add();

  res.redirect("/admin/products");
};

exports.postDeleteProduct = async (req, res) => {
  const id = req.body.productId;
  await Product.deleteProduct(id);
  res.redirect("/admin/products");
};
