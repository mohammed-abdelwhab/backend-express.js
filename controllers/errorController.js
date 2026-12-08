const path = require("path");

const pathDir = require("../utils/path");
const errorFilePath = path.join(pathDir, "views", "error.html");

exports.getErrorView = (_, res) => {
  res.status(404).sendFile(errorFilePath);
};
