import mongoose from "mongoose";

const taskShema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    completed: {
        type: Boolean,
        default: false
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium" 
    },
}, { timestamps: true });

const Task = mongoose.model("Task", taskShema);

export default Task;