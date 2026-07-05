import express from "express";
import { addUser, dropUser, getAllUser, getUserId, modifyUser } from "../controllers/user";
import { addUserSchema } from "../schema/userSchema";
import { validate } from "../middlewares/validate";

export const router = express.Router();

router.get("/", getAllUser);
router.get("/:id", getUserId);
router.post("/", validate(addUserSchema), addUser);
router.patch("/:id", modifyUser);
router.delete("/:id", dropUser);
