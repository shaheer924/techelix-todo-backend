const express = require("express")
const authController = require("../controllers/auth.controller.js")
const validate = require("../middlewares/validate.middleware.js")
const authValidation = require("../validations/auth.validation.js")

const router = express.Router()

router.post("/register", validate(authValidation.register), authController.register)
router.post("/login", validate(authValidation.login), authController.login)

module.exports = router
