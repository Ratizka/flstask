const Helper = ({ countriesList }) => {
    //console.log(countriesList)
    const len = countriesList.length

    if (len === 0) {
        return
    } else if (len === 1) {
        console.log()
        return (
            <div>
                {countriesList.map(i => <Country key={i.name.country} country={i.name.common}></Country>)}
                {countriesList.map(i => i.capital.map(j => <Capitals capital={j}></Capitals>))}
                {countriesList.map(i => <Area area={i.area}></Area>)}
                <h2> Languages </h2>
                <ul>
                    {countriesList.map(i => Object.values(i.languages).map(j => <Languages languages={j}></Languages>))}
                </ul>
                <img src={countriesList[0].flags.png}></img>
            </div>
        )
    } else if (len <= 10) {
        return (
            <div>
                {countriesList.map(i => <ListofCountries key={i.name.country} country={i.name.common}></ListofCountries>)}
            </div>
        )
    } else {
        return (
            <p>too many countries</p>
        )
    }

}

const ListofCountries = ({ country }) => {
    return (
        <p>{country}</p>
    )
}

const Country = ({ country }) => {
    //console.log(country)
    return (
        <h1>{country}</h1>
    )
}

const Capitals = ({ capital }) => {
    console.log(capital)
    return (
        <p>Capital: {capital}</p>
    )
}

const Area = ({ area }) => {
    return (
        <p>Area: {area}</p>
    )
}

const Languages = ({ languages }) => {
    return (
        <li> {languages} </li>
    )
}

export default Helper