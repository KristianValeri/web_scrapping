const booksRouter = require("express").Router();
const { insertManyBooks, getBooks, putBooks, deleteBooks } = require("../controllers/book");

booksRouter.post("/insert_books", insertManyBooks);
booksRouter.get("/", getBooks);
booksRouter.put("/:id", putBooks);
booksRouter.delete("/:id", deleteBooks);

module.exports = booksRouter;