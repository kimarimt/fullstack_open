import { useState } from 'react'

const App = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Arto Hellas', phoneNumber: '354-756-4312' },
    { id: 2, name: 'Ada Lovelace', phoneNumber: '423-567-2314' },
    { id: 3, name: 'Dan Abramov', phoneNumber: '786-546-1256' },
    { id: 4, name: 'Mary Poppendieck', phoneNumber: '647-324-1243' },
  ])

  const [contactName, setContactName] = useState('')
  const [contactNumber, setContactNumber] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const matches = contacts.filter(contact => contact.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const addContact = (event) => {
    event.preventDefault()
    
    if (contacts.find(contact => contact.name === contactName)) {
      alert(`${contactName} is already in your contacts`)
      return
    }

    const newContact = {
      name: contactName,
      phoneNumber: contactNumber
    }
    const updatedContacts = [...contacts, newContact]

    setContacts(updatedContacts)
    setContactName('')
    setContactNumber('')
  }

  return (
    <>
      <div>
        <h1>Phonebook</h1>
        <div>
          <label htmlFor='searchQuery'>
            Search Contacts:
          </label>
          <input 
            id='searchQuery'
            type='text'
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
        <div>
          <h2>Add New Contact</h2>
          <form onSubmit={addContact}>
            <div>
              <label htmlFor='contactName'>
                Name:
              </label>
              <input 
                type='text' 
                id='contactName'
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor='contactNumber'>
                Number:
              </label>
              <input 
                type='text'
                id='contactNumber'
                value={contactNumber}
                onChange={(event) => setContactNumber(event.target.value)}
              />
            </div>
            <div>
              <button type='submit'>Add</button>
            </div>
          </form>
        </div>
      </div>
      <div>
        <h2>Numbers</h2>
        {matches.map(contact => 
          <p key={contact.name}>
            {contact.name} {contact.phoneNumber}
          </p> 
        )}
      </div>
    </>
  )
}

export default App