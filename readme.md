# Node.js Online Store (MVC)

A small online store built with **Node.js**, **Express** and **EJS** while following Maximilian Schwarzmüller's _Node.js - The Complete Guide_. The code is written in my own style rather than copied from the course, and data is stored in JSON files until the database section.

## Features

- Browse products and view a product details page
- Admin area to add, edit and delete products
- Shopping cart with quantity stepper (+ / −) and remove button
- Cart total and item count computed at render time
- Input validation, 404 handling and a central error handler

## Tech Stack

- Node.js, Express
- EJS (with partials)
- `fs/promises` (async/await) for reading and writing JSON data
- `body-parser`, `nodemon`

## Getting Started

```bash
npm install
npx nodemon app.js
```

Open http://localhost:3000/. The `data/` folder and its JSON files are created automatically on the first write.

## Project Structure

```
app.js                  # app setup, middleware chain, 404 and error handlers
routes/                 # admin.js, shop.js
controllers/            # adminController, shopController, errorController
models/                 # productModel, cartModel
views/                  # admin/, shop/, partials/ (head, navigation, quantity-stepper, end)
public/css/             # stylesheets
data/                   # products.json, cart.json
utils/                  # path helper, writeData helper
```

## Routes

| Method | Route                            | Description                                              |
| ------ | -------------------------------- | -------------------------------------------------------- |
| GET    | `/`                              | Home page                                                |
| GET    | `/products`                      | Products list                                            |
| GET    | `/products/:productId`           | Product details (404 if not found)                       |
| GET    | `/cart`                          | Cart page                                                |
| POST   | `/cart`                          | Add a product to the cart                                |
| POST   | `/cart/quantity`                 | Change quantity (`delta` of 1 or -1, minimum quantity 1) |
| POST   | `/cart-delete-item`              | Remove an item from the cart                             |
| GET    | `/admin/products`                | Admin products list                                      |
| GET    | `/admin/add-product`             | Add product form                                         |
| POST   | `/admin/add-product`             | Create a product                                         |
| GET    | `/admin/edit-product/:productId` | Edit product form                                        |
| POST   | `/admin/edit-product`            | Update a product                                         |
| POST   | `/admin/delete-product`          | Delete a product (also removes it from the cart)         |

---

## What I Learned (by course section)

### 1. Express.js fundamentals

**Section summary**

1. How middleware works and how the chain stops (`next()` vs sending a response).
2. Handling different routes and filtering routes by path.
3. Parsing form input with `body-parser`.
4. Handling form submission and redirecting after a POST.
5. Splitting routes into separate modules using `express.Router()`.
6. Serving static files (`.css` and `.js`) from the `public` folder:
   `app.use(express.static(path.join(__dirname, "public")));`
7. Building file paths safely with the `path` module.

### 2. Dynamic content and template engines

**Section summary**

1. Setting up the engine with `app.set("key", "value")`:
   - `app.set("view engine", "ejs");` → the engine used to render views
   - `app.set("views", "views");` → the folder where the views live
2. Sending data to a view with `res.render()`, which takes the view name and an object:
   `res.render("users", { pageTitle: "Users", names: users, url: req.originalUrl });`
3. Using the data inside `.ejs` files: `<%= pageTitle %>` to print values, and `<% %>` for JavaScript logic (loops, conditions).
4. Reusing layout pieces with partials (`head`, `navigation`, `end`, `quantity-stepper`).

### 3. MVC pattern (Models, Views, Controllers)

**Section summary**

1. **Reading and writing JSON files** was the hardest part. The course uses callbacks, which I found hard to follow, so I used `fs/promises` with `async/await` and `try/catch` instead, which is cleaner and easier to read.
2. For large data or complex apps, reading the whole file into memory does not scale. Streams are more memory efficient, and a database replaces files entirely.
3. **Controllers** handle the request and response, **models** own the data, and **views** only display it.
4. **Error handling:**
   - Every async controller uses `try/catch` and passes errors with `next(err)`.
   - Unknown ids call `next()` so the 404 middleware handles them.
   - Invalid input returns `422`.
   - A central error middleware with four parameters `(err, req, res, next)` is placed after the 404 middleware.
5. **Validation:** a `readProduct` helper trims text values, converts the price to a number and rejects invalid input.
6. **Post/Redirect/Get:** every successful POST redirects, so refreshing the page does not submit the form again.
7. **Data design for the cart:** the cart stores only `{ productId, qty }`. Titles, prices and totals are read from the products at render time, so they never go stale. Cart lines whose product was deleted are skipped when the cart is built.
8. **Edge cases handled:**
   - Adding a product that does not exist returns 404.
   - The quantity change accepts only `1` or `-1` and never drops below 1.
   - Deleting a product also removes it from the cart.
   - A missing or empty JSON file returns an empty list instead of crashing.

---

## Packages Used

```bash
npm i --save express ejs body-parser
npm i --save-dev nodemon
```

## Next Steps

- Place orders and keep a price snapshot of each order
- Move from JSON files to a database
- Build a REST API (JSON) and add authentication with JWT
