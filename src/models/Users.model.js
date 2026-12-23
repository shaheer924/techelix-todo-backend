const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
})

userSchema.pre("save",async function () {
    if (!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 12)
})

const Users = mongoose.model("Users", userSchema)

module.exports = Users
