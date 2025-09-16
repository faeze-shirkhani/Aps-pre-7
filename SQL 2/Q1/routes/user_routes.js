import { Router } from "express";
import {getAllUsers, getPostById, createUser, updateUserPostById, updateUser, deleteUser} from "../controllers/user_controllesr.js"

const router = Router()

router.get("/", getAllUsers)
router.get("/:user_id/posts", getPostById)
router.post("/", createUser)
router.put("/:id", updateUser)
router.delete("/", deleteUser)
router.get("/:id/updatePost", updateUserPostById)
export default router