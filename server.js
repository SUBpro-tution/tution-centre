// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB (Replace with your URI)
mongoose.connect('mongodb://localhost:27017/tuitionDB');

// Simple Schema for a Student
const StudentSchema = new mongoose.Schema({
    name: String,
    grade: String,
    subject: String,
    enrolledDate: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', StudentSchema);

// API Routes
app.get('/api/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.post('/api/students', async (req, res) => {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).send("Student Added!");
});

app.listen(5000, () => console.log("Server running on port 5000"));
