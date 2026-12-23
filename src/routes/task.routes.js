const express = require("express")
const taskController = require("../controllers/task.controller.js")
const validate = require("../middlewares/validate.middleware.js")
const taskValidation = require("../validations/task.validation.js")
const authMiddleware = require("../middlewares/auth.middleware.js")

const router = express.Router()

router.delete("/completed", authMiddleware, taskController.clearAllCompletedTask)
router.patch("/status/update", authMiddleware, validate(taskValidation.updateTaskStatus), taskController.updateTaskStatus)
router.get("/dashboard", authMiddleware, taskController.dashboardStats)
router.post("/create", authMiddleware, validate(taskValidation.createTask), taskController.createTask)
router.put("/update/:id", authMiddleware, validate(taskValidation.updateTask), taskController.updateTask)
router.get("/", authMiddleware, validate(taskValidation.listTasks, "query"), taskController.getAllTask)
router.get("/:id", authMiddleware, taskController.getTaskById)
router.delete("/delete/:id", authMiddleware, taskController.deleteTask)

module.exports = router