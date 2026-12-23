const constants = require("../constants/constants")
const Users = require("../models/Users.model")
const ApiError = require("../utils/ApiError")
const jwt = require("jsonwebtoken")

const authMiddleware = async (req, res, next) => {
    try {
        let authorization = req.headers?.authorization

        if (!authorization) throw new ApiError(401, "Please provide authorization token")

        let token = authorization.replace("Bearer ", "")
        let decode = jwt.verify(token,constants.JWT_SECRET)

        let userFind = await Users.findById(decode?.userId)

        if(!userFind) {
            throw new ApiError(401, "Not authorized")
        }

        req.user = userFind
        next();
    } catch (error) {
        next(error)
    }
}

module.exports = authMiddleware