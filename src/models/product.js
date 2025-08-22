import { DataTypes, Model } from 'sequelize'

class Product extends Model { }
export default (sequelize) => {
    Product.init(
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            lotNumber: { type: DataTypes.STRING, allowNull: false },
            name: { type: DataTypes.STRING, allowNull: false },
            price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
            quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
            entryDate: { type: DataTypes.DATEONLY, allowNull: false }
        },
        { sequelize, modelName: 'Product', tableName: 'products' }
    )
    return Product
}