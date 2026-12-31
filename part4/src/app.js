const blogRouter = require('./controllers/router')
const express = require('express')
const mongoose = require('mongoose')
const config = require('./config/config')
const errors = require('./utils/error')

const app = express()
app.use(express.json())
app.use('/api', blogRouter)
app.use(errors.errorHandler)
app.use(errors.unknownEndpoint)
mongoose.connect(config.mongoUrl, { family: 4 })

module.exports = app
