const Helper = ({ countriesList, buttonOnAction }) => {
    //console.log(countriesList)
    const len = countriesList.length

    if (len === 0) {
        return
    } else if (len === 1) {
        console.log()
        return (
            <div>
                {countriesList.map((i, index) => <Country key={index} country={i.name.common}></Country>)}
                {countriesList.map(i => i.capital.map((j, index) => <Capitals key={index} capital={j}></Capitals>))}
                {countriesList.map((i, index) => <Area key={index} area={i.area}></Area>)}
                <h2> Languages </h2>
                <ul>
                    {countriesList.map(i => Object.values(i.languages).map(j => <Languages key={j} languages={j}></Languages>))}
                </ul>
                <img src={countriesList[0].flags.png}></img>
            </div>
        )
    } else if (len <= 10) {
        return (
            <div>
                {countriesList.map((i, index) => <ListofCountries key={index} country={i.name.common} buttonOnAction={buttonOnAction}></ListofCountries>)}
            </div>
        )
    } else {
        return (
            <p>too many countries</p>
        )
    }

}

const ListofCountries = ({ country, buttonOnAction }) => {
    return (
        <p>{country} <button value={country} onClick={buttonOnAction}> show </button> </p>
    )
}

const Country = ({ country }) => {
    //console.log(country)
    return (
        <h1>{country}</h1>
    )
}

const Capitals = ({ capital }) => {
    //console.log(capital)
    return (
        <p>Capital: {capital} </p>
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