import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from './database.js'; // Note the .js extension is required in ESM

const app = express();
const PORT = 5000;
const SECRET_KEY = "my_super_secret_healthcare_key";

app.use(cors());
app.use(express.json());

// === AUTHENTICATION API ===

// Register
app.post('/api/auth/register', (req, res) => {
    const { firstName, lastName, email, phone, password } = req.body;
    const name = `${firstName} ${lastName}`;

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) return res.status(500).json({ error: 'Server error during hashing' });

        // Check if user exists first to avoid crashing on UNIQUE constraint
        db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
            if (row) return res.status(400).json({ error: 'Email already exists' });

            const sql = `INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)`;
            db.run(sql, [name, email, phone, hash], function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                const token = jwt.sign({ id: this.lastID, name, email }, SECRET_KEY);
                res.json({ token, user: { id: this.lastID, name, email } });
            });
        });
    });
});

// Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (err) return res.status(500).json({ error: 'Server error' });
        if (!user) return res.status(400).json({ error: 'User not found' });

        bcrypt.compare(password, user.password, (err, match) => {
            if (!match) return res.status(401).json({ error: 'Invalid credentials' });

            const token = jwt.sign({ id: user.id, name: user.name, email }, SECRET_KEY);
            res.json({ token, user: { id: user.id, name: user.name, email } });
        });
    });
});

// === DATA API ===

// Get All Doctors
app.get('/api/doctors', (req, res) => {
    db.all("SELECT * FROM doctors", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        try {
            const doctors = rows.map(d => ({
                ...d,
                available_slots: d.available_slots ? JSON.parse(d.available_slots) : []
            }));
            res.json(doctors);
        } catch {
            res.status(500).json({ error: 'Data parsing error' });
        }
    });
});

// Book Appointment
app.post('/api/appointments', (req, res) => {
    const { userId, doctorId, date, time, symptoms } = req.body;
    // In a real app we would verify token here
    const sql = `INSERT INTO appointments (patient_id, doctor_id, date, time, symptoms) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [userId, doctorId, date, time, symptoms], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, id: this.lastID });
    });
});

// Get User Appointments
app.get('/api/appointments/:userId', (req, res) => {
    const sql = `
        SELECT a.id, a.date, a.time, a.status, d.name as doctor_name, d.hospital, d.specialization 
        FROM appointments a 
        JOIN doctors d ON a.doctor_id = d.id 
        WHERE a.patient_id = ?
        ORDER BY a.id DESC`;

    db.all(sql, [req.params.userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
