module.exports = (err, req, res, next) => {
    let statusCode = err.statusCode || 500
    let message = err.message

    if (err.name === "CastError") {
        statusCode = 400
        message = "Invalid field value or ID"
    } else if (err.name === "ValidationError") {
        statusCode = 400
    } else if (
        err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError" ||
        err.name === "NotBeforeError"
    ) {
        statusCode = 401
        message = "Invalid or expired token"
    }

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? "Internal server error" : message
    })
}