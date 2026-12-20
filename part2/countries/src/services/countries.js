import axios from 'axios';

const url = "https://studies.cs.helsinki.fi/restcountries/api/all"
const weatherUrl = "https://api.openweathermap.org/data/2.5/weather?"
const geolocationUrl = "https://api.openweathermap.org/geo/1.0/direct?"
const APIKEY = import.meta.env.VITE_APIKEY

const findCountries = () => {
    const request = axios.get(url)

    const response = request.then(request => request.data)

    return response
}

const weather = async (city) => {

    //console.log(city)

    const geolocationRequests = await axios.get(`${geolocationUrl}q=${city}&limit=1&appid=${APIKEY}`)

    const geolocationResponse = geolocationRequests.data[0]

    const weatherRequests = await axios.get(`${weatherUrl}lat=${geolocationResponse.lat}&lon=${geolocationResponse.lon}&units=metric&appid=${APIKEY}`)

    return weatherRequests.data
}

export default { findCountries, weather }