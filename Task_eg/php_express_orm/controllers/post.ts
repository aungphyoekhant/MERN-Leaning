import { Request, Response } from "express";
import { prisma } from "../libs/prisma";
import { uploadToCloudinary } from "../libs/uploadHelper";

export const getPost = async (req: Request, res: Response) => {
  const post = await prisma.post.findMany({});
  console.log(post);
  res.json(post);
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const name = req.body.name;

    if (!name || !req.file) {
      return res.status(400).json({ message: "Name and Image are required" });
    }

    // Helper ကို ခေါ်သုံးခြင်း (အရမ်းသန့်သွားပါပြီ)
    const result: any = await uploadToCloudinary(req.file.buffer, "posts");

    const newPost = await prisma.post.create({
      data: {
        name: name,
        image: result.secure_url,
      },
    });

    res.status(201).json({ message: "Success", post: newPost });
  } catch (error: any) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!req.file) {
      return res.status(400).json({ msg: "Image is required" });
    }

    // ၂။ Cloudinary သို့ တင်ခြင်း
    const result: any = await uploadToCloudinary(req.file.buffer, "posts");

    // ၃။ Database update လုပ်ခြင်း
    const updateNewPost = await prisma.post.update({
      where: { id: id },
      data: {
        image: result.secure_url, // filename မဟုတ်ဘဲ url ကို သုံးပါ
      },
    });

    res.status(200).json({ con: true, msg: "Update successful", result: updateNewPost });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ msg: "Update failed", error: err.message });
  }
};
export const dropPost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ msg: "Invalid ID format" });
    }

    const deletePost = await prisma.post.delete({
      where: { id: id },
    });

    res.status(200).json({ con: true, msg: "Post deleted successfully", deletedPost: deletePost });
  } catch (err: any) {
    if (err.code === "P2025") {
      return res.status(404).json({ msg: "Post not found" });
    }

    console.error(err);
    res.status(500).json({ msg: "Internal server error", error: err.message });
  }
};
