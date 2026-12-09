const Product = require("../models/productModel");

//** The methods from the user controller are promises so we need async/awit also here */

exports.getAddProduct = (req, res) => {
  // .render() to render a template engine view
  res.render("admin/add-product", {
    url: req.originalUrl,
    pageTitle: "Add Product",
  });
};
exports.getAdminProducts = async (req, res) => {
  const products = await Product.fetchAll();
  res.render("admin/products", {
    pageTitle: "Admin products",
    products,
    url: req.originalUrl,
  });
};

exports.postAddProduct = async (req, res) => {
  const { productName, price } = req.body;
  const product = new Product(productName.trim(), price);
  await product.add();

  res.redirect("/admin/products");
};
