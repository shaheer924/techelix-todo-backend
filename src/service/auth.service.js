const constants = require("../constants/constants")
const Users = require("../models/Users.model")
const ApiError = require("../utils/ApiError")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const register = async (body) => {
    // check user exist
    let emailCheck = await Users.findOne({
        email: body?.email
    })
    if (emailCheck) {
        throw new ApiError(400, "Email already exist.")
    }

    const user = await Users.create(body)

    return user;
}

const login = async (body) => {
    let userFind = await Users.findOne({
        email: body?.email
    }).select("password")

    if (!userFind) {
        throw new ApiError(404, "User doesnot exist")
    }

    let isPasswordCorrect = await bcrypt.compare(body?.password, userFind?.password)

    if (!isPasswordCorrect) throw new ApiError(400, "Password is not correct")

    userFind = await Users.findById(userFind._id)

    let token = jwt.sign({
        userId: userFind?._id
    }, constants.JWT_SECRET, {
        expiresIn: "1d"
    })

    return {userFind, token};
}

module.exports = {
    register,
    login
}