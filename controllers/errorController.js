const path = require("path");

exports.getErrorView = (req, res) => {
  res
    .status(404)
    .render("404", { pageTitle: "Page Not Found", path: req.originalUrl });
};
