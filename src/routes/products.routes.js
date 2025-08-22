import { Router } from 'express'
import { auth } from '../middlewares/auth.js'
import { validateRol } from '../middlewares/validateRol.js'
import { productRules } from '../validators/product.validators.js'
import { validationResult } from 'express-validator'
import { createProduct, deleteProduct, getProduct, listProducts, updateProduct } from '../controllers/products.controller.js'


const router = Router()

/**
* @api {get} /products Historial de productos comprados
* @apiName ListProducts
* @apiGroup 3. CLIENTE
 * @apiSuccess {Boolean} success Indica si la operación fue exitosa
 * @apiSuccess {String} message Mensaje de resultado
 * @apiSuccess {Object} data Objeto con la información del producto
 * @apiSuccess {Number} data.id ID de la compra
 * @apiSuccess {Number} data.id ID del producto
 * @apiSuccess {String} data.name Nombre del producto
 * @apiSuccess {Number} data.quantity Cantidad disponible
 * @apiSuccess {String} data.createdAt Fecha de creación en la base de datos
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 * {
 *   "success": true,
 *   "message": "OK",
 *   "data": [
 *       {
 *       "purchaseId": 1,
 *       "id": 2,
 *       "name": "Producto de prueba 002",
 *       "quantity": 5,
 *       "createdAt": "2025-08-21T20:06:36.010Z"
 *       },
 *       {
 *       "purchaseId": 1,
 *       "id": 3,
 *       "name": "Producto de prueba update 003",
 *       "quantity": 10,
 *       "createdAt": "2025-08-21T20:06:36.010Z"
 *       },
 *       {
 *       "purchaseId": 3,
 *       "id": 1,
 *       "name": "Producto de prueba 001",
 *       "quantity": 1,
 *       "createdAt": "2025-08-21T21:16:19.990Z"
 *       }
 *   ]
 * }
*/
router.get('/',auth, validateRol('CLIENT'), listProducts)

/**
* @api {post} /products/new Crear producto
* @apiName CreateProduct
* @apiGroup 2. ADMINISTRADOR
* @apiHeader {string} authorization Bearer token
* @apiHeaderExample {json} Header-Example:
*     { 
*       "Authorization": "Bearer codeToken
*     }
* @apiPermission Admin
* @apiBody {string} lotNumber Número de lote del producto
* @apiBody {string} name Nombre del producto
* @apiBody {float} price Precio del producto
* @apiBody {int} quantity Cantidad a comprar
*
* @apiSuccess {Boolean} success Indica si la operación fue exitosa
* @apiSuccess {String} message Mensaje de resultado
* @apiSuccess {Object} data Objeto con la información del producto
* @apiSuccess {Number} data.id ID del producto
* @apiSuccess {String} data.lotNumber Número de lote del producto
* @apiSuccess {String} data.name Nombre del producto
* @apiSuccess {String} data.price Precio del producto
* @apiSuccess {Number} data.quantity Cantidad disponible
* @apiSuccess {String} data.entryDate Fecha de ingreso al inventario
* @apiSuccess {String} data.createdAt Fecha de creación en la base de datos
* @apiSuccess {String} data.updatedAt Fecha de última actualización
* @apiSuccessExample {json} Ejemplo de respuesta:
*   {
*    "success": true,
*    "message": "Producto creado",
*    "data": {
*      "id": 5,
*      "lotNumber": "LOT-2025-08",
*      "name": "Producto de prueba 004",
*      "price": "57.00",
*      "quantity": 80,
*      "entryDate": "2025-08-21",
*      "updatedAt": "2025-08-21T20:19:11.317Z",
*      "createdAt": "2025-08-21T20:19:11.317Z"
*    }
*  }
*/

router.post('/new', auth, validateRol('ADMIN'), productRules, (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() })
    return createProduct(req, res, next)
})

