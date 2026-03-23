const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const helmet = require('helmet')
//const xss = require('xss-clean')
const auth = require('./routes/auth')
const tasks = require('./routes/tasks')
const connectDB = require('./config/db')
const errorHandler = require('./middleware/error')




dotenv.config({ path: './.env' })

connectDB()

const app = express()
app.use(express.json())

// Set security headers
app.use(helmet())

// Prevent XSS attacks
//app.use(xss())

// Enable CORS
app.use(cors())

app.use('/api/v1/auth', auth)
app.use('/api/v1/tasks', tasks)


app.get('/api/v1/tasks', (req, res) => {
    res.status(200).json({ success: true, message: "Welcome to Kelly's Task Manager API" })
})

app.use(errorHandler)

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => console.log(`Task Manager Server running on port ${PORT}`))