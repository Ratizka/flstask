const config = require('./config/config')
const express = require('express')
const mongoose = require('mongoose')
const Blog = require('./models/blog')

const app = express()

mongoose.connect(config.mongoUrl, { family: 4 })

app.use(express.json())

app.get('/api/blogs', (request, response) => {
    Blog.find({}).then((blogs) => {
        response.json(blogs)
    })
})

app.post('/api/blogs', (request, response) => {
    const blog = new Blog(request.body)

    blog.save().then((result) => {
        response.status(201).json(result)
    })
})

app.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`)
})