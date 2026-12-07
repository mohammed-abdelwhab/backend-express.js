//* Core Modules of node :
const express = require("express");
const path = require("path");

//* body-parser package:
const bodyParser = require("body-parser");

//* My exports :
const homeRoute = require("./routes/home");
const usersRoutes = require("./routes/users");
const pathDir = require("./utils/path");

const errorFilePath = path.join(pathDir, "views", "error.html");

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
app.use(homeRoute);
app.use("/users", usersRoutes); // a filtered route starts with /users/

// TODO 4.Applying the 404 error middleware (always at the end for no matching)
app.use((_, res) => {
  res.status(404).sendFile(errorFilePath);
});

app.listen(3000, () => {
  console.log("working on http://localhost:3000/");
});
