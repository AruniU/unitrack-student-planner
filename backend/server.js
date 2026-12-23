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

// Connect to MongoDB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
