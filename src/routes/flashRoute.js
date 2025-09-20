import express from "express";

import {
  getAllflashs,
  getFlashsById,
  createFlash,
  deleteFlash,
  updateFlash,
} from "../controllers/controllerFlash.js";

const router = express.Router();

router.get("/", getAllflashs);
router.get("/:id", getFlashsById);
router.post("/", createFlash);
router.delete("/:id", deleteFlash);
router.put("/:id", updateFlash);

export default router;
