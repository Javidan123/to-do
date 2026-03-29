import User from '../model/User.js'
import userTaskValidation from '../validation/userTaskValidation.js'

const getAllTask = async(req, res) => {
    try {
        const id = req.user._id

        const user = await User.findOne({ _id: id })
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        res.status(200).json({ message: 'Tasks', tasks: user.tasks })

    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}

const createTask = async(req, res) => {
    try {
        const id = req.user._id
        const { title } = req.body

        const task = {
            title,
            isDone: false
        }

        const { error } = userTaskValidation(task)
        if (error) {
            return res.status(409).json({ message: error.details[0].message })
        }
        
        const updateUser = await User.findByIdAndUpdate(
            id, 
            { $push: { tasks: task }},
            { new: true }  
        )

        if (!updateUser) {
            return res.status(404).json({ message: 'User not found' })
        }

        res.status(201).json({ message: 'Task created', task: {
            _id: updateUser.tasks[updateUser.tasks.length - 1]._id,
            title: task.title,
            isDone: task.isDone
        } })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

const updateTask = async(req, res) => {
    try {
        const id = req.user._id
        const { taskId, title, isDone } = req.body

        const task = {
            title,
            isDone
        }

        const { error } = userTaskValidation(task)
        if (error) {
            return res.status(409).json({ message: error.details[0].message })
        }

        const updateUser = await User.findOneAndUpdate(
            {
                _id: id,
                'tasks._id': taskId
            },
            {
                $set: {
                    'tasks.$.title': title,
                    'tasks.$.isDone': isDone
                }
            },
            { new: true }
        )

        if (!updateUser) {
            return res.status(404).json({ message: 'Task not found' })
        }

        res.status(201).json({ message: 'Task updated', task })

    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}

const deleteTask = async(req, res) => {
    try {
        const id = req.user._id
        const { taskId } = req.body

        const updateUser = await User.findOneAndUpdate(
            { 
                _id: id ,
                'tasks._id': taskId
            },
            { $pull: { tasks: { _id: taskId }}},
            { new: true }
        )

        if (updateUser.modifiedCount) {
            return res.status(404).json({ message: 'Task not found' })
        }

        res.status(200).json({ message: 'Task deleted' })

    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}

export {
    getAllTask,
    createTask,
    updateTask,
    deleteTask
}