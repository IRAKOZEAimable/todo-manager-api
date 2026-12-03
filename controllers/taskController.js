import Task from "../models/Task.js";

export const createTask = async (req, res) => {
    try {
        const { title, description, completed, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            completed,
            priority
        });

        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
} 

export const getTasks = async () => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}