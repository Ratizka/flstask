const { test, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const assert = require('node:assert')

const api = supertest(app)

const blogs = [
    {
        title: 'React patterns',
        author: 'Michael Chan',
        url: 'https://reactpatterns.com/',
        likes: 7
    },
    {
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
        likes: 5
    },
    {
        title: 'Canonical string reduction',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
        likes: 12
    },
    {
        title: 'First class tests',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll',
        likes: 10
    },
    {
        title: 'TDD harms architecture',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html',
        likes: 0
    },
    {
        title: 'Type wars',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html',
        likes: 2
    },
    {
        _id: '5a422bc61b54a676234d17fc',
        title: 'Type wars',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html',
        likes: 2
    }
]

const user = {
    'username': 'teasofkpasf',
    'password': 'the'
}

beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(blogs)
    await User.deleteMany({})
    await api.post('/api/users').send(user)
})

test('notes are returned as json', async () => {
    await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
})

test('correct amount of blogs', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, blogs.length)
})


test('blogs has id', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(Object.hasOwn(response.body[0], 'id'), true)
})

test('adding a blog', async () => {
    await api.post('/api/blogs').send(blogs[0])

    const getblogs = await api.get('/api/blogs')

    assert.strictEqual(getblogs.body.length, blogs.length + 1)
})

test('blog content stucture', async () => {
    const response = await api.post('/api/blogs').send(blogs[0])

    //console.log(Object.keys(response.body))

    assert.deepStrictEqual(Object.keys(response.body), [ 'title', 'author', 'url', 'likes', 'id' ])
})

test('likes default zero if not given', async () => {
    const testBlog = {
        title: 'Type wars',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html'
    }

    const response = await api.post('/api/blogs').send(testBlog)

    assert.strictEqual(response.body.likes, 0)
})

test('without title', async () => {
    const testBlog = {
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html'
    }

    const response = await api.post('/api/blogs').send(testBlog)

    assert.strictEqual(response.statusCode, 400)
})

test('without url', async () => {
    const testBlog = {
        title: '',
        author: 'Robert C. Martin'
    }

    const response = await api.post('/api/blogs').send(testBlog)

    assert.strictEqual(response.statusCode, 400)
})

test('delete blog', async () => {
    const response = await api.delete('/api/blogs/5a422bc61b54a676234d17fc').send()

    assert.strictEqual(response.statusCode, 204)
})

test('delete blog that does not exists', async () => {
    const response = await api.delete('/api/blogs').send()

    assert.strictEqual(response.statusCode, 404)
})

test('delete blog with wrong id', async () => {
    const response = await api.delete('/api/blogs/1').send()

    assert.strictEqual(response.statusCode, 404)
})

test('update blog', async () => {
    const blog = {
        title: 'jouko',
        author: 'paperitekijä',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html',
        likes: 67,
        id: '5a422bc61b54a676234d17fc'
    }
    const response = await api.put('/api/blogs/5a422bc61b54a676234d17fc').send(blog)

    assert.deepStrictEqual(response.body, blog)
})

test('update blog that does not exists', async () => {
    const response = await api.put('/api/blogs').send()

    assert.strictEqual(response.statusCode, 404)
})

test('update blog with wrong id', async () => {
    const response = await api.delete('/api/blogs/1').send()

    assert.strictEqual(response.statusCode, 404)
})

test('update blog with wrong id', async () => {
    const response = await api.delete('/api/blogs/1').send()

    assert.strictEqual(response.statusCode, 404)
})

test('insert user', async () => {
    const response = await api.post('/api/users').send({
        'username': 'testpassword',
        'password': 'password'
    })

    assert.strictEqual(response.statusCode, 201)
})

test('get users', async () => {
    const response = await api.post('/api/users').send({
        'username': 'testpassword',
        'password': 'password'
    })
    const getUsers = await api.get('/api/users')
    assert.strictEqual(getUsers.body.length, 2)
})

test('insert same user', async () => {
    const response = await api.post('/api/users').send(user)

    assert.strictEqual(response.statusCode, 400)
})

test('insert user too short username', async () => {
    const response = await api.post('/api/users').send({
        'username': 'te',
        'password': 'password'
    })

    assert.strictEqual(response.statusCode, 400)
})

test('insert user too short username', async () => {
    const response = await api.post('/api/users').send({
        'username': 'teosdkp',
        'password': 'pa'
    })

    assert.strictEqual(response.statusCode, 400)
})

after(async () => {
    await mongoose.connection.close()
})