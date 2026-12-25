const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [150, 'Title cannot be longer than 150 characters']
    },

    subject: {
        type: String,
        required: [true, 'Subject is required'],
        trim: true,
        maxlength: [100, 'Subject cannot be longer than 100 characters']
    },

    dueDate: {
        type: Date,
        required: [true, 'Due date is required']
    },

    status: {
        type: String,
        enum: {
            values: ['Pending', 'In Progress', 'Completed'],
            message: 'Status must be Pending, In Progress or Completed'
        },
        default: 'Pending'
    }
}, {
    timestamps: true
});

const Assignment = mongoose.model('Assignment', assignmentSchema);

module.exports = Assignment;
