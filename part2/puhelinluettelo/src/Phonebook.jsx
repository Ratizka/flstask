const Persons = ({ filteredPersons }) => {
    //console.log(phoneBook)
    return (
        <>
            {filteredPersons.map(items => <Phonebook key={items.name} phoneBook={items.name} number={items.phonenumber}></Phonebook>)}
        </>
    )
}


const Phonebook = ({ phoneBook, number }) => {
    //console.log(phoneBook)
    return (
        <p> {phoneBook} {number}</p>
    )
}

export default Persons