//* Core Modules of node :
const express = require("express");
const path = require("path");

//* body-parser package:
const bodyParser = require("body-parser");

//* My exports :
const shopRoutes = require("./routes/shop");
const adminRoutes = require("./routes/admin");
const errorController = require("./controllers/errorController");

const app = express();

//* Setting up the template engine rules --> ejs
app.set("view engine", "ejs");
app.set("views", "views");

// A logger middleware to log the method and the url for each request while using the app: (just for testing)
app.use((req, _, next) => {
  console.log(req.method, req.url);
  next();
});

// TODO 1. Serving static html files with there .css or .js files automatically:
app.use(express.static(path.join(__dirname, "public")));

// TODO 2. Applying middleware for parsing input data from the users form:
app.use(bodyParser.urlencoded({ extended: false }));

// TODO 3.Applying the middleware routes
app.use(shopRoutes);
app.use("/admin", adminRoutes); // a filtered route starts with /admin

// TODO 4.Applying the 404 error middleware (always at the end for no matching)
app.use(errorController.getErrorView);

// TODO 5.Applying an error middleware for any read/write async data error
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).send(`Something went wrong!\n 
    ${err}
    `);
});

// TODO 6. running the server
app.listen(3000, () => {
  console.log("working on http://localhost:3000/");
});
