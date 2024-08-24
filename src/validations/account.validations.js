import Joi from 'joi';
export default {
    async userAccountSignupValidation(req, res, next) {
        const signupValidation = {
                username: Joi.string().required(),
                first_name: Joi.string().required(),
                last_name: Joi.string().allow(null),
                email: Joi.string().email().required(),
                password: Joi.string().required(),
        };

        const { error, value } = Joi.compile(signupValidation).validate(req.body, {});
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

    async userAccountLoginValidation(req, res, next) {

        const loginValidation = {
            username: Joi.string().required(),
            password: Joi.string().required(),

        };
        const { error, value } = Joi.compile(loginValidation).validate(req.body, {});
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