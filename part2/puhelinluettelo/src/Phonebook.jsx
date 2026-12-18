const Persons = ({ filteredPersons, onAction }) => {
    //console.log(filteredPersons)
    return (
        <>
            {filteredPersons.map(items => <Phonebook key={items.id} phoneBook={items.name} number={items.phonenumber} onAction={onAction} id={items.id}></Phonebook>)}
        </>
    )
}


const Phonebook = ({ phoneBook, number, onAction, id }) => {
    //console.log(phoneBook)
    return (
        <>
        <p> {phoneBook} {number} 
        <button onClick={onAction} value={id}> delete </button>
        </p> 
        </>
    )
}

export default Persons