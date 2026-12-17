import { useState, useEffect } from 'react'
import axios from 'axios';
import Persons from './Phonebook'

const App = () => {
    const [persons, setPersons] = useState(
        [
        ]
    )

    /*
    { name: 'Arto Hellas', phonenumber: '040-123456' },
    { name: 'Ada Lovelace', phonenumber: '39-44-5323523' },
    { name: 'Dan Abramov', phonenumber: '12-43-234345' },
    { name: 'Mary Poppendieck', phonenumber: '39-23-6423122' }
        
    */
    const [newName, setNewName] = useState('')
    const [newPhoneNumber, setPhoneNumber] = useState('')
    const [newFilter, setFilter] = useState('')

    const hook = () => {
        axios.get('http://localhost:3001/persons').then(response => {
            setPersons(response.data)
            }
        )
    }

    useEffect(hook, [])
    
    const handleName = (event) => {
        setNewName(event.target.value)
    }

    const handlePhonenumber = (event) => {
        setPhoneNumber(event.target.value)
    }

    const handleFilter = (event) => {
        setFilter(event.target.value)
    }

    const addName = (event) => {
        event.preventDefault()

        if (persons.find(person => person.name === newName)) {
            alert(`${newName} is in phonebook`)
            return
        }

        const nameObject = {
            name: newName,
            phonenumber: newPhoneNumber
        }

        setPersons(persons.concat(nameObject))
        setNewName('')
        setPhoneNumber('')
    }

    const filteredPersons = persons.filter(person =>
        person.name
            .toLowerCase()
            .includes(newFilter.toLowerCase())
    )

    return (
        <div>
            <h2>Phonebook</h2>

            <Filter newFilter={newFilter} handleFilter={handleFilter}></Filter>

            <h2>Add name</h2>
            <PersonsForm formOnSubmit={addName} newName={newName} nameOnChange={handleName} newPhoneNumber={newPhoneNumber} phoneOnChange={handlePhonenumber}></PersonsForm>
            <h2>Numbers</h2>
            <Persons filteredPersons={filteredPersons}></Persons>
        </div>
    )

}

const Filter = ({ newFilter, handleFilter }) => {
    return (
        <div>
            Filter names: <input value={newFilter} onChange={handleFilter}></input>
        </div>
    )
}

const PersonsForm = ({ formOnSubmit, newName, nameOnChange, newPhoneNumber, phoneOnChange }) => {
    return (
        <form onSubmit={formOnSubmit}>
            <div>
                name: <input value={newName} onChange={nameOnChange} />
            </div>
            <div>
                phonenumber: <input value={newPhoneNumber} onChange={phoneOnChange} />
            </div>
            <div>
                <button type="submit" >add</button>
            </div>
        </form>

    )
}


export default App