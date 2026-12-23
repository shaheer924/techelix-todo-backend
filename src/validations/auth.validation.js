const Joi = require("joi")

const register = Joi.object({
    name: Joi.string().trim().required(),
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().min(8).required()
}).required()

const login = Joi.object({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required()
}).required()

module.exports = { register, login }
