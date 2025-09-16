import { User, Post } from "../model/schema.js";

export const getAllUsers = async (req, res) => {
  try {
    const response = await User.findAll();
    res.status(200).json(response);
  } catch (error) {
    res.status(404).json(error);
  }
};

export const getPostById = async (req, res) => {
  try {
    const { user_id } = req.params;
    const user = await User.findByPk(user_id);
    if (!user) {
      res.status(404).json({ message: "user not found" });
    }
    const posts = await user.getPosts();
    res.status(200).json(posts);
  } catch (error) {
    res.status(404).json(error);
  }
};

export const createUser = async (req, res) => {
  try {
    const { username, email, age } = req.body;
    const post = await User.create({ username, email, age });
    res.status(200).json({ message: "user is created", post });
  } catch (error) {
    res.status(404).json(error);
  }
};

export const updateUserPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    await user.addPosts([12, 13]);
    const posts = await user.getPosts();
    res.status(200).json(posts);
  } catch (error) {
    res.status(404).json(error);
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, age } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    const updated = await user.update({ username, email, age });
    res.status(200).json(updated);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    const deleted = await user.destroy();
    res.status(200).json({message : "deleted user", deleted});
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
};
