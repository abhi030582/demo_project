import express from "express";
import { protect } from "../middlewares/auth.js";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  addComment
} from "../controllers/postController.js";

const router = express.Router();

router.route("/")
  .get(getPosts)
  .post(protect, createPost);

router.route("/:id")
  .get(getPostById)
  .put(protect, updatePost)
  .delete(protect, deletePost);

router.post("/:id/comments", protect, addComment);

export default router;
