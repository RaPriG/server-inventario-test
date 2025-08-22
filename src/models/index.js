import sequelize from '../config/database.js'
import UserModel from './user.js'
import ProductModel from './product.js'
import PurchaseDetailModel from './purchaseDetail.js'
import logger from '../loaders/logger.js'
import PurchaseModel from './purchase.js'

const User = UserModel(sequelize)
const Product = ProductModel(sequelize)
const Purchase = PurchaseModel(sequelize)
const PurchaseDetail = PurchaseDetailModel(sequelize)


// Relaciones
User.hasMany(Purchase, { foreignKey: 'userId' })
Purchase.belongsTo(User, { foreignKey: 'userId' })


Purchase.hasMany(PurchaseDetail, { foreignKey: 'purchaseId', as: 'items' })
PurchaseDetail.belongsTo(Purchase, { foreignKey: 'purchaseId' })


Product.hasMany(PurchaseDetail, { foreignKey: 'productId' })
PurchaseDetail.belongsTo(Product, { foreignKey: 'productId' })


export { sequelize, User, Product, Purchase, PurchaseDetail }


// Soporte para comandos simples desde npm scripts
if (process.argv.includes('--sync')) {
    (async () => {
        try {
            await sequelize.authenticate()
            await sequelize.sync({ alter: true })
            logger.info('Base de datos sincronizada (alter)')
            process.exit(0)
        } catch (e) {
            logger.error(e)
            process.exit(1)
        }
    })()
}

if (process.argv.includes('--seed-admin')) {
    (async () => {
        try {
            const adminEmail = 'admin@admin.com'
            const exists = await User.findOne({ where: { email: adminEmail } })
            if (!exists) {
                await User.create({ name: 'Admin', email: adminEmail, password: 'Admin123*', role: 'ADMIN' })
            }
            logger.info('Admin seed listo: admin@admin.com / Admin123*')
            process.exit(0)
        } catch (e) {
            logger.error(e)
            process.exit(1)
        }
    })()
}