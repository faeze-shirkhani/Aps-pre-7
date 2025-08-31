const { Schema, model } = require("mongoose");

const memberSchema = new Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  exp: { type: Number, required: true },
  type: { type: String, required: true },
  qualification: { type: String, required: true },
});

module.exports = model("Member", memberSchema);
