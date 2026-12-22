const express = require('express')
const morgan = require('morgan')
const app = express()
const PORT = "3001"


app.use(express.static("dist"))
app.use(express.json())
morgan.token('body', (request) => 
    JSON.stringify(request.body)
)
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let notes = [
    {
        "name": "Ada Lovelace",
        "phonenumber": "39-44-5323523",
        "id": "1"
    },
    {
        "name": "Dan Abramov",
        "phonenumber": "12-43-234345",
        "id": "2"
    },
    {
        "name": "Mary Poppendieck",
        "phonenumber": "39-23-6423122",
        "id": "3"
    }
]

app.get("/api/persons", (request, response) => {
    response.json(notes)
    }
)

app.get("/api/persons/:id", (request, response) => {
    const id = request.params.id
    const note = notes.find(i => i.id === id)

    if (note){
        response.json(note)
    } else {
        response.status(404).end()
    }
})

app.get("/info", (request, response) => {
    response.send(`
        <p>Phonebook has ${notes.length} items </p>
        <p> ${new Date()}</p>`)
})

app.post("/api/persons", (request, response) => {
    let content = request.body
    content['id'] = Math.floor(Math.random() * 1000).toString()

    if (!content['phonenumber']) {
        return response.status(400).send(`Phone not found`)
    } if (!content['name']) {
        return response.status(400).send(`Name not found`)
    } if (notes.find(i => i.name === content['name'])) {
        return response.status(400).send(`Name is already in phonebook`)
    } 
    
    notes.push(content)
    response.status(201).json(content)
})

app.delete("/api/persons/:id", (request, response) => {
    const id = request.params.id
    notes = notes.filter(i => i.id !== id)

    if (notes){
        response.json(notes)
    } else {
        response.status(404).send()
    }
})


app.listen(process.env.PORT || PORT, () => {
    console.log(`Server running on port ${PORT}`)
    }
)