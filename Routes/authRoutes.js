import express from "express";
import { register, login } from "../Controller/authUserController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

export default router;
