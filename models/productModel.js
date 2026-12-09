const fs = require("fs/promises");
const path = require("path");
const { randomUUID } = require("crypto"); // for generating uuid custom id

const rootDir = require("../utils/path");

const filePath = path.join(rootDir, "data", "products.json");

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

  //TODO: to add new data we do in order --> fetch all in a local variable --> push the new one to the exising --> write the new data in the file
  async add() {
    const products = await Product.fetchAll();
    products.push(this); // this = the object created instance --> const product1 = new Product("pen",12,"hi quality","pen.img.com")

    //* Validation: check if /data folder doesn't exist --> create it first before writing data:
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(products, null, 2), "utf8");
  }
}

module.exports = Product;
