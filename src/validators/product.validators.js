import { body } from 'express-validator'

export const productRules = [
    body('lotNumber').notEmpty(),
    body('name').notEmpty(),
    body('price').isFloat({ min: 0 }),
    body('quantity').isInt({ min: 0 }),
    // body('entryDate').isISO8601().toDate()
]