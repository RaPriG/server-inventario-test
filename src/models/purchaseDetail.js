import { DataTypes, Model } from 'sequelize'

class PurchasesDetail extends Model { }

export default (sequelize) => {
    PurchasesDetail.init(
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            quantity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
            unitPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
            subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
            purchaseId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'purchases', key: 'id' },
                onDelete: 'CASCADE'
            },
        },
        { sequelize, modelName: 'PurchaseDetail', tableName: 'purchaseDetails' }
    )
    return PurchasesDetail
}