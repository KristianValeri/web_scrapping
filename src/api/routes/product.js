const productsRouter = require("express").Router();
const { insertManyProducts, getProducts, putProducts, deleteProducts } = require("../controllers/product");

productsRouter.post("/insert_products", insertManyProducts);
productsRouter.get("/", getProducts);
productsRouter.put("/:id", putProducts);
productsRouter.delete("/:id", deleteProducts);

module.exports = productsRouter;