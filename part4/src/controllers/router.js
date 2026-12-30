const blogRouter = require('express').Router()
const Blog = require('../models/blog')

blogRouter.get('/', async (request, response) => {
    /*
    Blog.find({}).then((blogs) => {
        response.json(blogs)
    })
    */
    const blogs = await Blog.find({})

    response.json(blogs)
})

blogRouter.post('/', async (request, response) => {

    if (request.body.title == null | request.body.url == null){
        return response.status(400).send()
    }

    const blog = new Blog({
        title: request.body.title,
        author: request.body.author,
        url: request.body.url,
        likes: request.body.likes || 0
    })

    /*
    blog.save().then((result) => {
        response.status(201).json(result)
    })
    */
    const saveBlog = await blog.save()

    response.status(201).json(saveBlog)
})

blogRouter.delete('/:id', async (request, response) => {
    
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

blogRouter.put('/:id', async (request, response) => {
    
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

module.exports = blogRouter