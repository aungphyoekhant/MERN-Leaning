import { Request, Response } from "express"; // <--- ဒါလေး ထည့်ပေးပါ
import { prisma } from "../libs/prisma";

// Controller Function
export const getAllProduct = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        user: true,
      },
    });

    res.status(200).json({
      con: true,
      msg: "All Product fetched successfully",
      result: products,
    });
  } catch (error) {
    console.error(error);
    // Error object ကနေ message ကို ပြပေးတာ ပိုကောင်းပါတယ်
    res.status(500).json({
      con: false,
      msg: "Failed to fetch users",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const getProductId = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const product = await prisma.product.findFirst({
      where: { id: Number(id) },
      include: {
        user: true,
      },
    });

    if (!product) {
      res.status(404).json({
        con: false,
        msg: "Product not found",
        result: null,
      });
    }

    res.status(200).json({
      con: true,
      msg: "Product Id Success",
      result: product,
    });
  } catch (e) {
    console.log(e);
    console.error(e);
  }
};

export const addProduct = async (req: Request, res: Response) => {
  // Request body ထဲက data တွေကို လှမ်းယူမယ်
  const { name, price, color, content, userId } = req.body;

  // အချက်အလက်တွေ အကုန်ပြည့်စုံမှသာ ဆက်လုပ်မယ်
  if (!name || !price || !color || !content || !userId) {
    return res.status(400).json({
      con: false,
      msg: "အားလုံးဖြည့်ပေးဖို့ လိုအပ်ပါတယ် (name, price, color, content, userId)",
    });
  }

  try {
    const newProduct = await prisma.product.create({
      data: {
        name: name,
        price: Number(price), // price က Int ဖြစ်လို့ number ပြောင်းပေးပါ
        color: color, // Enum နဲ့ ကိုက်ညီရပါမယ် (ဥပမာ: "RED")
        content: content,
        userId: Number(userId), // User ID ကိုလည်း number ပြောင်းပေးပါ
      },
    });

    res.status(201).json({
      con: true,
      msg: "Product အသစ် ထည့်သွင်းခြင်း အောင်မြင်ပါသည်။",
      result: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      con: false,
      msg: "Database error ဖြစ်နေပါတယ်",
    });
  }
};

export const modifyProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { price } = req.body;

  // Price မပါလာရင် အမှားပြမယ်
  if (!price) {
    return res.status(400).json({
      // 404 အစား 400 (Bad Request) သုံးတာ ပိုသင့်တော်ပါတယ်
      con: false,
      msg: "Require Price",
    });
  }

  try {
    // 1. Update လုပ်ခြင်း
    const updatedProduct = await prisma.product.update({
      where: { id: id },
      data: {
        price: Number(price),
      },
    });

    res.status(200).json({
      con: true,
      msg: "Product updated successfully",
      result: updatedProduct,
    });
  } catch (error) {
    // အကယ်၍ ID မရှိရင် (သို့) error တက်ရင် ဒီကိုရောက်လာမယ်
    res.status(500).json({
      con: false,
      msg: "Failed to update product (ID might be wrong)",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const dropProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    const deleteProduct = await prisma.product.delete({
      where: { id: id },
    });

    res.status(200).json({ con: true, msg: "Delete Successfull", result: deleteProduct });
  } catch (e) {
    console.log(e);
    res.status(404).json({ con: false, msg: "Product not found" });
  }
};
