const mongoose = require("mongoose");
const constants = require("../constants/constants");

let dbConnection = () => {
    return mongoose.connect(constants.MONGO_URI)
}

module.exports = dbConnection;