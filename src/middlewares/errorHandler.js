import logger from '../loaders/logger.js'
import { fail } from '../utils/apiResponse.js'


export default function errorHandler(err, req, res, next) {
    logger.error({ msg: err.message, stack: err.stack })
    if (res.headersSent) return next(err)
    return fail(res, err.status || 500, err.message || 'Error interno')
}