import { db } from "./connection.js";
import { DataTypes, Sequelize } from "sequelize";

export const User = db.define("user", {
  username: {
    type: DataTypes.STRING(20),
    allowNull: false,
    validate: {
      len: [5, 20],
    },
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  age: {
    type: DataTypes.INTEGER,
    validate: {
      min: 13,
    },
  },
});

export const Post = db.define("post", {
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
});

User.hasMany(Post, {foreignKey : "user_id"})
Post.belongsTo(User, {foreignKey : "user_id"})