import express from "express";
import { 
  addDoctor, 
  getAllDoctors, 
  getDoctorById, 
  updateDoctor, 
  deleteDoctor 
} from "../controllers/doctor.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticateToken, addDoctor);
router.get("/", authenticateToken, getAllDoctors);
router.get("/:id", authenticateToken, getDoctorById);
router.put("/:id", authenticateToken, updateDoctor);
router.delete("/:id", authenticateToken, deleteDoctor);

export default router;
