require('dotenv').config()
const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

console.log('connecting to', url)

mongoose.connect(url, { family: 4 }).then(
    result => {
        console.log('connected to mongo db')
    }).catch((error) => {
        console.log('error when connecting to MongoDB', error.message)
    })

const PhoneSchema = new mongoose.Schema({
    name: String,
    phonenumber: String
})


PhoneSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

const PhoneNumber = mongoose.model('PhoneNumber', PhoneSchema)

module.exports = PhoneNumber