const mongoose = require('mongoose')

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://joonassalomaa_db_user:${password}@cluster0.emtcyib.mongodb.net/phoneBook?appname=Cluster0`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

const PhoneSchema = new mongoose.Schema({
    name: String,
    phonenumber: String
})

const PhoneNumber = mongoose.model('PhoneNumber', PhoneSchema)

const person = new PhoneNumber({
    name: process.argv[3],
    phonenumber: process.argv[4]
})

if (process.argv.length === 3) {
    console.log('phonebook')
    PhoneNumber.find({}).then(result => {
        result.forEach(person => {
            console.log(person.name, person.phonenumber)
        })
        mongoose.connection.close()
    })
}

if (process.argv.length === 5) {
    person.save().then(result => {
        console.log(`added ${result.name}, ${result.phonenumber} phonenumbers`)
        mongoose.connection.close()
    })
}