const path = require("path");
const fs = require("fs/promises");

// A helper function to write the data in a json file
//* Validation: check if /data folder doesn't exist --> create it first before writing data:

async function writeData(data, filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

module.exports = writeData;
