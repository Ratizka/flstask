import axios from 'axios';

const url = "https://studies.cs.helsinki.fi/restcountries/api/all"

const findCountries = () => {
    const request = axios.get(url)

    const response = request.then(request => request.data) 
    
    return response
}

export default {findCountries}