const blogRouter = require('express').Router()
const bcrypt = require('bcrypt')

const Blog = require('../models/blog')
const User = require('../models/user')

blogRouter.get('/blogs', async (request, response) => {
    /*
    Blog.find({}).then((blogs) => {
        response.json(blogs)
    })
    */
    const blogs = await Blog.find({}).populate('user', {
        username: 1,
        name: 1
    })

    response.json(blogs)
})

blogRouter.post('/blogs', async (request, response) => {

    const user = await User.findById('6b36357433d6912d5bedc7e4')

    if (request.body.title == null | request.body.url == null){
        return response.status(400).send()
    }

    const blog = new Blog({
        title: request.body.title,
        author: request.body.author,
        url: request.body.url,
        likes: request.body.likes || 0,
        user: user.id
    })

    /*
    blog.save().then((result) => {
        response.status(201).json(result)
    })
    */

    const saveBlog = await blog.save()
    user.blogs = user.blogs.concat(saveBlog.id)
    await user.save()

    response.status(201).json(saveBlog)
})

blogRouter.delete('/blogs/:id', async (request, response) => {

    if (request.params.id == null || request.params.id.length != 24) {
        return response.status(404).send()
    }

    const findBlog = await Blog.findById(request.params.id)

    if (!findBlog){
        return response.status(404).send()
    }

    const deleteBlog = await Blog.findByIdAndDelete(request.params.id)

    response.status(204).json(deleteBlog)
})

blogRouter.put('/blogs/:id', async (request, response) => {

    if (request.params.id == null || request.params.id.length != 24) {
        return response.status(404).send()
    }

    const findBlog = await Blog.findById(request.params.id)

    if (!findBlog){
        return response.status(404).send()
    }

    findBlog.title = request.body.title
    findBlog.author = request.body.author
    findBlog.url = request.body.url
    findBlog.likes = request.body.likes

    const saveBlog = await findBlog.save()

    response.json(saveBlog)
})

blogRouter.post('/users', async (request, response) => {
    const {username, password} = request.body

    if (username.length < 3) {
        return response.status(400).send('username too short')
    }

    if (password.length < 3) {
        return response.status(400).send('password too short')
    }

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = new User({
        username,
        passwordHash
    })

    await user.save()

    response.status(201).json({'message': 'user has created'})
})

blogRouter.get('/users', async (request, response) => {

    const users = await User.find({}).populate('blogs')

    response.status(200).json(users)
})



module.exports = blogRouter