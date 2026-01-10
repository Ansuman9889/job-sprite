const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const jobRoutes = require('./routes/jobRoutes');
const resumeRoutes = require('./routes/resumeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - Origin: ${req.headers.origin}`);
    next();
});

app.use(cors({
    origin: function (origin, callback) {
        // Allow all origins
        return callback(null, true);
    },
    credentials: true
}));
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = 'mongodb+srv://greatassassin98_db_user:ansuman12345@cluster0.3clxjj7.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

const authRoutes = require('./routes/authRoutes');

// Routes
app.use('/auth', authRoutes);
app.use('/api', resumeRoutes);
app.use('/api', jobRoutes);

app.get('/', (req, res) => {
    const platforms = ['naukri', 'internshala', 'shine', 'prosple', 'foundit', 'unstop', 'apna', 'instahyre'];
    res.send('Job Aggregation Server is running. Available endpoints: ' + platforms.map(p => `/${p}`).join(', ') + ', POST /generate-resume');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    res.status(500).json({
        message: 'An unhandled error occurred',
        error: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});
