const express = require("express");
const connectDB = require("./config/db");
const booksRoutes = require("./routes/books.routes");

const app = express();
app.use(express.json());

connectDB();

app.use("/", booksRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
