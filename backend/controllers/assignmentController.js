const Assignment = require('../models/Assignment');

// Get all assignments
const getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find();

        res.json(assignments);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching assignments',
            error: error.message
        });
    }
};

// Create a new assignment
const createAssignment = async (req, res) => {
    try {
        const newAssignment = new Assignment({
            title: req.body.title,
            subject: req.body.subject,
            dueDate: req.body.dueDate,
            status: req.body.status
        });

        const savedAssignment = await newAssignment.save();

        res.status(201).json(savedAssignment);
    } catch (error) {
        res.status(500).json({
            message: 'Error creating assignment',
            error: error.message
        });
    }
};


// Update an existing assignment
const updateAssignment = async (req, res) => {
    try {
        const updatedAssignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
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
        res.status(500).json({
            message: 'Error updating assignment',
            error: error.message
        });
    }
};


// Delete an assignment
const deleteAssignment = async (req, res) => {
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
        res.status(500).json({
            message: 'Error deleting assignment',
            error: error.message
        });
    }
};

module.exports = {
    getAssignments,
    createAssignment,
    updateAssignment,
    deleteAssignment
};
