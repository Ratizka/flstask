import { useState, useEffect } from 'react'
import Persons from './Phonebook'
import service from './components/server'

const App = () => {
    const [persons, setPersons] = useState(
        []
    )

    const [newName, setNewName] = useState('')
    const [newPhoneNumber, setPhoneNumber] = useState('')
    const [newFilter, setFilter] = useState('')

    useEffect(() => {
        service.getAll().then(persons => {
            setPersons(persons)
        }
        )
    }, [])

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

        const person = persons.find(person => person.name === newName)

        const nameObject = {
            name: newName,
            phonenumber: newPhoneNumber
        }

        if (person) {
            
            if (window.confirm(`Do you want to change ${nameObject.name} phonenumber?`)) {

                nameObject.id = person.id

                service.modifyPerson(nameObject).then(response => {
                    setPersons(persons.map(person => person.id !== nameObject.id ? person : response))
                    setNewName('')
                    setPhoneNumber('')
                    }
                )
            }

            return
        }

        service.addPerson(nameObject).then(response => {
            setPersons(persons.concat(response))
            setNewName('')
            setPhoneNumber('')
        })

    }

    const filteredPersons = persons.filter(person =>
        person.name
            .toLowerCase()
            .includes(newFilter.toLowerCase())
    )

    const deletePerson = (event) => {
        const id = event.target.value
        const person = persons.find(items => items.id === id)
        
        if (!window.confirm(`Delete ${person.name}`)) {
            return
        }

        service.removePerson(id).then(response => {
            console.log(response)
            setPersons(persons.filter(items => items.id !== id))
        }
        )
    }

    return (
        <div>
            <h2>Phonebook</h2>
            <Filter newFilter={newFilter} handleFilter={handleFilter}></Filter>
            <h2>Add name</h2>
            <PersonsForm formOnSubmit={addName} newName={newName} nameOnChange={handleName} newPhoneNumber={newPhoneNumber} phoneOnChange={handlePhonenumber}></PersonsForm>
            <h2>Numbers</h2>
            <Persons filteredPersons={filteredPersons} onAction={deletePerson}></Persons>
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