import { Sequelize } from "sequelize";

export const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, "", {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: "mysql",
  logging : false
});

try {
  await db.authenticate();
  console.log("connection was successfully🥳");
} catch (error) {
  console.error("database connection failed😢", err.message);
}


