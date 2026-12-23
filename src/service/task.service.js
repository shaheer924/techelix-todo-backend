const Tasks = require("../models/Tasks.model")

const createTask = async (userId, body) => {
    return Tasks.create({
        userId,
        ...body
    })
}

const getAllTask = async (userId, query) => {
    let filter = {
        userId
    }

    if (query.category !== undefined) {
        filter.category = query.category
    }

    if (query.isCompleted !== undefined) {
        filter.isCompleted = query.isCompleted
    }

    if (query?.search) {
        const escapedSearch = query?.search.trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.title = {
            $regex: escapedSearch,
            $options: "i"
        };
    }

    if (query.isPaginated == true) {
        let page = Number(query.page)
        let limit = Number(query.limit)
        let skip = (page - 1) * limit
        let count = await Tasks.countDocuments(filter)
        let data = await Tasks.find(filter).sort({
            createdAt: -1
        }).skip(skip).limit(limit)
        return {
            list: data,
            pagination: {
                count,
                page,
                limit,
                totalPages: Math.ceil(count / limit),
            }
        }
    } else {
        return Tasks.find(filter)
    }

}

const getTaskById = async (taskId, userId) => {
    return Tasks.findOne({
        _id: taskId,
        userId
    })
}

const updateTask = async (taskId, userId, body) => {
    return Tasks.findOneAndUpdate({
        _id: taskId,
        userId
    }, {
        $set: body
    }, {
        new: true,
        runValidators: true
    })
}

const updateTaskStatus = async (taskId, userId, body) => {
    return Tasks.findOneAndUpdate({
        _id: taskId,
        userId
    }, {
        $set: body
    }, {
        new: true,
        runValidators: true
    })
}


const deleteTask = async (taskId, userId) => {
    return Tasks.findOneAndDelete({
        _id: taskId,
        userId
    })
}

const dashboardStats = async (userId) => {
    let taskStats = await Tasks.aggregate([{
            $match: {
                userId: userId
            }
        },
        {
            $group: {
                _id: null,
                totalTasks: {
                    $sum: 1
                },
                pendingTask: {
                    $sum: {
                        $cond: [{
                                $eq: ["$isCompleted", false]
                            },
                            1,
                            0
                        ]
                    }
                },
                completedTask: {
                    $sum: {
                        $cond: [{
                                $eq: ["$isCompleted", true]
                            },
                            1,
                            0
                        ]
                    }
                },
                overDueTask: {
                    $sum: {
                        $cond: [{
                                $and: [{
                                        $eq: ["$isCompleted", false]
                                    },
                                    {
                                        $lt: ["$dueDate", "$$NOW"]
                                    }
                                ]
                            },
                            1,
                            0
                        ]
                    }
                },
                personalTask: {
                    $sum: {
                        $cond: [{
                            $eq: ["$category", "Personal"]
                        }, 1, 0]
                    }
                },
                professionalTask: {
                    $sum: {
                        $cond: [{
                            $eq: ["$category", "Professional"]
                        }, 1, 0]
                    }
                }
            }
        },
        {
            $project: {
                totalTasks: 1,
                pendingTask: 1,
                completedTask: 1,
                overDueTask: 1,
                personalTask: 1,
                professionalTask: 1,
                progress: {
                    $round: [{
                        $multiply: [{
                            $divide: [
                                "$completedTask", "$totalTasks"
                            ],
                        }, 100]
                    }, 0]
                }

            }
        }
    ])

    return {
        totalTask: taskStats[0]?.totalTasks || 0,
        pendingTask: taskStats[0]?.pendingTask || 0,
        completedTask: taskStats[0]?.completedTask || 0,
        overDueTask: taskStats[0]?.overDueTask || 0,
        personalTask: taskStats[0]?.personalTask || 0,
        professionalTask: taskStats[0]?.professionalTask || 0,
        progress: taskStats[0]?.progress || 0
    }
}

const clearAllCompletedTask = async (userId) => {
    const result = await Tasks.deleteMany({
        userId,
        isCompleted: true
    });

    return {
        deletedCount: result.deletedCount
    };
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