import { Product, Purchase, PurchaseDetail } from '../models/index.js'
import { created, ok } from '../utils/apiResponse.js'


export const createProduct = async (req, res, next) => {
    try {
        const entryDate = new Date();
        const product = await Product.create({ ...req.body, entryDate })
        return created(res, product, 'Producto creado')
    } catch (e) { next(e) }
}


export const listProducts = async (req, res, next) => {
    try {
        const purchases = await Purchase.findAll(
            {
                where: {
                    userId: req.user.id
                },
                include: {
                    model: PurchaseDetail,
                    as: 'items',
                    include: {
                        model: Product,
                        attributes: ['id', 'name']
                    }
                },
                order: [['id', 'ASC']]
            })

        const result = purchases.flatMap(purchase => {
            // const plainPurchase = purchase.get({ plain: true })
                return purchase.items.map(item => ({
                        purchaseId: purchase.id,
                        id: item.Product.id,
                        name: item.Product.name,
                        quantity: item.quantity,
                        createdAt: purchase.createdAt,
                }))
   
        })

        return ok(res, result)

    } catch (e) { next(e) }
}


export const getProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id)
        if (!product) return res.status(404).json({ success: false, message: 'No encontrado' })
        return ok(res, product)
    } catch (e) { next(e) }
}


export const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id)
        if (!product) return res.status(404).json({ success: false, message: 'No encontrado' })
        await product.update(req.body)
        return ok(res, product, 'Producto actualizado')
    } catch (e) { next(e) }
}


export const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id)
        if (!product) return res.status(404).json({ success: false, message: 'No encontrado' })
        await product.destroy()
        return ok(res, null, 'Producto eliminado')
    } catch (e) { next(e) }
}