require("dotenv").config();

const express = require("express");
const app = express();
const { connectDB } = require("./src/config/db");
const productsRouter = require("./src/api/routes/product");

connectDB();

app.use(express.json());
app.use("/api/v1/products", productsRouter);
const PORT = 3000;



app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});


