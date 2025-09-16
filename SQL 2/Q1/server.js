import "dotenv/config"
import {db} from "./model/connection.js"
import express from "express"
import userRouter from "./routes/user_routes.js"
import posrRouters from "./routes/post_routes.js"

const app = express()
const port = process.env.PORT || 3000
app.use(express.json())
app.use("/users", userRouter)
app.use("/posts", posrRouters)



try {
  await db.sync();
  console.log("Database sync successfully.");

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
} catch (error) {
  console.error("Unable to synchronize the database:", error);
}