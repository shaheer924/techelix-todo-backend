const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: ["Personal", "Professional"],
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    dueDate: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

taskSchema.index({
    userId: 1,
    category: 1
});
const Tasks = mongoose.model("Tasks", taskSchema)

module.exports = Tasks