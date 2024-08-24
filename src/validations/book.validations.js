import Joi from 'joi';

export default {

    async addCartValidation(req, res, next) {
        const cartValidation = {
            book_id: Joi.number().required(),
            quantity: Joi.number().optional().allow(''),
        };
        const { error, value } = Joi.compile(cartValidation).validate(req.body, {});
        if (error) {
            // console.log("error.details[0].message--", error.details[0].message);
            res.status(400).json({
                success: false,
                message: error.details[0].message,
                data: [],
            })
        } else {
            req.body = value;
            next();
        }
    },

    async addOrderValidation(req, res, next) {

        const orderValidation = {
            book_id: Joi.number().required(),
            cart_id: Joi.number().required(),
            dispatch_address: Joi.string().required(),
            city: Joi.string().required(),
            total_amt: Joi.number().required()
        };
        const { error, value } = Joi.compile(orderValidation).validate(req.body, {});
        if (error) {
            // console.log("error.details[0].message--", error.details[0].message);
            res.status(400).json({
                success: false,
                message: error.details[0].message,
                data: [],
            })
        } else {
            req.body = value;
            next();
        }
    }

};