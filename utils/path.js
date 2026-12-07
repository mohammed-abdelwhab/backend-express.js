// Preparing the path so not each time add the "__dirname", "../" at the beginning of each path we want to import

const path = require("path");

module.exports = path.dirname(require.main.filename);
