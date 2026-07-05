import { Request, Response } from "express";
import { prisma } from "../libs/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const getAllUser = async (req: Request, res: Response) => {
  try {
    const data = await prisma.user.findMany({
      include: {
        product: true,
      },
      orderBy: { id: "desc" },
      take: 20,
    });

    res.status(200).json(data);
  } catch (e) {
    console.log({ msg: e });
    res.status(404).json({ msg: "Error" });
  }
};
export const getUserId = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    const data = await prisma.user.findFirst({
      where: { id },
      include: {
        product: true,
      },
    });
    res.status(200).json({ con: true, msg: "User Only One", result: data });
  } catch (e) {
    console.log({ msg: e });
    res.json("Error Have ID");
  }
};

export const addUser = async (req: Request, res: Response) => {
  try {
    const { name, username, email, password } = req.body;

    // ၂။ Password Hash လုပ်ခြင်း
    const passwordHash = await bcrypt.hash(password, 10);

    // ၃။ Database ထဲသို့ User ထည့်ခြင်း
    const newUser = await prisma.user.create({
      data: {
        name,
        username,
        email,
        password: passwordHash,
      },
      select: { id: true, name: true, username: true, email: true },
    });

    // ၄။ JWT Secret Key များ ရှိမရှိ စစ်ဆေးခြင်း
    const accessSecret = process.env.JWT_SECRET;
    const refreshSecret = process.env.REFRESH_TOKEN_SECRET;

    if (!accessSecret || !refreshSecret) {
      return res.status(500).json({ msg: "Server configuration error: JWT secrets missing" });
    }

    // ၅။ Token များ ထုတ်ပေးခြင်း
    const accessToken = jwt.sign({ id: newUser.id }, accessSecret, { expiresIn: "15m" });
    const refreshToken = jwt.sign({ id: newUser.id }, refreshSecret, { expiresIn: "7d" });

    // ၆။ Refresh Token ကို DB ထဲသိမ်းခြင်း
    await prisma.user.update({
      where: { id: newUser.id },
      data: { refreshToken: refreshToken },
    });

    // ၇။ အောင်မြင်ကြောင်း Response ပြန်ပေးခြင်း
    res.status(201).json({
      con: true,
      msg: "New User created successful",
      result: newUser,
      accessToken: accessToken,
      refreshToke: refreshToken,
    });
  } catch (e: any) {
    // Unique constraint error (Email တူနေရင်)
    if (e.code === "P2002") {
      return res.status(400).json({ msg: "Email or Username already exists" });
    }

    console.error(e);
    res.status(500).json({ msg: "An error occurred", error: e.message });
  }
};
export const modifyUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const name = req.body.name;

    if (!name) {
      res.json({ msg: "Name required" });
      return false;
    }

    const updateUser = await prisma.user.update({
      where: {
        id,
      },
      data: {
        name: name,
      },
    });

    res.status(200).json({ con: true, msg: "Updata name successfull", result: updateUser });
  } catch (e) {
    console.log(e);
    res.status(404).json({ msg: "Name required" });
  }
};
export const dropUser = async (req: Request, res: Response) => {
  try {
    // 1. req.params ထဲက id ကို တိုက်ရိုက်ယူပါ
    const id = Number(req.params.id);

    // 2. id တကယ်ရှိမရှိ စစ်ဆေးပါ
    if (isNaN(id)) {
      return res.status(400).json({ msg: "Invalid User ID" });
    }

    const deletedUser = await prisma.user.delete({
      where: {
        id: id, // အခုဆိုရင် id က number ဖြစ်သွားပါပြီ
      },
    });

    res.status(200).json({ con: true, msg: "Deleted User Success", result: deletedUser });
  } catch (e: any) {
    console.error("Delete Error:", e);

    // 3. User မရှိရင် Error message ကို ပိုရှင်းအောင် ပြပေးပါ
    if (e.code === "P2025") {
      return res.status(404).json({ msg: "User not found" });
    }

    res.status(500).json({ msg: "Server Error", error: e.message });
  }
};
