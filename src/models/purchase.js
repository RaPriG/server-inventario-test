import { DataTypes, Model } from 'sequelize'

class Purchase extends Model { }

export default (sequelize) => {
    Purchase.init(
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            total: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
        },
        { sequelize, modelName: 'Purchase', tableName: 'purchases', timestamps: true }
    )
    return Purchase
}