import { useState, useEffect } from 'react'
import './App.css'
import services from './services/countries'
import Helper from './components/componenents'

const App = () => {
    const [countries, setCountries] = useState(
        null
    )
    const [countriesSearch, setCountriesSearch] = useState(
        []
    )
    useEffect(() => {services.findCountries().then(items => {
        setCountries(items)
    })}, [])

    if (!countries) {
        return null
    }

    const filterCountries = (event) => {
        event.preventDefault()

        setCountriesSearch(countries.filter(item => item.name.common.toLowerCase().includes(event.target.value.toLowerCase())
            || item.name.official.toLowerCase().includes(event.target.value.toLowerCase())))
    }

    return (
        <div>
            <h1>Countries</h1>
            <CountriesForm find={filterCountries}></CountriesForm>
            <Helper countriesList={countriesSearch} buttonOnAction={filterCountries}></Helper>
        </div>
    )
}

const CountriesForm = ({ find }) => {
    return (
        <div> find countries
            <input onChange={find}>
            </input>
        </div>
    )
}

export default App
