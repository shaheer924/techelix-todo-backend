const ApiError = require("../utils/ApiError")

const validate = (schema, source = "body") => (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
        abortEarly: false
    })

    if (error) {
        return next(new ApiError(
            400,
            error.details.map(detail => detail.message).join("; ")
        ))
    }

    req.validated = req.validated || {}
    req.validated[source] = value
    next()
}

module.exports = validate