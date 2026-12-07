### This project is covering multiple sections in the course

## 1. First dealing with Express.js

-------------- Section summary --------------
1- Dealing with the middleware concept and how the chain stops.
2- Handling different routes && filtering routes
3- Parsing input text data
4- Handling form submission and redirecting
5- Splitting the routes in different modules using --> .Router()
6- sending static html pages that contains .js and .css files as a response in the "public" folder:
`app.use(express.static(path.join(__dirname, "public")));`
7- how to prepare and deal with the path module

## 2. Working with dynamic content && Adding template engines

1- starting the engine usign ejs: "key", "value"
`app.set("view engine", "ejs");` --> 'ejs': the engine we'll use
`app.set("views", "views");` --> "views" (2nd one): the folder where our wanted views to render set at
2- for sending data to a .ejs file, we use res.render() method which take the "file_name" and object for the data we want to send:
`res.render("users", {pageTitle:"Users",names:users,url:req.originalUrl,});`
3- To consume this data --> inside the .ejs file with <%= pageTitle %> && To apply any js logic --> apply it inside <%%> tag

## 3. MVC pattern (Models, Views, Controllers)

-------------- Section summary --------------

---

## The packages installed:

`npm i --save express`
`npm i --save-dev nodemon`
`npm i --save body-parser`
