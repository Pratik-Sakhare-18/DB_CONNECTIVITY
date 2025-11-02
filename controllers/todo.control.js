

const getTodos = (req, res) => {
    
    try {
        return res.status(200).json({ todos: TODOS });
    } catch (error) {
       return res.status(500).json({ error: error.message });
    }

}

export { getTodos };