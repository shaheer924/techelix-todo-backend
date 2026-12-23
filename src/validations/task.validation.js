const Joi = require("joi")

const createTask = Joi.object({
    title: Joi.string().trim().required(),
    category: Joi.string()
        .valid("Personal", "Professional")
        .required(),
    dueDate: Joi.date().allow(null)
}).required()

const updateTask = Joi.object({
    title: Joi.string().trim(),
    category: Joi.string().valid("Personal", "Professional"),
    dueDate: Joi.date().allow(null),
    isCompleted: Joi.boolean()
}).min(1).required()

const updateTaskStatus = Joi.object({
    isCompleted: Joi.boolean()
}).min(1).required()

const listTasks = Joi.object({
    category: Joi.string().valid("Personal", "Professional"),
    isCompleted: Joi.boolean(),
    isPaginated: Joi.boolean(),
    page: Joi.number(),
    limit: Joi.number(),
    search: Joi.string()
}).required()

module.exports = {
    createTask,
    updateTask,
    listTasks,
    updateTaskStatus
}