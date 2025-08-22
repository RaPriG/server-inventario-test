import { Router } from 'express'
import { register, login } from '../controllers/auth.controller.js'
import { registerRules, loginRules } from '../validators/auth.validators.js'
import { validationResult } from 'express-validator'


const router = Router()

/**
* @api {post} /auth/register Nuevo cliente
* @apiName Register
* @apiGroup 3. CLIENTE
* @apiBody {String} name
* @apiBody {String} email
* @apiBody {String} password
* @apiSuccess {Boolean} success
* @apiSuccess {String} message
* @apiSuccess {Object} data
* @apiSuccessExample {json} Success response
*{
*  "success": true,
*  "message": "Usuario registrado",
*  "data": {
*    "id": 3,
*    "name": "Rafael Cliente 002",
*    "email": "cliente2@gmail.com",
*    "role": "CLIENT",
*    "updatedAt": "2025-08-21T18:41:43.780Z",
*    "createdAt": "2025-08-21T18:41:43.780Z"
*  }
*}
*/
router.post('/register', registerRules, (req, res, next) => {
    console.log("ENTRANDO");
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() })
    return register(req, res, next)
})


/**
* @api {post} /auth/login Login
* @apiName Login
* @apiGroup 1. AUTH
* @apiBody {String} email
* @apiBody {String} password
* @apiSuccessExample {json} Ejemplo de respuesta exitosa:
*{
*  "success": true,
*  "message": "Login exitoso",
*  "data": {
*    "token": "codeToken",
*    "user": {
*      "id": 1,
*      "name": "Admin",
*      "email": "admin@admin.com",
*      "role": "ADMIN",
*      "createdAt": "2025-08-21T04:18:32.595Z",
*      "updatedAt": "2025-08-21T04:18:32.595Z"
*    }
*  }
}
*/
router.post('/login', loginRules, (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() })
    return login(req, res, next)
})


export default router