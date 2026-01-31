import express from "express";
import auth from "../Middleware/protect.js";
import { applyJob, myApps } from "../Controller/applyController.js";

const router = express.Router();

router.post("/:jobId", auth, applyJob);
router.get("/", auth, myApps);

export default router;
