import TODO from "../models/todo.model.js";

const getTodo = async (req, res) => {
    {
        try {
            let allTodos = await TODO.find({});
            return res.status(200).json({ data: allTodos, Message: "Todos fetched successfully", success: true });
        } catch (error) {
            return res.status(500).json({ data: null, Message: error.message, success: false });
        }
    }
}

// add todo //

const addTodo = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ data: null, Message: "All fields are required", success: false });
        }

        let createTodo = await TODO.create({ title: title, description: description });
        let saveTodo = await createTodo.save();

        if (saveTodo) {
            return res.json({ data: saveTodo, Message: "Todo added successfully", success: true });
        }

        return res.status(500).json({ data: null, Message: "Failed to add todo", success: false });
    }
    catch (error) {
        return res.status(500).json({ data: null, Message: error.message, success: false });
    }
}

// get todo by id //

const getTodoById = async (req, res) => {

    try {
         let { id } = req.params;

        if(!id){
            return res.status(400).json({ data: null, Message: "ID is required", success: false });
        }

        let todo = await TODO.findById(id);

        if(!todo){
            return res.status(404).json({ data: null, Message: "Todo not found", success: false });
        }

        return res.status(200).json({ data: todo, Message: "Todo fetched successfully", success: true });

    } catch (error) {
        return res.status(500).json({ data: null, Message: error.message, success: false });
    }
}

//update todo status //

const updateTodoStatus = async (req, res) => {

    try {
        let {id} = req.params;

        if(!id){
            return res.status(400).json({ data: null, Message: "ID is required", success: false });
        }

        let finded = await TODO.findOne({"_id": id});
        finded.isComplete = !finded.isComplete;
        await finded.save();

        return res.status(200).json({ data: finded, Message: "Todo status updated successfully", success: true });


    } catch (error) {
        return res.status(500).json({ data: null, Message: error.message, success: false });
    }
}

// delete todo by id //

const deleteTodoById = async (req, res) => {
    try {
        let {id} = req.params;

        if(!id){
              return res.status(400).json({ data: null, Message: "ID is required", success: false });
        }

        let deletetodo = await TODO.deleteOne({"_id": id});
        return res.status(200).json({ data: deletetodo, Message: "Todo deleted successfully", success: true });

    } catch (error) {
        return res.status(200).json({ data: null, Message: error.message, success: false });
    }
}

export { getTodo, addTodo , getTodoById, updateTodoStatus , deleteTodoById };