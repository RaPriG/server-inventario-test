import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { validationResult } from 'express-validator'
import { User } from '../models/index.js'
import { created, ok, fail } from '../utils/apiResponse.js'

dotenv.config()

export const register = async (req, res, next) => {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) return fail(res, 422, 'Validación', errors.array())

        const { name, email, password } = req.body
        const exists = await User.findOne({ where: { email } })
        if (exists) return fail(res, 409, 'El correo ya está registrado')


        const user = await User.create({ name, email, password, role: 'CLIENT' })
        return created(res, user, 'Usuario registrado')
    } catch (e) { next(e) }
}


export const login = async (req, res, next) => {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) return fail(res, 422, 'Validación', errors.array())

        const { email, password } = req.body
        const user = await User.findOne({ where: { email } })
        if (!user || !(await user.comparePassword(password))) {
            return fail(res, 401, 'Credenciales inválidas')
        }
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' })
        return ok(res, { token, user }, 'Login exitoso')
    } catch (e) { next(e) }
}