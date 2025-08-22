import { Router } from 'express'
import { createPurchase, listAllPurchases, getInvoice } from '../controllers/purchases.controller.js'
import { auth } from '../middlewares/auth.js'
import { purchaseRules } from '../validators/purchase.validators.js'
import { validateRol } from '../middlewares/validateRol.js'
import { validationResult } from 'express-validator'
const router = Router()


/**
* @api {post} /purchases/new Crear compra
* @apiName CreatePurchase
* @apiGroup 3. CLIENTE
*
* @apiHeader {String} Authorization Token de usuario
* @apiHeaderExample {json} Header-Example:
*     { 
*       "Authorization": "Bearer codeToken
*     }
* @apiBody {Object[]} items Lista de productos a comprar
* @apiBody {Number} items.productId ID del producto
* @apiBody {Number} items.quantity Cantidad del producto
* 
* @apiSuccess {Number} purchaseId ID de la compra creada
* @apiSuccess {String} message Mensaje de confirmación
*/
router.post('/new', auth, purchaseRules, (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() })
    return createPurchase(req, res, next)
})


/**
* @api {get} /purchases/list Historial de compras del cliente
* @apiName MyPurchases
* @apiGroup 2. ADMINISTRADOR
* @apiHeader {String} Authorization Token de usuario
* @apiHeaderExample {json} Header-Example:
*     { 
*       "Authorization": "Bearer codeToken
*     }
* @apiSuccess {Number} purchaseId ID de la compra
* @apiSuccess {String} date Fecha de la compra
* @apiSuccess {Object} client Cliente que realizó la compra
* @apiSuccess {Number} client.id ID del cliente
* @apiSuccess {String} client.name Nombre del cliente
* @apiSuccess {String} client.email Email del cliente
* @apiSuccess {Object[]} items Lista de productos comprados
* @apiSuccess {String} items.name Nombre del producto
* @apiSuccess {Number} items.quantity Cantidad del producto
* @apiSuccess {Float} items.unitPrice Precio unitario del producto
* @apiSuccess {String} items.subtotal Precio total del producto
* @apiSuccess {Float} total Total de la compra
* @apiSuccessExample {json} Ejemplo de respuesta:
* {
*   "success": true,
*   "message": "Compras de clientes",
*   "data": [
*     {
*       "id": 1,
*       "date": "2025-08-21T20:06:36.010Z",
*       "client": {
*         "id": 2,
*         "name": "Rafael Cliente",
*         "email": "cliente@gmail.com"
*       },
*       "items": [
*         {
*           "name": "Producto de prueba 002",
*           "quantity": 5,
*           "unitPrice": "20.50",
*           "subtotal": "102.50"
*         },
*         {
*           "name": "Producto de prueba update 003",
*           "quantity": 10,
*           "unitPrice": "56.00",
*           "subtotal": "560.00"
*         }
*       ],
*       "total": "662.50"
*     }
*   ]
* }
*/
router.get('/list', auth, validateRol('ADMIN'), listAllPurchases)


/**
 * @api {get} /purchases/invoice/:id Consultar factura por ID de compra
 * @apiName GetInvoice
 * @apiGroup 3. CLIENTE

 * @apiPermission client
 * @apiDescription Obtener la factura de una compra
 * @apiHeader {String} Authorization Token de autenticación
 * @apiHeaderExample {json} Header-Example:
 *     {
 *       "Authorization": "Bearer codeToken
 *     }
 * 
 * @apiparam {Number} id ID de la factura de compra
 * 
 * @apiSuccess {Number} purchaseId ID de la compra
 * @apiSuccess {String} date Fecha de la compra
 * @apiSuccess {Object} client Cliente que realizó la compra
 * @apiSuccess {Number} client.id ID del cliente
 * @apiSuccess {String} client.name Nombre del cliente
 * @apiSuccess {String} client.email Email del cliente
 * @apiSuccess {Object[]} items Lista de productos comprados
 * @apiSuccess {String} items.name Nombre del producto
 * @apiSuccess {Number} items.quantity Cantidad del producto
 * @apiSuccess {Float} items.unitPrice Precio unitario del producto
 * @apiSuccess {String} items.subtotal Precio total del producto
 * @apiSuccess {Float} total Total de la compra
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * {
 *   "success": true,
 *   "message": "Compras de clientes",
 *   "data": [
 *     {
 *       "id": 1,
 *       "date": "2025-08-21T20:06:36.010Z",
 *       "client": {
 *         "id": 2,
 *         "name": "Rafael Cliente",
 *         "email": "cliente@gmail.com"
 *       },
 *       "items": [
 *         {
 *           "name": "Producto de prueba 002",
 *           "quantity": 5,
 *           "unitPrice": "20.50",
 *           "subtotal": "102.50"
 *         }
 *       ],
 *       "total": "102.50"
 *     }
 *   ]
 * }
 */
router.get('/invoice/:id', auth, validateRol('CLIENT'), getInvoice)


export default router
