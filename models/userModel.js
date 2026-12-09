const fs = require("fs/promises");
const path = require("path");

const rootDir = require("../utils/path");

const filePath = path.join(rootDir, "data", "users.json");

//* for reading and writing data from a file we'll use the async approach from the "fs/promises" module to avoid callback hell  :
//     Async/Await avoid nested callbacks  so this
//         approach is easier than max's solution of passing another cb
// -> syntax: await fs.readFile("path", "encoding-code");
// -> syntax: await fs.writeFile("path", data_in_JSON , "encoding-code");

class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  //This function is called on the class User directly--> User.fetchAll()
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
  async add() {
    const users = await User.fetchAll();
    users.push(this); // this = the object created instance --> const user1 = new User("ahmed",12) --> {name:"ahmed", age:12}
    await fs.writeFile(filePath, JSON.stringify(users, null, 2), "utf8");
  }
}

module.exports = User;
