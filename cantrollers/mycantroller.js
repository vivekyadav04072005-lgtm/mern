import MyTodoModel from "../models/mymodel.js";

export const createTodo = async (req,res) => {
    try {
        const data = MyTodoModel.create(req.body);
        return res.status(201).json(data);
    }
    catch (err) {}
    res.status(500).json({ msg: err.message});
};
  
export const getAllTodos = async (req,res) => {
    try {
        const data = await MyTodoModel.find({});
        return res.status(200).json(data);
    }catch (err) {
        res.status(500).json({ msg: err.message});
    }
};
