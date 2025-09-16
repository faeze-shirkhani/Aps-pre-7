import { Post, User } from "../model/schema.js";

export const getAllPost = async (req, res) => {
  try {
    const posts = await Post.findAll({ include: User });
    res.status(201).json(posts);
  } catch (error) {
    res.status(404).json({ message: error });
    console.error(error);
  }
};

export const getPostByUserID = async (req, res) => {
  try {
    const { user_id } = req.params;
    const posts = await Post.findAll({
      where: { user_id },
    });
    if (!posts || posts.length === 0) {
      res.status(404).json({ message: "post not find" });
    }
    res.status(201).json(posts);
  } catch (error) {
    res.status(404).json({ message: error });
    console.error(error);
  }
};

export const createPosts = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { title, content } = req.body;
    const user = await User.findByPk(user_id);
    if (!user) {
      return res.status(404).json({ message: "user not find" });
    }
    const post = await user.createPost({ title, content });
    res.status(201).json(post);
  } catch (error) {
    console.error("Error posting a post:", error);
    res.status(500).json({ error: "Failed to post" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const posts = await Post.findByPk(id);
    if (!posts) {
      res.status(404).json({ message: "post not find" });
    }
    const destroy = await posts.destroy();
    res.status(201).json({ message: "deleted", destroy });
  } catch (error) {
    res.status(404).json({ message: error });
    console.error(error);
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const posts = await Post.findByPk(id);
    if (!posts) {
      res.status(404).json({ message: "post not find" });
    }
    const updated = await posts.update({ title, content });
    res.status(201).json({ message: "updated", updated });
  } catch (error) {
    res.status(404).json({ message: error });
    console.error(`faild in updating post ${error}`);
  }
};
