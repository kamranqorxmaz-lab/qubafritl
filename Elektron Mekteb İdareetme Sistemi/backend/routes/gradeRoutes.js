import express from "express";
import { createGrade, getGrades, getMyGrades } from "../controllers/gradeController.js";
import { auth } from "../middleware/auth.js";
import { role } from "../middleware/role.js";

const router = express.Router();

router.post("/", auth, role("teacher", "admin"), createGrade);
router.get("/", auth, role("admin", "teacher"), getGrades);
router.get("/me", auth, role("student"), getMyGrades);

export default router;