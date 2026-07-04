const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

const PORT = Number(process.env.PORT || 6000);
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("JWT_SECRET missing in .env");
  process.exit(1);
}

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://health.dovail.com",
  "http://health.dovail.com",
  "https://admin.health.dovail.com",
  "http://admin.health.dovail.com",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const query = async (sql, params = []) => {
  const [rows] = await pool.execute(sql, params);
  return rows;
};

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const auth = (roles = []) => {
  return (req, res, next) => {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: "Authentication required" });
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ error: "Access denied" });
      }
      req.user = decoded;
      next();
    } catch {
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
};

app.get("/", (req, res) => {
  res.send("Dovail Health API running");
});

app.get(
  "/api/health",
  asyncHandler(async (req, res) => {
    await query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  })
);

app.post(
  "/api/auth/login",
  asyncHandler(async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ error: "Email, password and role are required" });
    }

    const users = await query(
      "SELECT id, name, email, password, role FROM users WHERE email = ? AND role = ? LIMIT 1",
      [email.toLowerCase().trim(), role.toLowerCase().trim()]
    );

    if (!users.length) {
      return res.status(401).json({ error: "Invalid login details" });
    }

    const user = users[0];
    const matched = await bcrypt.compare(password, user.password);

    if (!matched) {
      return res.status(401).json({ error: "Invalid login details" });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  })
);

app.get(
  "/api/doctors",
  asyncHandler(async (req, res) => {
    const doctors = await query("SELECT * FROM doctors ORDER BY id DESC");
    res.json(doctors);
  })
);

