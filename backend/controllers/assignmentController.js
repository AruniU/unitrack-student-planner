const mongoose = require('mongoose');
const Assignment = require('../models/Assignment');

// The only fields a user is allowed to set on an assignment.
// Anything else sent in the request (e.g. _id, createdAt) is ignored.
const ALLOWED_FIELDS = ['title', 'subject', 'dueDate', 'status'];

function pickAllowedFields(body = {}) {
    const data = {};

    ALLOWED_FIELDS.forEach((field) => {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    });

    return data;
}

// Sends a clear error response.
// Problems with the user's data get a 400 with a helpful message.
// Unexpected server problems get a 500 with a general message,
// and the real details are only printed in the server terminal.
function handleError(res, error, action) {
    if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map((err) =>
            err.name === 'CastError'
                ? `Invalid value for ${err.path}`
                : err.message
        );

        return res.status(400).json({ message: messages.join('. ') });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            message: `Invalid value for ${error.path}`
        });
    }

    console.error(`Error ${action}:`, error);

    return res.status(500).json({
        message: `Something went wrong while ${action}. Please try again.`
    });
}

// Returns true if the id has the correct MongoDB format.
function isValidId(id) {
    return mongoose.isValidObjectId(id);
}

// Get all assignments
const getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find();

        res.json(assignments);
    } catch (error) {
        handleError(res, error, 'fetching assignments');
    }
};

// Create a new assignment
const createAssignment = async (req, res) => {
    try {
        const newAssignment = new Assignment(pickAllowedFields(req.body));

        const savedAssignment = await newAssignment.save();

        res.status(201).json(savedAssignment);
    } catch (error) {
        handleError(res, error, 'creating the assignment');
    }
};

// Update an existing assignment
const updateAssignment = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid assignment ID' });
    }

    try {
        const updatedAssignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            pickAllowedFields(req.body),
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!updatedAssignment) {
            return res.status(404).json({
                message: 'Assignment not found'
            });
        }

        res.json(updatedAssignment);

    } catch (error) {
        handleError(res, error, 'updating the assignment');
    }
};

// Delete an assignment
const deleteAssignment = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid assignment ID' });
    }

    try {
        const deletedAssignment = await Assignment.findByIdAndDelete(
            req.params.id
        );

        if (!deletedAssignment) {
            return res.status(404).json({
                message: 'Assignment not found'
            });
        }

        res.json({
            message: 'Assignment deleted successfully'
        });

    } catch (error) {
        handleError(res, error, 'deleting the assignment');
    }
};

module.exports = {
    getAssignments,
    createAssignment,
    updateAssignment,
    deleteAssignment
};
