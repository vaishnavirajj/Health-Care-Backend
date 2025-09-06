import express from "express";
import { 
  addPatient, 
  getAllPatients, 
  getPatientById, 
  updatePatient, 
  deletePatient 
} from "../controllers/patient.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateToken);
router.post("/", addPatient);

router.get("/", getAllPatients);

router.get("/:id", getPatientById);

router.put("/:id", updatePatient);

router.delete("/:id", deletePatient);

export default router;
