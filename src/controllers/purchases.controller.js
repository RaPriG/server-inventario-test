import { sequelize, Purchase, Product, User, PurchaseDetail } from '../models/index.js'
import { ok, created, fail } from '../utils/apiResponse.js'


export const createPurchase = async (req, res, next) => {
    const t = await sequelize.transaction()
    try {
        const { items } = req.body
        // Obtener productos y validar stock
        const productIds = items.map(i => i.productId)
        const products = await Product.findAll({ where: { id: productIds } })

        if (products.length !== productIds.length) {
            return fail(res, 400, 'Uno o más productos no existen')
        }

        // Calcular totales y actualizar stock
        let total = 0
        for (const item of items) {
            const product = products.find(p => p.id === item.productId)
            if (product.quantity < item.quantity) {
                return fail(res, 400, `Stock insuficiente para ${product.name}`)
            }
            const subtotal = Number(product.price) * item.quantity
            total += subtotal
        }

        const purchase = await Purchase.create({ userId: req.user.id, total }, { transaction: t })
        console.log("PURCHASE", purchase.id);
        for (const item of items) {
            const product = products.find(p => p.id === item.productId)
            const subtotal = Number(product.price) * item.quantity
            await PurchaseDetail.create({
                purchaseId: purchase.dataValues.id,
                productId: product.id,
                quantity: item.quantity,
                unitPrice: product.price,
                subtotal
            }, { transaction: t })
            // descontar stock
            await product.update({ quantity: product.quantity - item.quantity }, { transaction: t })
        }

        await t.commit()
        return created(res, { purchaseId: purchase.id }, 'Compra realizada')
    } catch (e) {
        await t.rollback()
        next(e)
    }
}

export const getInvoice = async (req, res, next) => {
    try {
        console.log("GET INVOCE");
        const purchase = await Purchase.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id
            },
            include: [
                { model: PurchaseDetail, as: 'items', include: [Product] },
                { model: User, attributes: ['id', 'name', 'email'] }
            ]

        })
        if (!purchase) return fail(res, 404, 'Compra no encontrada')

        const invoice = {
            id: purchase.id,
            date: purchase.createdAt,
            client: purchase.User,
            items: purchase.items.map(i => ({
                productId: i.productId,
                name: i.Product.name,
                quantity: i.quantity,
                unitPrice: i.unitPrice,
                subtotal: i.subtotal
            })),
            total: purchase.total
        }
        return ok(res, invoice, 'Factura')
    } catch (e) { next(e) }
}

export const listAllPurchases = async (req, res, next) => {
    try {
        const purchases = await Purchase.findAll({
            include: [
                { model: User, attributes: ['id', 'name', 'email'] },
                { model: PurchaseDetail, as: 'items', include: [Product] }
            ],
            order: [['createdAt', 'DESC']]
        })


        const mapped = purchases.map(purchase => ({
            id: purchase.id,
            date: purchase.createdAt,
            client: purchase.User,
            items: purchase.items.map(item => ({
                name: item.Product.name,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                subtotal: item.subtotal
            })),
            total: purchase.total
        }))


        return ok(res, mapped, 'Compras de clientes')
    } catch (e) { next(e) }
}