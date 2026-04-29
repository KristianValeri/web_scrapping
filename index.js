require("dotenv").config();

const express = require("express");
const app = express();
const { connectDB } = require("./src/config/db");
const booksRouter = require("./src/api/routes/book");

connectDB();

app.use(express.json());
app.use("/api/v1/books", booksRouter);
const PORT = 3000;



app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});


