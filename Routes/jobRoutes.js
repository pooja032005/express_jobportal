import express from "express";
import auth from "../Middleware/protect.js";

import {
  createJob,
  getJobs,
  updateJob,
  deleteJob,
} from "../Controller/jobController.js";

const router = express.Router();

router.post("/", auth, createJob);
router.get("/", getJobs);
router.put("/:id", auth, updateJob);
router.delete("/:id", auth, deleteJob);

export default router;
