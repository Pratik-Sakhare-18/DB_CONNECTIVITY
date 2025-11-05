import express, { json } from "express";
import { config } from "dotenv";
config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(json());

// == CONTROLLERS == //
import connectDB from "./config/connectDB.js";
import TODO from "./models/todo.model.js";
import mongoose from "mongoose";

// ==Middlewares== //


// ==My Controllers== //
import { getTodo } from "./controllers/todo.control.js";
import { addTodo } from "./controllers/todo.control.js";
import { getTodoById } from "./controllers/todo.control.js";
import { updateTodoStatus } from "./controllers/todo.control.js";
import { deleteTodoById } from "./controllers/todo.control.js";

// ==ROUTES== //
app.get("/gettodo", getTodo);
app.post("/addtodo", addTodo);
app.get("/gettodo/:id", getTodoById);
app.get("/updatetodostatus/:id", updateTodoStatus);
app.delete("/deletetodo/:id", deleteTodoById);



app.get("/health", (req, res) => {
    return res.status(200).json({ message: "Server is running healthy" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    connectDB();
});