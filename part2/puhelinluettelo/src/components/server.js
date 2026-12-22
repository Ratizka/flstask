import axios from "axios";

//const baseUrl = 'http://localhost:3001/api/persons'
const baseUrl = 'api/persons'

const getAll = () => {
    const request = axios.get(baseUrl)
    
    return request.then(response => response.data)
}

const addPerson = (person) => {
    const request = axios.post(baseUrl, person)

    return request.then(response => response.data)
}

const removePerson = (id) => {
    const request = axios.delete(`${baseUrl}/${id}`)

    return request.then(response => response.data)
}

const modifyPerson = (person) => {
    const request = axios.put(`${baseUrl}/${person.id}`, person)
    
    return request.then(response => response.data)
}

export default {getAll, addPerson, removePerson, modifyPerson}