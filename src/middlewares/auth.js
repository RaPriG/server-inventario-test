import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { User } from '../models/index.js'


dotenv.config()


export const auth = async (req, res, next) => {
    try {
        const header = req.headers.authorization || ''
        const token = header.startsWith('Bearer ') ? header.slice(7) : null
        if (!token) return res.status(401).json({ success: false, message: 'Token requerido' })
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findByPk(payload.id)
        if (!user) return res.status(401).json({ success: false, message: 'Usuario no válido' })
        req.user = user
        next()
    } catch (e) {
        return res.status(401).json({ success: false, message: 'Token inválido' })
    }
}