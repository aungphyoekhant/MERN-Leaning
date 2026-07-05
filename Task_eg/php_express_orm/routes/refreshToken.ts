import express from "express";
import { refreshToken } from "../controllers/auth";

export const router = express.Router();

router.post("/", refreshToken);
