import { Router } from "express";
import { createPost, dropPost, getPost, updatePost } from "../controllers/post";
import { upload } from "../middlewares/upload";

export const router = Router();

// Key ကို "image" လို့ သေချာပေးပါ
router.get("/", upload.single("image"), getPost);
router.post("/", upload.single("image"), createPost);
router.patch("/:id", upload.single("image"), updatePost);
router.delete("/:id", upload.single("image"), dropPost);