/**
 * @api {get} /products/:id Obtener producto por ID (Admin, Cliente)
 * @apiName GetProduct
 * @apiGroup 4. PRODUCTOS
 *
 * @apiParam {Number} id ID del producto que se quiere obtener
 *
 * @apiSuccess {Boolean} success Indica si la operación fue exitosa
 * @apiSuccess {String} message Mensaje de resultado
 * @apiSuccess {Object} data Objeto con la información del producto
 * @apiSuccess {Number} data.id ID del producto
 * @apiSuccess {String} data.lotNumber Número de lote del producto
 * @apiSuccess {String} data.name Nombre del producto
 * @apiSuccess {String} data.price Precio del producto
 * @apiSuccess {Number} data.quantity Cantidad disponible
 * @apiSuccess {String} data.entryDate Fecha de ingreso al inventario
 * @apiSuccess {String} data.createdAt Fecha de creación en la base de datos
 * @apiSuccess {String} data.updatedAt Fecha de última actualización
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 *     HTTP/1.1 200 OK
 *     {
 *       "success": true,
 *       "message": "OK",
 *       "data": {
 *         "id": 1,
 *         "lotNumber": "LOT-2025-08",
 *         "name": "Producto de prueba 001",
 *         "price": "25.50",
 *         "quantity": 10,
 *         "entryDate": "2025-08-19",
 *         "createdAt": "2025-08-21T15:31:55.900Z",
 *         "updatedAt": "2025-08-21T15:31:55.900Z"
 *       }
 *     }
 */
router.get('/:id', getProduct)

/**
 * @api {put} /products/edit/:id Actualizar producto
 * @apiName UpdateProduct
 * @apiGroup 2. ADMINISTRADOR
 * 
 * @apiParam {Number} id ID del producto que se quiere actualizar
 * 
 * @apiHeader {string} authorization Bearer token
 * @apiHeaderExample {json} Header-Example:
 *     { 
 *       "Authorization": "Bearer codeToken
 *     }
 * @apiPermission Admin
 * @apiBody {string} lotNumber Número de lote del producto
 * @apiBody {string} name Nombre del producto
 * @apiBody {float} price Precio del producto
 * @apiBody {int} quantity Cantidad a comprar
 * 
 * @apiSuccess {Boolean} success Indica si la operación fue exitosa
 * @apiSuccess {String} message Mensaje de resultado
 * @apiSuccess {Object} data Objeto con la información del producto
 * @apiSuccess {Number} data.id ID del producto
 * @apiSuccess {String} data.lotNumber Número de lote del producto
 * @apiSuccess {String} data.name Nombre del producto
 * @apiSuccess {String} data.price Precio del producto
 * @apiSuccess {Number} data.quantity Cantidad disponible
 * @apiSuccess {String} data.entryDate Fecha de ingreso al inventario
 * @apiSuccess {String} data.createdAt Fecha de creación en la base de datos
 * @apiSuccess {String} data.updatedAt Fecha de última actualización
 *
 * @apiSuccessExample {json} Ejemplo de respuesta:
 *     {
 *       "success": true,
 *       "message": "Producto actualizado",
 *       "data": {
 *         "id": 1,
 *         "lotNumber": "LOT-2025-08",
 *         "name": "Producto de prueba 001",
 *         "price": "25.50",
 *         "quantity": 10,
 *         "entryDate": "2025-08-19",
 *         "createdAt": "2025-08-21T15:31:55.900Z",
 *         "updatedAt": "2025-08-21T15:31:55.900Z"
 *       }
 *     }
 */
 
router.put('/edit/:id', auth, validateRol('ADMIN'), productRules, (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() })
    return updateProduct(req, res, next)
})

/**
 * @api {delete} /products/delete/:id Eliminar producto
 * @apiName DeleteProduct
 * @apiGroup 2. ADMINISTRADOR
 * @apiHeader {string} authorization Bearer token
 * @apiHeaderExample {json} Header-Example:
 *     { 
 *       "Authorization": "Bearer codeToken
 *     }
 * @apiPermission Administrador
 * 
 * @apiParam {Number} id Id del producto a eliminar
 * 
 * @apiSuccess {String} message Mensaje de respuesta
 * @apiSuccess {Number} code Código de respuesta
 * @apiSuccess {String} success Estado de la respuesta
 * 
 * @apiSuccessExample {json} Ejemplo de respuesta:
 *     HTTP/1.1 200 OK
 *     {
 *       "success": true,
 *       "message": "Producto eliminado",
 *       "data": null
 *     }
 */
router.delete('/delete/:id', auth, validateRol('ADMIN'), deleteProduct)


export default router