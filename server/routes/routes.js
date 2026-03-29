import { Router } from 'express'
import {
    login,
    register
} from '../controller/auth.controller.js'
import {
    getAllTask,
    createTask,
    updateTask,
    deleteTask
} from '../controller/task.controller.js'
import { verifyToken } from '../middlewares/validaterUser.js'
const router = Router()

router.post('/login', login )

router.post('/register', register )

router.get('/tasks', verifyToken, getAllTask )

router.post('/create', verifyToken, createTask )

router.put('/update', verifyToken, updateTask )

router.delete('/delete', verifyToken, deleteTask )

router.get('/verify', verifyToken, (req, res) => {
    res.status(200).json({ message: 'Token is valid' })
})

export default router;