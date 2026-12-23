const taskService = require("../service/task.service.js")
const ApiError = require("../utils/ApiError.js")

const createTask = async (req, res, next) => {
    try {
        let body = req.validated.body

        let userId = req.user?._id
        let task = await taskService.createTask(userId, body)

        res.status(201).json({
            message: "Task created successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const updateTask = async (req, res, next) => {
    try {
        let body = req.validated.body

        let userId = req.user?._id
        let task = await taskService.updateTask(req.params.id, userId, body)

        if (!task) throw new ApiError(404, "Task not found")

        res.status(200).json({
            message: "Task updated successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const updateTaskStatus = async (req, res, next) => {
    try {
        let body = req.validated.body

        let userId = req.user?._id
        let task = await taskService.updateTaskStatus(req.params.id, userId, body)

        if (!task) throw new ApiError(404, "Task not found")

        res.status(200).json({
            message: "Task updated successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const getAllTask = async (req, res, next) => {
    try {
        let query = req.validated.query
        let userId = req.user?._id
        let task = await taskService.getAllTask(userId, query)

        res.status(200).json({
            message: "Tasks fetched successfully",
            success: true,
            data: task?.list || task,
            pagination: task?.pagination || undefined
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

const getTaskById = async (req, res, next) => {
    try {
        let userId = req.user?._id
        let task = await taskService.getTaskById(req.params.id, userId)

        if (!task) throw new ApiError(404, "Task not found")

        res.status(200).json({
            message: "Task fetched successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const deleteTask = async (req, res, next) => {
    try {
        let userId = req.user?._id
        let task = await taskService.deleteTask(req.params.id, userId)

        if (!task) throw new ApiError(404, "Task not found")

        res.status(200).json({
            message: "Task deleted successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const dashboardStats = async (req, res, next) => {
    try {
        let userId = req.user?._id
        let task = await taskService.dashboardStats(userId)

        res.status(200).json({
            message: "Task deleted successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

const clearAllCompletedTask = async (req, res, next) => {
    try {
        let userId = req.user?._id
        let task = await taskService.clearAllCompletedTask(userId)
        res.status(200).json({
            message: "Task deleted successfully",
            success: true,
            data: task
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    createTask,
    updateTask,
    getAllTask,
    getTaskById,
    deleteTask,
    dashboardStats,
    clearAllCompletedTask,
    updateTaskStatus
}