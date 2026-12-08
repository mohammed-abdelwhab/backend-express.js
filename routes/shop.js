const express = require("express");

// handling home route "/" by sending it's html page
const router = express.Router();
router.get("/", (req, res) => {
  res.render("shop/start-page", {
    url: req.originalUrl,
    pageTitle: "Add User",
  });
});

module.exports = router;
