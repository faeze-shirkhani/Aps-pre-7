const express = require("express");
const productRoutes = require("./routes/products-route");
const cors = require("cors");
require("dotenv").config({ quiet: true });
const logNewDate = require("./middleware/logNewDate")

const app = express();
const port = process.env.port;

app.use(logNewDate)
app.use(express.json());
app.use(express.urlencoded());
app.use(cors());
app.use("/product", productRoutes);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
