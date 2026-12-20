const fs = require("fs/promises");
const path = require("path");

const rootDir = require("../utils/path");
const writeData = require("../utils/writeData");
const Product = require("./productModel");

const filePath = path.join(rootDir, "data", "cart.json");

// The shape of the json data is {productId:"abc", qty: 3}
// --- The full cart will be computed from this ref info ---//

class Cart {
  static async fetchAll() {
    try {
      const data = await fs.readFile(filePath, "utf8");
      return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
      if (error.code === "ENOENT") return []; // file not created yet
      throw error;
    }
  }

  static async getCart() {
    //TODO 1) get both the cart.json and products.json data
    //TODO 2) join --> match the id in the cart.json with the id in products.json
    //TODO 3) compute the new full object that is returned from this method

    const cartData = await Cart.fetchAll();
    const productsData = await Product.fetchAll();

    const cart = cartData
      .map((item) => {
        let productItem = productsData.find(
          (prod) => prod.id === item.productId,
        );
        if (!productItem) return null; // if a product was deleted for any reason while ordering , return null here and then i'll filter it
        return {
          ...productItem,
          quantity: item.qty,
          total:
            Math.round(Number(productItem.price) * Number(item.qty) * 100) /
            100,
        };
      })
      .filter((curr) => curr !== null);

    return cart;
  }

  static async addProduct(productId, qty = 1) {
    const cartData = await this.fetchAll();
    // if already exist: don't add
    if (cartData.findIndex((curr) => curr.productId === productId) !== -1)
      return;

    cartData.push({ productId, qty });
    await writeData(cartData, filePath);
  }

  static async changeQuantity(prodId, deltaValue) {
    const cartData = await this.fetchAll();
    const productIndex = cartData.findIndex(
      (prod) => prod.productId === prodId,
    );

    if (productIndex === -1) return false;

    const result = cartData[productIndex].qty + Number(deltaValue);
    cartData[productIndex].qty =
      result > 0 ? result : cartData[productIndex].qty;

    await writeData(cartData, filePath);
    return true;
  }
  static async removeProduct(prodId) {
    const cartData = await this.fetchAll();
    const filteredData = cartData.filter((curr) => curr.productId !== prodId);
    await writeData(filteredData, filePath);
  }
}

module.exports = Cart;
