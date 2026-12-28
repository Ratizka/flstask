const lodash = require('lodash')

const dummy = (blogs) => {
    // ...

    return 1
}

const totalLikes = (blogs) => {
    const count = (total, blog) => {
        return total + blog.likes
    }

    return blogs.length === 0 ? 0 : blogs.reduce(count, 0)
}

const favoriteBlog = (blogs) => {

    if (blogs.length === 0) {
        return null
    }

    const mostLikes = blogs.reduce((favourite, blog) =>
        blog.likes > favourite.likes ? blog : favourite)

    return mostLikes
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) {
        return null
    }

    const counts = lodash.countBy(blogs, 'author')
    const author = lodash.maxBy(Object.keys(counts), author => counts[author])

    return {
        author,
        blogs: counts[author]
    }
}

const mostLikes = (blogs) => {
    if (blogs.length === 0) {
        return null
    }

    const counts = lodash.groupBy(blogs, 'author')
    const author = lodash.maxBy(Object.keys(counts), author => lodash.sumBy(counts[author], 'likes'))
    const likes = lodash.sumBy(counts[author], 'likes')

    return {
        author,
        likes: likes
    }
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes
}