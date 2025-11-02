import express, { json } from "express";
import { config } from "dotenv";
config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(json());

// == CONTROLLERS == //
import { getTodos } from "./controllers/todo.control.js";
import connectDB from "./config/connectDB.js";
import TODO  from "./models/todo.model.js";

app.get("/todos", getTodos);

app.get("/getTodo", (req, res) => {
    const todos = TODO.find({});
    console.log(todos);
});

app.get("/health", (req, res) => {
    return res.status(200).json({ message: "Server is running healthy" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    connectDB();
});