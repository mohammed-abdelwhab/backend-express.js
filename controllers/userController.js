const User = require("../models/userModel");

//** The methods from the user controller are promises so we need async/awit also here */

exports.getAddUserHomeView = (req, res) => {
  // .render() to render a template engine view
  res.render("add-user", {
    url: req.originalUrl,
    pageTitle: "Add User",
  });
};
exports.getUsersView = async (req, res) => {
  const users = await User.fetchAll();
  res.render("users", {
    pageTitle: "Users",
    users,
    url: req.originalUrl,
  });
};

exports.PostAddUser = async (req, res) => {
  const { userName, age } = req.body;
  const user = new User(userName.trim(), age);
  await user.add();

  res.redirect("/users");
};
