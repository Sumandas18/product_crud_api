const express = require("express");
const productController = require("../controllers/productController");
const route = express.Router();

route.post("/products", productController.createProduct);
route.get("/products", productController.getAllProducts);
route.get("/products/:id", productController.getProductById);
route.put("/products/:id", productController.updateProduct);
route.delete("/products/:id", productController.deleteProduct);

module.exports = route;