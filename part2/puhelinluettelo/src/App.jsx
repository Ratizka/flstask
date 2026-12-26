import { useState, useEffect } from 'react'
import Persons from './Phonebook'
import Service from './components/server'
import Notification from './components/notification'

const App = () => {
    const [persons, setPersons] = useState(
        []
    )

    const [newName, setNewName] = useState('')
    const [newPhoneNumber, setPhoneNumber] = useState('')
    const [newFilter, setFilter] = useState('')
    const [errorMessage, setErrorMessage] = useState(null)

    useEffect(() => {
        Service.getAll().then(persons => {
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

                Service.modifyPerson(nameObject).then(response => {
                    setPersons(persons.map(person => person.id !== nameObject.id ? person : response))
                    setNewName('')
                    setPhoneNumber('')
                    setErrorMessage(`${response.name} phonenumber was changed`)

                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)

                }
                ).catch(error => {
                    setErrorMessage(`${nameObject.name} phonenumber is not found on the server. Error: ${error}`)

                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 10000)
                    
                }

                )
            }

            return
        }

        Service.addPerson(nameObject).then(response => {
            setPersons(persons.concat(response))
            setNewName('')
            setPhoneNumber('')

            setErrorMessage(`${response.name} was added`)
            
            setTimeout(() => {
                setErrorMessage(null)
            }, 5000)

        }).catch(error => {
            setErrorMessage(`${error.response.data.error}`)
                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)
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

        Service.removePerson(id).then(() => {
            setPersons(persons.filter(items => items.id !== id))
            
            setErrorMessage(`${person.name} was deleted`)
                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)
        })
    }

    return (
        <div>
            <h2>Phonebook</h2>
            <Notification message={errorMessage}></Notification>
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