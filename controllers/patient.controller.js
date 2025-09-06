import { sql } from "../config/db.js";

// Add a new patient
export const addPatient = async (req, res) => {
  try {
    const { name, email, phone, age, gender, address, medical_history } = req.body;
    const userId = req.user.userId;

    // Validate required fields
    if (!name) {
      return res.status(400).json({ error: "Patient name is required" });
    }

    // Create patient
    const newPatient = await sql`
      INSERT INTO patients (name, email, phone, age, gender, address, medical_history, user_id)
      VALUES (${name}, ${email || null}, ${phone || null}, ${age || null}, ${gender || null}, ${address || null}, ${medical_history || null}, ${userId})
      RETURNING *
    `;

    res.status(201).json({
      message: "Patient added successfully",
      patient: newPatient[0]
    });
  } catch (error) {
    console.error("Add patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all patients for authenticated user
export const getAllPatients = async (req, res) => {
  try {
    const userId = req.user.userId;

    const patients = await sql`
      SELECT * FROM patients WHERE user_id = ${userId} ORDER BY created_at DESC
    `;

    res.json({
      message: "Patients retrieved successfully",
      patients: patients
    });
  } catch (error) {
    console.error("Get patients error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get specific patient by ID
export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const patient = await sql`
      SELECT * FROM patients WHERE id = ${id} AND user_id = ${userId}
    `;

    if (patient.length === 0) {
      return res.status(404).json({ error: "Patient not found" });
    }

    res.json({
      message: "Patient retrieved successfully",
      patient: patient[0]
    });
  } catch (error) {
    console.error("Get patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update patient details
export const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, age, gender, address, medical_history } = req.body;
    const userId = req.user.userId;

    // Check if patient exists and belongs to user
    const existingPatient = await sql`
      SELECT id FROM patients WHERE id = ${id} AND user_id = ${userId}
    `;

    if (existingPatient.length === 0) {
      return res.status(404).json({ error: "Patient not found" });
    }

    // Update patient
    const updatedPatient = await sql`
      UPDATE patients 
      SET 
        name = COALESCE(${name}, name),
        email = COALESCE(${email}, email),
        phone = COALESCE(${phone}, phone),
        age = COALESCE(${age}, age),
        gender = COALESCE(${gender}, gender),
        address = COALESCE(${address}, address),
        medical_history = COALESCE(${medical_history}, medical_history)
      WHERE id = ${id} AND user_id = ${userId}
      RETURNING *
    `;

    res.json({
      message: "Patient updated successfully",
      patient: updatedPatient[0]
    });
  } catch (error) {
    console.error("Update patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Check if patient exists and belongs to user
    const existingPatient = await sql`
      SELECT id FROM patients WHERE id = ${id} AND user_id = ${userId}
    `;

    if (existingPatient.length === 0) {
      return res.status(404).json({ error: "Patient not found" });
    }

    // Delete patient
    await sql`
      DELETE FROM patients WHERE id = ${id} AND user_id = ${userId}
    `;

    res.json({ message: "Patient deleted successfully" });
  } catch (error) {
    console.error("Delete patient error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
