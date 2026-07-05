import { Request, Response } from "express";
import { prisma } from "../libs/prisma";
import jwt from "jsonwebtoken";

export const refreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ msg: "Refresh Token required" });

  const user = await prisma.user.findFirst({ where: { refreshToken } });
  if (!user) return res.status(403).json({ msg: "Invalid Refresh Token" });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET as string, (err: any, decoded: any) => {
    if (err) return res.status(403).json({ msg: "Refresh token expired" });

    // Access Token အသစ် ထုတ်ပေးခြင်း
    const newAccessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, { expiresIn: "15m" });
    res.json({ accessToken: newAccessToken });
  });
};
