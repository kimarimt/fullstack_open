import { useState } from 'react'
import Contacts from './components/Contacts'
import Filter from './components/Filter'
import NewContactForm from './components/NewContactForm'

const App = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Arto Hellas', phoneNumber: '354-756-4312' },
    { id: 2, name: 'Ada Lovelace', phoneNumber: '423-567-2314' },
    { id: 3, name: 'Dan Abramov', phoneNumber: '786-546-1256' },
    { id: 4, name: 'Mary Poppendieck', phoneNumber: '647-324-1243' },
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const matches = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const addContact = (newName, newPhoneNumber) => {
    if (contacts.find(contact => contact.name === newName)) {
      alert(`${newName} is already in your contacts`)
      return false
    }

    const newContact = {
      id: contacts.length + 1,
      name: newName,
      phoneNumber: newPhoneNumber
    }
    
    setContacts([...contacts, newContact])
    return true
  }

  return (
    <>
      <h1>Phonebook</h1>
      <Filter 
        searchQuery={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      <h2>Add New Contact</h2>
      <NewContactForm addContact={addContact} />
      <h2>Contacts</h2>
      <Contacts contacts={matches} />        
    </>
  )
}

export default App