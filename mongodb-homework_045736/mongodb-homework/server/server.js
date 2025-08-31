const express = require("express");
const connect = require("./DB/connectDB");
const memberRoutes = require("./routes/memberRoutes")
require("dotenv").config({ quiet: true });
const cors = require("cors")

const app = express();
const port = process.env.PORT;

app.use(express.json())
app.use(cors())
app.use("/member", memberRoutes)


const start = async () => {
  try {
    await connect(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`server is running on ${port}`);
    });
  } catch (err) {
    console.error(err)
  }
};

start()