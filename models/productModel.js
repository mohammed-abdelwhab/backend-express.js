const fs = require("fs/promises");
const path = require("path");
const { randomUUID } = require("crypto"); // for generating uuid custom id

const rootDir = require("../utils/path");

const filePath = path.join(rootDir, "data", "products.json");

// A helper function to write the data in a json file
async function writeData(data) {
  //* Validation: check if /data folder doesn't exist --> create it first before writing data:
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

//* for reading and writing data from a file we'll use the async approach from the "fs/promises" module to avoid callback hell  :
//     Async/Await avoid nested callbacks  so this
//         approach is easier than max's solution of passing another cb
// -> syntax: await fs.readFile("path", "encoding-code");
// -> syntax: await fs.writeFile("path", data_in_JSON , "encoding-code");

class Product {
  constructor(title, price, description, imageUrl) {
    this.id = randomUUID();
    this.title = title;
    this.price = price;
    this.description = description;
    this.imageUrl = imageUrl;
  }

  //This function is called on the class User directly--> User.fetchAll()
  static async fetchAll() {
    try {
      const data = await fs.readFile(filePath, "utf8");
      return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
      if (error.code === "ENOENT") return []; // file not created yet
      throw error; // anything else is a real problem
    }
  }

  static async getProduct(id) {
    //TODO --- fetch all, then find the product ---//
    const products = await Product.fetchAll();
    return products.find((prod) => prod.id === id);
  }

  async add() {
    //TODO --- fetch all, push, write in file --- /
    const products = await Product.fetchAll();
    // this = the object created instance --> const product1 = new Product("pen",12,"hi quality","pen.img.com")
    products.push(this);
    await writeData(products);
  }

  static async deleteProduct(id) {
    //TODO --- fetch all, filter, update the file ---//
    const products = await Product.fetchAll();
    const filteredProducts = products.filter((prod) => prod.id !== id);
    await writeData(filteredProducts);
  }

  static async updateProduct(id, newObj) {
    //TODO -- fetch all, find the required product obj's index, override with new data, update the file ---//
    const products = await Product.fetchAll();
    const prodIndex = products.findIndex((curr) => curr.id === id);

    if (prodIndex === -1) return false; // not found, so no update
    products[prodIndex] = { ...newObj, id };
    await writeData(products);
    return true;
  }
}

module.exports = Product;
