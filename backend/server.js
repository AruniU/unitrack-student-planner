const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const assignmentRoutes = require('./routes/assignmentRoutes');

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to UniTrack Backend!');
});

// Assignment routes
app.use('/api/assignments', assignmentRoutes);

// Unknown routes: reply with a clear 404 message
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Last-resort error handler (e.g. badly formatted JSON in a request)
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON in request body' });
    }

    console.error('Unexpected server error:', error);
    res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

// Connect to MongoDB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
