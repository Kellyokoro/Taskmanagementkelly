const Task = require('../models/Task')


exports.createTask = async (req, res, next) => {
    try {
   
        req.body.user = req.user.id

        const task = await Task.create(req.body)

        res.status(201).json({ success: true, data: task })
    } catch (error) {
        next(error)
    }
}


exports.getTasks = async (req, res, next) => {
    try {
        
        const tasks = await Task.find({ user: req.user.id })

        res.status(200).json({ success: true, count: tasks.length, data: tasks })
    } catch (error) {
        next(error)
    }
}


exports.updateTask = async (req, res, next) => {
    try {
        let task = await Task.findById(req.params.id)

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' })
        }

        // SECURITY CHECK: Make sure the person trying to update the task actually owns it!
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized to update this task' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        })

        res.status(200).json({ success: true, data: task })
    } catch (error) {
        next(error)
    }
}


exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id)

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' })
        }

        
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized to delete this task' })
        }

        await task.deleteOne()

        res.status(200).json({ success: true, data: {} })
    } catch (error) {
        next(error)
    }
};