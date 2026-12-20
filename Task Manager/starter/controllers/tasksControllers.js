const Task = require('../models/TaskSchema');
const asyncWrapper = require('../middleware/async');
const { createCustomError ,CustomAPIError } = require('../errors/custom-error');

const getAllTasks = asyncWrapper(async (req, res) => {
        const tasks = await Task.find({});
        res.status(200).json({ tasks });   // { tasks: [...] }
});


const createTask = asyncWrapper(async (req, res) => {

        const { name, completed } = req.body;
        const newTask = new Task({ name, completed });
        await newTask.save();
        res.status(201).json({ message: 'Task created successfully', task: newTask });

});

const getTask = asyncWrapper(async (req, res , next) => {
    const { id } = req.params;
    const task = await Task.findById(id);
        if (!task) {
            const error = createCustomError(`Task with id ${id} not found`, 404);
            return next(error);
        
        }
        res.status(200).json(task);
});
   
const updateTask = asyncWrapper(async (req, res) => {
        const { id } = req.params;
        const { name, completed } = req.body;
        const updatedTask = await Task.findByIdAndUpdate(id, { name, completed }, { new: true, runValidators: true });
        if (!updatedTask) {
            const error = createCustomError(`Task with id ${id} not found`, 404);
            return next(error);
            
        }
        res.status(200).json({ message: 'Task updated successfully', task: updatedTask });
});

const deleteTask = asyncWrapper(async (req, res) => {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) {
            const error = createCustomError(`Task with id ${id} not found`, 404);
            return next(error );
        }
        res.status(200).json({ message: 'Task deleted successfully', task: deletedTask });
});

module.exports = {
    getAllTasks,
    createTask,
    getTask,
    updateTask,
    deleteTask
};