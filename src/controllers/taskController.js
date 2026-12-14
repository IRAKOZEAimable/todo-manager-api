import { prisma } from "../config/db.js";

// creating a task
export const createTask = async (req, res) => {
     const { title, description, priority } = req.body;
    try {
        const task = await prisma.task.create({
        data: { title, description, priority, userId: req.user.id },
    });
    res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// getting all tasks
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            where: {
                userId: req.user.id
            }
        });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// get specific Task
export const getTaskById = async (req, res) => {
    const {id} = req.params;
    try {
        const task = await prisma.task.findUnique({
            where: { id: parseInt(id) },
        });
        
        if (task) {
            res.json(task);
        } else {
            res.status(404).json({ error: "Task not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// update a task
export const updateTask = async (req, res) => {
    const {id} = req.params;
    const { title, description, priority } = req.body
    try {
        const task = await prisma.task.update({
            where: { id: parseInt(id) },
            data: {  title, description, priority, userId: req.user.id},
        });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// delete a specific Task
export const deleteTask = async (req, res) => {
    const {id} = req.params;
    try {
        await prisma.task.delete({
            where: { id: parseInt(id) },
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
