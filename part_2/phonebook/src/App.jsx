import { useState } from 'react'

const App = () => {
  const [contacts, setContacts] = useState([
    { name: 'Arto Hellas', phoneNumber: '354-756-4312' }
  ])
  const [contactName, setContactName] = useState('')
  const [contactNumber, setContactNumber] = useState('')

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
        <h2>Phonebook</h2>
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
      <div>
        <h2>Numbers</h2>
        {contacts.map(contact => 
          <p key={contact.name}>
            {contact.name} {contact.phoneNumber}
          </p> 
        )}
      </div>
    </>
  )
}

export default App