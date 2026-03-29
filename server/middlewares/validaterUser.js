import jwt from 'jsonwebtoken'

const verifyToken = async(req, res, next) => {
    const token = await req.header('token')
    try {
        const verifyToken = jwt.verify(token, process.env.SECRET_TOKEN)
        req.user = verifyToken
        next()
    } catch (err) {
        res.status(401).json({ message: 'Invalid token' })
    }
}

export {
    verifyToken
}