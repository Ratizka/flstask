require('dotenv').config()
const PhoneNumbers = require('./mongo/phonebook')
const express = require('express')
const morgan = require('morgan')
const app = express()
const PORT = '3001'


app.use(express.static('dist'))
app.use(express.json())

morgan.token('body', (request) =>
    JSON.stringify(request.body)
)

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let notes = [
    {
        'name': 'Ada Lovelace',
        'phonenumber': '39-44-5323523',
        'id': '1'
    },
    {
        'name': 'Dan Abramov',
        'phonenumber': '12-43-234345',
        'id': '2'
    },
    {
        'name': 'Mary Poppendieck',
        'phonenumber': '39-23-6423122',
        'id': '3'
    }
]

app.get('/api/persons', (request, response) => {
    PhoneNumbers.find({}).then(result => {
        response.json(result)
    })
})

app.get('/api/persons/:id', (request, response, next) => {
    //const id = request.params.id
    //const note = notes.find(i => i.id === id)

    PhoneNumbers.findById(request.params.id)
        .then(person => {
            if (!person) {
                return response.status(404).end()
            }

            return response.json(person)
        })
        .catch(error => next(error))

    /*
    if (note){
        response.json(note)
    } else {
        response.status(404).end()
    }
    */
})

app.get('/info', (request, response, next) => {
    PhoneNumbers.find().then(result => {
        console.log(result.length)
        response.send(`
        <p>Phonebook has ${result.length} items </p>
        <p> ${new Date()}</p>`)
    }).catch(error => next(error))
})

app.post('/api/persons', (request, response, next) => {
    let content = request.body
    //content['id'] = Math.floor(Math.random() * 1000).toString()


    if (!content['phonenumber']) {
        return response.status(400).send('Phone not found')
    } if (!content['name']) {
        return response.status(400).send('Name not found')
    }
    /* if (notes.find(i => i.name === content['name'])) {
        return response.status(400).send(`Name is already in phonebook`)
    }*/

    const person = new PhoneNumbers({
        name: content['name'],
        phonenumber: content['phonenumber']
    })

    //notes.push(content)
    person.save().then(result => {
        response.status(201).json(result)
    }).catch(error => next(error))
})

app.put('/api/persons/:id', (request, response, next) => {
    let content = request.body

    PhoneNumbers.findById(request.params.id)
        .then(person => {
            if (!person) {
                return response.status(404).end()
            }

            person.name = content['name']
            person.phonenumber = content['phonenumber']

            return person.save().then((updatedNote) => {
                response.json(updatedNote)
            })
        })
        .catch(error => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    //notes = notes.filter(i => i.id !== id)

    PhoneNumbers.findByIdAndDelete(id).then(result => {
        response.json(result)
    }).catch(error => next(error))

    /*
    if (notes){
        response.json(notes)
    } else {
        response.status(404).send()
    }
        
    */
})

const errorHandler = (error, request, response, next) => {
    console.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    }
    if (error.name === 'ValidationError') {
        return response.status(400).send({ error: error.message})
    }

    next(error)
}

app.use(errorHandler)

app.listen(process.env.PORT || PORT, () => {
    console.log(`Server running on port ${PORT}`)
}
)