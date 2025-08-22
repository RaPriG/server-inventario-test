import { DataTypes, Model } from 'sequelize'
import bcrypt from 'bcryptjs'


class User extends Model {
    toJSON() {
        const values = { ...this.get() }
        delete values.password
        return values
    }
    static async hashPassword(password) {
        const salt = await bcrypt.genSalt(10)
        return bcrypt.hash(password, salt)
    }
    async comparePassword(plain) {
        return bcrypt.compare(plain, this.password)
    }
}


export default (sequelize) => {
    User.init(
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            name: { type: DataTypes.STRING, allowNull: false },
            email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
            password: { type: DataTypes.STRING, allowNull: false },
            role: { type: DataTypes.ENUM('ADMIN', 'CLIENT'), allowNull: false, defaultValue: 'CLIENT' }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            hooks: {
                beforeCreate: async (user) => {
                    user.password = await User.hashPassword(user.password)
                },
                beforeUpdate: async (user) => {
                    if (user.changed('password')) {
                        user.password = await User.hashPassword(user.password)
                    }
                }
            }
        }
    )
    return User
}