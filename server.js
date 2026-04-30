const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows parsing of JSON data from frontend

// MongoDB Connection
// Replace the URI with your local MongoDB string or Atlas URI
const mongoURI = "mongodb://localhost:27017/mca_auth_db"; 
mongoose.connect(mongoURI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.log("MongoDB connection error:", err));

// Basic Route for testing
app.get('/', (req, res) => {
    res.send("Backend Server is Running");
});

// Import Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});