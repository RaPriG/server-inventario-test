import { Sequelize } from 'sequelize'
import dotenv from 'dotenv'


dotenv.config()

const {
    DB_DIALECT = 'postgres',
    DB_HOST = 'localhost',
    DB_PORT = '5432',
    DB_NAME = 'inventario_db',
    DB_USER = 'postgres',
    DB_PASSWORD = 'postgres'
} = process.env


const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: Number(DB_PORT),
    dialect: DB_DIALECT,
    logging: false
})


export default sequelize