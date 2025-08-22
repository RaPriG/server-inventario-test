import dotenv from 'dotenv'
import app from './app.js'
import { sequelize } from './models/index.js'
import logger from './loaders/logger.js'

dotenv.config()

const port = process.env.PORT || 3000;

(async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync();
        app.listen(port, () => logger.info(`Servidor iniciado en http://localhost:${port}/api`))
    } catch (e) {
        logger.error(e)
        process.exit(1)
    }
})()