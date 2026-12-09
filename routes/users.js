const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

//! NOTE:
//  The routes are filtered in the .use() middleware in the app file so i don't need to explicitly write the full route name

// 1. "/users" list route
router.get("/", userController.getUsersView);

// 2. route for handling submissions only => /users/add
router.post("/add", userController.PostAddUser);

module.exports = router;
