const users = [];

exports.getAddUserHomeView = (req, res) => {
  res.render("add-user", {
    url: req.originalUrl,
    pageTitle: "Add User",
  });
};
exports.getUsersView = (req, res) => {
  //* using template engine to render a template html page for dynamic data
  res.render("users", {
    pageTitle: "Users",
    names: users,
    url: req.originalUrl,
  });
};

exports.PostAddUser = (req, res) => {
  const name = req.body.userName?.trim();
  if (name) users.push(name);
  res.redirect("/users");
};
