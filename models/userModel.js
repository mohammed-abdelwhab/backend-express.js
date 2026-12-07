const fs = require("fs/promises");
const path = require("path");

const rootDir = require("../utils/path");

const filePath = path.join(rootDir, "data", "users.json");

//* for reading and writing data from a file we'll use the async approach from the "fs/promises" module :
//     In Event loop, microtasks (promises) are executed first so this
//         approach is easier than max's solution of passing another cb
// -> syntax: await fs.readFile("path", "encoding-code");
// -> syntax: await fs.writeFile("path", data_in_JSON , "encoding-code");

class User {
  #name;
  #age;
  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }

  static async fetchAll() {
    try {
      const data = await fs.readFile(filePath, "utf8");
      return JSON.parse(data);
    } catch (error) {
      // if the file isn't created yet, return an empty array
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  //TODO: to add new data we do in order --> fetch all in a local variable --> push the new one to the exising --> write the new data in the file
  async addUser(userObj) {
    // 1. get the data:
    const currData = await this.fetchAll();
    // 2. push the new data
    currData.push(userObj);
    // 3. writing to the file system:
    await fs.writeFile(filePath, JSON.stringify(currData, _, 2), "utf8");
  }
}

module.exports = User;
