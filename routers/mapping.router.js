import express from "express";
import { 
  assignDoctorToPatient, 
  getAllMappings, 
  getDoctorsByPatient, 
  removeDoctorFromPatient 
} from "../controllers/mapping.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateToken);

router.post("/", assignDoctorToPatient);

router.get("/", getAllMappings);

router.get("/:patient_id", getDoctorsByPatient);

router.delete("/:id", removeDoctorFromPatient);

export default router;
