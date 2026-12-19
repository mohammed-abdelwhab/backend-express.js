const fs = require("fs/promises");
const path = require("path");

const rootDir = require("../utils/path");
const writeData = require("../utils/writeData");

const filePath = path.join(rootDir, "data", "cart.json");

class Cart {
  fetchAll() {
    //TODO --- read cart file only(re-usable) {productId: "abc", qty:2}, an empty file returns empty array
  }
  getCart() {
    //TODO --- joins the productId with the id in the products data to compute the shape of the data
  }
  deleteCart() {}
  addProduct(prodId) {}
  removeProduct(prodId) {}
  changeQuantity(prodId, value) {}
}

module.exports = Cart;
