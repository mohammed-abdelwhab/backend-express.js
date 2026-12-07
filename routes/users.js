const express = require("express");

const router = express.Router();

const users = [];

//! NOTE:
//  The routes are filtered in the .use() middleware in the app file so i don't need to explicitly write the full route name

// 1. main route ==> "/users"
router.get("/", (req, res) => {
  //* using template engine to render a template html page for dynamic data
  res.render("users", {
    pageTitle: "Users",
    names: users,
    url: req.originalUrl,
  });
});

// 2. route for handling submissions only => /users/add
router.post("/add", (req, res) => {
  const name = req.body.userName?.trim();
  if (name) users.push(name);
  res.redirect("/users");
});

module.exports = router;
