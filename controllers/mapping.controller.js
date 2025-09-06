import { sql } from "../config/db.js";

// Assign a doctor to a patient
export const assignDoctorToPatient = async (req, res) => {
  try {
    const { patient_id, doctor_id, notes } = req.body;
    const userId = req.user.userId;

    // Validate required fields
    if (!patient_id || !doctor_id) {
      return res.status(400).json({ error: "Patient ID and Doctor ID are required" });
    }

    // Check if patient exists and belongs to the authenticated user
    const patient = await sql`
      SELECT id FROM patients WHERE id = ${patient_id} AND user_id = ${userId}
    `;

    if (patient.length === 0) {
      return res.status(404).json({ error: "Patient not found or unauthorized" });
    }

    // Check if doctor exists
    const doctor = await sql`
      SELECT id FROM doctors WHERE id = ${doctor_id}
    `;

    if (doctor.length === 0) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    // Check if mapping already exists
    const existingMapping = await sql`
      SELECT id FROM patient_doctor_mappings 
      WHERE patient_id = ${patient_id} AND doctor_id = ${doctor_id}
    `;

    if (existingMapping.length > 0) {
      return res.status(400).json({ error: "Doctor is already assigned to this patient" });
    }

    // Create mapping
    const newMapping = await sql`
      INSERT INTO patient_doctor_mappings (patient_id, doctor_id, notes)
      VALUES (${patient_id}, ${doctor_id}, ${notes || null})
      RETURNING *
    `;

    // Get detailed mapping info
    const mappingDetails = await sql`
      SELECT 
        pdm.*,
        p.name as patient_name,
        d.name as doctor_name,
        d.specialization
      FROM patient_doctor_mappings pdm
      JOIN patients p ON pdm.patient_id = p.id
      JOIN doctors d ON pdm.doctor_id = d.id
      WHERE pdm.id = ${newMapping[0].id}
    `;

    res.status(201).json({
      message: "Doctor assigned to patient successfully",
      mapping: mappingDetails[0]
    });
  } catch (error) {
    console.error("Assign doctor error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all patient-doctor mappings
export const getAllMappings = async (req, res) => {
  try {
    const userId = req.user.userId;

    const mappings = await sql`
      SELECT 
        pdm.*,
        p.name as patient_name,
        p.email as patient_email,
        d.name as doctor_name,
        d.specialization,
        d.phone as doctor_phone
      FROM patient_doctor_mappings pdm
      JOIN patients p ON pdm.patient_id = p.id
      JOIN doctors d ON pdm.doctor_id = d.id
      WHERE p.user_id = ${userId}
      ORDER BY pdm.assigned_date DESC
    `;

    res.json({
      message: "Mappings retrieved successfully",
      mappings: mappings
    });
  } catch (error) {
    console.error("Get mappings error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all doctors assigned to a specific patient
export const getDoctorsByPatient = async (req, res) => {
  try {
    const { patient_id } = req.params;
    const userId = req.user.userId;

    // Check if patient exists and belongs to the authenticated user
    const patient = await sql`
      SELECT id FROM patients WHERE id = ${patient_id} AND user_id = ${userId}
    `;

    if (patient.length === 0) {
      return res.status(404).json({ error: "Patient not found or unauthorized" });
    }

    const doctorMappings = await sql`
      SELECT 
        pdm.*,
        d.name as doctor_name,
        d.email as doctor_email,
        d.phone as doctor_phone,
        d.specialization,
        d.experience,
        d.qualification,
        d.consultation_fee
      FROM patient_doctor_mappings pdm
      JOIN doctors d ON pdm.doctor_id = d.id
      WHERE pdm.patient_id = ${patient_id}
      ORDER BY pdm.assigned_date DESC
    `;

    res.json({
      message: "Doctors for patient retrieved successfully",
      patient_id: patient_id,
      doctors: doctorMappings
    });
  } catch (error) {
    console.error("Get doctors by patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Remove a doctor from a patient
export const removeDoctorFromPatient = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Check if mapping exists and patient belongs to authenticated user
    const mapping = await sql`
      SELECT pdm.id 
      FROM patient_doctor_mappings pdm
      JOIN patients p ON pdm.patient_id = p.id
      WHERE pdm.id = ${id} AND p.user_id = ${userId}
    `;

    if (mapping.length === 0) {
      return res.status(404).json({ error: "Mapping not found or unauthorized" });
    }

    // Delete mapping
    await sql`
      DELETE FROM patient_doctor_mappings WHERE id = ${id}
    `;

    res.json({ message: "Doctor removed from patient successfully" });
  } catch (error) {
    console.error("Remove doctor from patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
