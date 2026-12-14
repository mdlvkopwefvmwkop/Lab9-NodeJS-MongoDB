const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

const app = express()
const userRouter = require('./routers/users.js')
const bookRouter = require('./routers/books.js')

app.use(express.json())
app.use('/users', userRouter)
app.use('/books', bookRouter)

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully")

        app.listen(5000, () => {
            console.log("Server started successfully on Port 5000")
        })
    })
    .catch(err => console.log(err))