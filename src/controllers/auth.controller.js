const authService = require("../service/auth.service.js")
const authValidation = require("../validations/auth.validation.js")

const register = async (req, res, next) => {
    try {
        let body = req.validated.body
        let user = await authService.register(body)

        user = user.toJSON()
        delete user.password

        res.status(201).json({
            message: "User created successfully",
            success: true,
            data: user
        })
    } catch (error) {
        next(error)
    }
}

const login = async (req, res, next) => {
    try {
        let body = req.validated.body
        const userLogin = await authService.login(body)

        res.status(200).json({
            message: "Login successful",
            success: true,
            data: userLogin?.userFind,
            token: userLogin?.token
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    register,
    login
}