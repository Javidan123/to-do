import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../model/User.js'
import userAccountValidation from '../validation/userAccountValidation.js'
import userRegisterValidation from '../validation/userRegisterValidation.js'

const login = async(req, res) => {
    try {
        const body = req.body

        if (!body) {
            return res.status(400).json({ message: 'Empty form' })
        }

        const { error } = userAccountValidation(body)
        if (error) {
            return res.status(409).json({ message: error.details[0].message })
        }

        const user = await User.findOne({ username: body.username })
        if (!user) {
            return res.status(401).json({ message: 'Username or password is wrong!' })
        }

        const isMatch = await bcrypt.compare(body.password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Username or password is wrong!' })
        }

        const token = jwt.sign({_id: user._id}, process.env.SECRET_TOKEN, { expiresIn: '1h' })
        res.status(200).header('Authorization', token).json({ message: 'Welcome' })
    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}

const register = async(req, res) => {
    try {
        const body = req.body

        if (!body) {
            return res.status(400).json({ message: 'Empty form' })
        }

        const { error } = userRegisterValidation(body)
        if (error) {
            return res.status(409).json({ message: error.details[0].message })
        }

        const exists = await User.findOne({
            $or: [{ email: body.email }, { username: body.username }]
        })

        if (exists) {
            return res.status(409).json({ message: 'User already exists' })
        }
        
        const salt = await bcrypt.genSalt(12)
        const hashPassword = await bcrypt.hash(body.password, salt)

        const newUser = new User({
            email: body.email,
            username: body.username,
            password: hashPassword
        })

        const saveUser = await newUser.save()
        if (!saveUser) {
            return res.status(400).json({ message: 'User is not saved' })
        }

        res.status(201).json({ message: 'User saved' })
    } catch (err) {
        res.status(500).json({ message: 'Server error' })
    }
}

export {
    login,
    register
}