import express from "express";
import connectDb from "./config/db.js";
import { createTask, deleteTaskById, getTaskById, updateTaskById} from "./controllers/taskController.js";
import { getTasks } from "./controllers/taskController.js";

const app = express();

connectDb();

app.use(express.json());

app.post("/tasks", createTask);

app.get("/tasks", getTasks);

app.get("/tasks/:id", getTaskById);

app.put("/tasks/:id", updateTaskById);

app.delete("/tasks/:id", deleteTaskById);


app.listen(4300, () => {
    console.log("Server is running on http://localhost:4300")
});


// const tasks = [
//     {id: 1, title: "Reading Bible", description:"This is Bible study", priority:"high", completed: true},
//     {id: 2, title: "Learn Full Stack", description:"Here I improve software development skills ", priority:"high", completed: false},
//     {id: 3, title: "SPORT", description:"This helps me to live healthier", priority:"medium", completed: true}
// ];

// app.get("/tasks", (req, res) => {
//     res.status(200).json(tasks);
// });

// // GET TASK BY ID
// app.get("/tasks/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const task = tasks.find(task => task.id === id);

//     if(!task) {
//         return res.status(404).json({message: "Could not find a task with id of " + id })
//     }

//     res.json(task);

// })

// // CREATE A TASK
// app.post("/tasks", (req, res) => {
//     const newTask = {
//         id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
//         title: req.body.title,
//         description: req.body.description,
//         priority: req.body.priority,
//         completed: req.body.completed
//     }

//     tasks.push(newTask);

//     res.status(200).json({
//         message: "Task created successfully",
//         task: newTask
//     });
// });

// // Update a task partially 
// app.patch("/tasks/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const task = tasks.find(task => task.id === id);

//     if(!task) {
//         res.status(404).json({message: "could not find a task with id of " + id});
//     }

//     Object.assign(task, req.body);

//     res.json({
//         message: "Task updated successfully",
//         task: task
//     });

// });

// // Update the entire task
// app.put("/tasks/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const taskIndex = tasks.findIndex(task => task.id === id);

//     if(taskIndex === -1) {
//         res.status(404).json({ message: "Task not found"});
//     }

//     const updatedTask = {
//         id: id,
//         title: req.body.title,
//         description: req.body.description,
//         priority: req.body.priority,
//         completed: req.body.completed,
//     }

//     tasks[taskIndex] = updatedTask;

//     res.status(200).json({
//         message: "Task updated successfully",
//         task: updatedTask
//     })

// })

// // DELETE A TASK
// app.delete("/tasks/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const taskIndex = tasks.findIndex(task => task.id === id);

//     if(taskIndex === -1) {
//         res.status(404).json({ message: "Task not found"});
//     }

//     const deleteTask = tasks.splice(taskIndex, 1);

//     res.status(200).json({
//         message: "Task deleted successfully",
//         task: deleteTask[0]
//     });
// });



