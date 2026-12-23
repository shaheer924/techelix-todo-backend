const dotenv = require("dotenv")
const express = require("express")
const cors = require("cors")
const morgan = require("morgan")

dotenv.config()

const ErrorMiddleware = require("./middlewares/error.middleware.js")
const authRoutes = require("./routes/auth.routes.js")
const taskRoutes = require("./routes/task.routes.js")

const app = express()

// middlewares  
app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))
app.use(cors('*'))
app.use(morgan("dev"))

// health check route
app.get("/", (req, res) => {
    res.send("Welcome to the backend server")
})

// routes
app.use("/api/auth", authRoutes)
app.use("/api/tasks", taskRoutes)

app.use(ErrorMiddleware)

module.exports = app;