app.post(
  "/api/doctors",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    const { name, hospital, specialty, experience, fees, profilePicture } = req.body;

    if (!name) return res.status(400).json({ error: "Doctor name is required" });

    const result = await query(
      `INSERT INTO doctors (name, hospital, specialty, experience, fees, profilePicture)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, hospital || null, specialty || null, experience || null, fees || null, profilePicture || null]
    );

    res.status(201).json({ message: "Doctor created", id: result.insertId });
  })
);

app.delete(
  "/api/doctors/:id",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    await query("DELETE FROM doctors WHERE id = ?", [req.params.id]);
    res.json({ message: "Doctor deleted" });
  })
);

app.get(
  "/api/hospitals",
  asyncHandler(async (req, res) => {
    const hospitals = await query("SELECT * FROM hospitals ORDER BY id DESC");
    res.json(hospitals);
  })
);

app.post(
  "/api/hospitals",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    const { name, location, image, description } = req.body;

    if (!name) return res.status(400).json({ error: "Hospital name is required" });

    const result = await query(
      "INSERT INTO hospitals (name, location, image, description) VALUES (?, ?, ?, ?)",
      [name, location || null, image || null, description || null]
    );

    res.status(201).json({ message: "Hospital created", id: result.insertId });
  })
);

app.delete(
  "/api/hospitals/:id",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    await query("DELETE FROM hospitals WHERE id = ?", [req.params.id]);
    res.json({ message: "Hospital deleted" });
  })
);

app.get(
  "/api/specialisations",
  asyncHandler(async (req, res) => {
    const rows = await query("SELECT * FROM specialisations ORDER BY id ASC");
    res.json(rows);
  })
);

app.post(
  "/api/specialisations",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const result = await query("INSERT INTO specialisations (name) VALUES (?)", [name]);
    res.status(201).json({ message: "Specialisation created", id: result.insertId });
  })
);

app.get(
  "/api/appointments",
  auth(["admin", "clinic", "reception"]),
  asyncHandler(async (req, res) => {
    const rows = await query(`
      SELECT 
        a.id,
        a.booking_date,
        a.booking_time,
        a.token_number,
        a.status,
        a.doctor_id,
        p.id AS patient_id,
        p.name AS patient_name,
        p.age,
        p.phone_number,
        p.place,
        d.name AS doctor_name
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      LEFT JOIN doctors d ON a.doctor_id = d.id
      ORDER BY a.booking_date DESC, a.token_number ASC
    `);

    res.json(rows);
  })
);

app.post(
  "/api/appointments",
  asyncHandler(async (req, res) => {
    const {
      patient_name,
      age,
      phone_number,
      place,
      booking_date,
      booking_time,
      doctor_id,
    } = req.body;

    if (!patient_name || !phone_number || !booking_date || !doctor_id) {
      return res.status(400).json({ error: "Missing required appointment details" });
    }

    const existingPatients = await query(
      "SELECT id FROM patients WHERE phone_number = ? LIMIT 1",
      [phone_number]
    );

    let patientId = existingPatients[0]?.id;

    if (!patientId) {
      const patientResult = await query(
        "INSERT INTO patients (name, phone_number, age, place) VALUES (?, ?, ?, ?)",
        [patient_name, phone_number, age || null, place || null]
      );
      patientId = patientResult.insertId;
    }

    const tokenRows = await query(
      `SELECT IFNULL(MAX(token_number), 0) + 1 AS next_token
       FROM appointments
       WHERE doctor_id = ? AND booking_date = ?`,
      [doctor_id, booking_date]
    );

    const tokenNumber = tokenRows[0].next_token;

    const appointmentResult = await query(
      `INSERT INTO appointments
       (patient_id, doctor_id, booking_date, booking_time, token_number, status)
       VALUES (?, ?, ?, ?, ?, 'Pending')`,
      [patientId, doctor_id, booking_date, booking_time || null, tokenNumber]
    );

    res.status(201).json({
      message: "Appointment booked",
      id: appointmentResult.insertId,
      token_number: tokenNumber,
    });
  })
);

app.get(
  "/api/doctor/appointments/:doctorId",
  auth(["doctor", "admin"]),
  asyncHandler(async (req, res) => {
    const rows = await query(
      `
      SELECT 
        a.id,
        a.booking_date,
        a.booking_time,
        a.token_number,
        a.status,
        p.id AS patient_id,
        p.name AS patient_name,
        p.age,
        p.phone_number,
        p.place
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      WHERE a.doctor_id = ?
      ORDER BY a.booking_date DESC, a.token_number ASC
      `,
      [req.params.doctorId]
    );

    res.json(rows);
  })
);

app.patch(
  "/api/appointments/:id/status",
  auth(["doctor", "admin", "reception"]),
  asyncHandler(async (req, res) => {
    const { status } = req.body;
    const allowed = ["Pending", "Consult", "Done", "Hold", "Cancel"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: "Invalid appointment status" });
    }

    await query("UPDATE appointments SET status = ? WHERE id = ?", [status, req.params.id]);
    res.json({ message: "Appointment status updated" });
  })
);

app.post(
  "/api/consultations/:appointmentId",
  auth(["doctor", "admin"]),
  asyncHandler(async (req, res) => {
    const { patient_id, doctor_id, prescription } = req.body;

    if (!patient_id || !doctor_id || !prescription) {
      return res.status(400).json({ error: "Missing consultation details" });
    }

    await query(
      `INSERT INTO prescriptions
       (appointment_id, patient_id, doctor_id, clinical_notes)
       VALUES (?, ?, ?, ?)`,
      [req.params.appointmentId, patient_id, doctor_id, prescription]
    );

    await query("UPDATE appointments SET status = 'Done' WHERE id = ?", [
      req.params.appointmentId,
    ]);

    res.json({ message: "Consultation saved" });
  })
);

app.get(
  "/api/patients/:patientId/history",
  auth(["doctor", "admin"]),
  asyncHandler(async (req, res) => {
    const rows = await query(
      `
      SELECT 
        pr.created_at,
        pr.clinical_notes,
        d.name AS doctor_name
      FROM prescriptions pr
      LEFT JOIN doctors d ON pr.doctor_id = d.id
      WHERE pr.patient_id = ?
      ORDER BY pr.created_at DESC
      `,
      [req.params.patientId]
    );

    res.json(rows);
  })
);

app.post(
  "/api/admin/credentials",
  auth(["admin"]),
  asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Name, email, password and role are required" });
    }

    const allowedRoles = ["admin", "doctor", "clinic", "lab", "pharmacy", "reception"];
    const cleanRole = role.toLowerCase().trim();

    if (!allowedRoles.includes(cleanRole)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await query(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE name = VALUES(name), password = VALUES(password), role = VALUES(role)`,
      [name, email.toLowerCase().trim(), hashedPassword, cleanRole]
    );

    res.json({ message: "Credentials saved", id: result.insertId });
  })
);

app.use((req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, async () => {
  try {
    await query("SELECT 1");
    console.log(`Dovail Health API running on port ${PORT}`);
    console.log("Database connected");
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
});