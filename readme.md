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

-------------- Section summary --------------
1- starting the engine usign ejs: "key", "value"
`app.set("view engine", "ejs");` --> 'ejs': the engine we'll use
`app.set("views", "views");` --> "views" (2nd one): the folder where our wanted views to render set at
2- for sending data to a .ejs file, we use res.render() method which take the "file_name" and object for the data we want to send:
`res.render("users", {pageTitle:"Users",names:users,url:req.originalUrl,});`
3- To consume this data --> inside the .ejs file with <%= pageTitle %> && To apply any js logic --> apply it inside <%%> tag

## 3. MVC pattern (Models, Views, Controllers)

-------------- Section summary --------------
1- The most part i struggeled with was in the model specially with reading and writing json data into a file, in the course max used a callback approach wich i couldn't understand so i searched and found a more clean approach using "fs/promises" module and using async awiat with try catch blocks which i found very straight forward.
2- for more complex apps or larger data files, instead of reading the whole data in memory like i did, we can use streams approach as it's more memory efficient.

## 4. project refactor to be an online store

project sturcture to be an online store:

/views folder-->
/admin folder-->
add-product.ejs
edit-product.ejs
products.ejs --> like the product-list in the shop (user view) but also admins need to see all the products list
/shop folder-->
start-page.ejx --> هتبقا شبه الليست اللي تحت بس فيها منتجات مش كلهم
product-list.ejs
product-details.ejs
cart.ejs
checkout.ejs

<---- for navigation, for now we'll see all the views (admin & user) together in one nav bar :------->
// 1. User views:
`<a href = "/"> shop </a>` ------> home page(start-page.ejs)
`<a href = "/products"> products </a>` (product-list.ejs)
`<a href = "/cart"> cart </a>` (cart.ejs)
`<a href = "/checkout"> checkout </a>` (checkout.ejs)

// 2. Admin views:
`<a href = "/admin/add-product"> Add product </a>` -(add-product.ejs)-> admin nav will be private later on the course (auth, authorization)
`<a href = "/admin/products"> Admin products </a>` --(products.ejs)--> this is for seing the products and editing them in (admin)

---

## The packages installed:

`npm i --save express`
`npm i --save-dev nodemon`
`npm i --save body-parser`
