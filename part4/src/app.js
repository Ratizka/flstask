const express = require('express')
const mongoose = require('mongoose')
const config = require('./config/config')

const app = express()
app.use(express.json())
mongoose.connect(config.mongoUrl, { family: 4 })

module.exports = app
