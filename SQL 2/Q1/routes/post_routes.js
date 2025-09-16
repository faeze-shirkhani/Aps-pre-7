import { Router } from "express";
import { getAllPost, getPostByUserID, createPosts, deletePost, updatePost } from "../controllers/post_controllesr.js";

const router = Router()

router.get("/", getAllPost)
router.get("/users/:user_id/posts", getPostByUserID)
router.post("/users/:user_id/posts", createPosts)
router.put("/:id", updatePost)
router.delete("/:id", deletePost)


export default router