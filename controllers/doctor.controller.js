import { sql } from "../config/db.js";

// Add a new doctor
export const addDoctor = async (req, res) => {
  try {
    const { name, email, phone, specialization, experience, qualification, consultation_fee } = req.body;

    // Validate required fields
    if (!name) {
      return res.status(400).json({ error: "Doctor name is required" });
    }

    // Create doctor
    const newDoctor = await sql`
      INSERT INTO doctors (name, email, phone, specialization, experience, qualification, consultation_fee)
      VALUES (${name}, ${email || null}, ${phone || null}, ${specialization || null}, ${experience || null}, ${qualification || null}, ${consultation_fee || null})
      RETURNING *
    `;

    res.status(201).json({
      message: "Doctor added successfully",
      doctor: newDoctor[0]
    });
  } catch (error) {
    console.error("Add doctor error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all doctors
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await sql`
      SELECT * FROM doctors ORDER BY created_at DESC
    `;

    res.json({
      message: "Doctors retrieved successfully",
      doctors: doctors
    });
  } catch (error) {
    console.error("Get doctors error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get specific doctor by ID
export const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await sql`
      SELECT * FROM doctors WHERE id = ${id}
    `;

    if (doctor.length === 0) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    res.json({
      message: "Doctor retrieved successfully",
      doctor: doctor[0]
    });
  } catch (error) {
    console.error("Get doctor error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update doctor details
export const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, specialization, experience, qualification, consultation_fee } = req.body;

    // Check if doctor exists
    const existingDoctor = await sql`
      SELECT id FROM doctors WHERE id = ${id}
    `;

    if (existingDoctor.length === 0) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    // Update doctor
    const updatedDoctor = await sql`
      UPDATE doctors 
      SET 
        name = COALESCE(${name}, name),
        email = COALESCE(${email}, email),
        phone = COALESCE(${phone}, phone),
        specialization = COALESCE(${specialization}, specialization),
        experience = COALESCE(${experience}, experience),
        qualification = COALESCE(${qualification}, qualification),
        consultation_fee = COALESCE(${consultation_fee}, consultation_fee)
      WHERE id = ${id}
      RETURNING *
    `;

    res.json({
      message: "Doctor updated successfully",
      doctor: updatedDoctor[0]
    });
  } catch (error) {
    console.error("Update doctor error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete doctor
export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if doctor exists
    const existingDoctor = await sql`
      SELECT id FROM doctors WHERE id = ${id}
    `;

    if (existingDoctor.length === 0) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    // Delete doctor
    await sql`
      DELETE FROM doctors WHERE id = ${id}
    `;

    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    console.error("Delete doctor error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
