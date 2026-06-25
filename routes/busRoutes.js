import express from "express";

import {
  createLog,
  getLogs,
  getLogById,
  updateLog,
  deleteLog,
} from "../controllers/busController.js";

const router = express.Router();

router.get("/", getLogs);

router.get("/:id", getLogById);

router.post("/", createLog);

router.put("/:id", updateLog);

router.delete("/:id", deleteLog);

export default router;