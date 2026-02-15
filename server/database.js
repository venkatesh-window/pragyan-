import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const verboseSqlite = sqlite3.verbose();

const dbPath = path.resolve(__dirname, 'healthcare.db');

const db = new verboseSqlite.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

const initDb = async () => {
    db.serialize(() => {
        // 1. Users Table (Patients & Admins)
        db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      phone TEXT,
      role TEXT DEFAULT 'patient',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

        // 2. Doctors Table
        db.run(`CREATE TABLE IF NOT EXISTS doctors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      specialization TEXT,
      hospital TEXT,
      experience INTEGER,
      fees INTEGER,
      image TEXT,
      rating REAL,
      available_slots TEXT -- stored as JSON string
    )`);

        // 3. Appointments Table
        db.run(`CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER,
      doctor_id INTEGER,
      date TEXT,
      time TEXT,
      status TEXT DEFAULT 'confirmed', -- pending, confirmed, completed
      type TEXT DEFAULT 'offline',
      symptoms TEXT,
      FOREIGN KEY(patient_id) REFERENCES users(id),
      FOREIGN KEY(doctor_id) REFERENCES doctors(id)
    )`);

        // Seed Data (Check if empty then insert)
        db.get("SELECT count(*) as count FROM doctors", [], (err, row) => {
            if (err) {
                console.error("Error reading doctors count", err);
                return;
            }
            if (row.count === 0) {
                console.log("Seeding Database...");
                const doctors = [
                    { name: "Dr. Sarah Smith", email: "sarah.smith@apollo.com", role: "Cardiologist", hosp: "Apollo Hospital", exp: 12, fees: 800, rating: 4.8 },
                    { name: "Dr. Rajesh Kumar", email: "rajesh.kumar@citycare.com", role: "General Physician", hosp: "City Care Clinic", exp: 8, fees: 500, rating: 4.5 },
                    { name: "Dr. Emily Chen", email: "emily.chen@sunshine.com", role: "Pediatrician", hosp: "Sunshine Kids Hospital", exp: 15, fees: 1000, rating: 4.9 },
                    { name: "Dr. Michael Ross", email: "michael.ross@brainspine.com", role: "Neurologist", hosp: "Brain & Spine Center", exp: 20, fees: 1500, rating: 4.9 },
                    { name: "Dr. Anjali Gupta", email: "anjali.gupta@skinglo.com", role: "Dermatologist", hosp: "Skin Glo Clinic", exp: 6, fees: 600, rating: 4.6 },
                    { name: "Dr. Vikram Singh", email: "vikram.singh@orthopro.com", role: "Orthopedist", hosp: "OrthoPro Clinic", exp: 14, fees: 900, rating: 4.7 },
                    { name: "Dr. Priya Menon", email: "priya.menon@entcare.com", role: "ENT Specialist", hosp: "Sound Health ENT Center", exp: 11, fees: 700, rating: 4.8 },
                    { name: "Dr. Arun Verma", email: "arun.verma@mindcare.com", role: "Psychiatrist", hosp: "Mind Care Wellness", exp: 16, fees: 1200, rating: 4.9 },
                    { name: "Dr. Kavya Sharma", email: "kavya.sharma@womenshealth.com", role: "Gynecologist", hosp: "Women's Health Clinic", exp: 10, fees: 800, rating: 4.8 },
                    { name: "Dr. Nikhil Desai", email: "nikhil.desai@visioncare.com", role: "Ophthalmologist", hosp: "Vision Care Hospital", exp: 18, fees: 950, rating: 4.7 }
                ];

                const stmt = db.prepare("INSERT INTO doctors (name, email, specialization, hospital, experience, fees, rating, available_slots, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");

                for (const dr of doctors) {
                    stmt.run(
                        dr.name,
                        dr.email,
                        dr.role,
                        dr.hosp,
                        dr.exp,
                        dr.fees,
                        dr.rating,
                        JSON.stringify(["10:00 AM", "10:30 AM", "11:00 AM", "04:00 PM", "04:30 PM"]),
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${dr.name.replace(" ", "")}`
                    );
                }
                stmt.finalize();
                console.log("Doctors seeded.");
            }
        });
    });
};

export default db;
