import express from "express";
import { addProduct, dropProduct, getAllProduct, getProductId, modifyProduct } from "../controllers/product";

export const router = express.Router();
//------------------------------
router.get("/", getAllProduct);
router.get("/:id", getProductId);
router.post("/", addProduct);
router.patch("/:id", modifyProduct);
router.delete("/:id", dropProduct);
