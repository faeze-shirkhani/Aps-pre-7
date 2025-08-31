const member = require("../model/member.model");

const getAllFacultyMembers = async (req, res) => {
  try {
    const response = await member.find();
    res.json(response);
  } catch (err) {
    res.status(404).send("member not found");
    console.error(err);
  }
};

const addFacultyMember = async (req, res) => {
  try {
    const data = req.body;
    if (
      !data.name ||
      !data.age ||
      !data.gender ||
      !data.exp ||
      !data.type ||
      !data.qualification
    ) {
      return res.status(400).send("Missing required fields");
    }
    const response = await member.create(data);
    res.json(response);
  } catch (err) {
    res.status(404).send("member didn't sound");
    console.error(err);
  }
};

const deleteFacultyMember = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await member.findByIdAndDelete(id);
    res.json(response);
  } catch (err) {
    res.status(404).send("member didn't delete");
    console.error(err);
  }
};

module.exports = {
  getAllFacultyMembers,
  addFacultyMember,
  deleteFacultyMember,
};
