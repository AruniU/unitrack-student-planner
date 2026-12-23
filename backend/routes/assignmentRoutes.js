const express = require('express');

const router = express.Router();

const {
    getAssignments,
    createAssignment,
    updateAssignment,
    deleteAssignment
} = require('../controllers/assignmentController');

// Get all assignments
router.get('/', getAssignments);

// Create a new assignment
router.post('/', createAssignment);

// Update an existing assignment
router.put('/:id', updateAssignment);

// Delete an assignment
router.delete('/:id', deleteAssignment);

module.exports = router;
