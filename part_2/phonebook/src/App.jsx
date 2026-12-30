import { useState, useEffect } from 'react'
import Contacts from './components/Contacts'
import Filter from './components/Filter'
import NewContactForm from './components/NewContactForm'
import contactService from './services/contact'

const App = () => {
  const [contacts, setContacts] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchContacts = async () => {
      const contacts = await contactService.getContacts()
      setContacts(contacts)
    }

    fetchContacts()
  }, [])
  
  const matches = contacts &&
    contacts.filter(contact => 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  
  const addContact = async (newName, newPhoneNumber) => {
    if (contacts.find(contact => contact.name === newName)) {
      alert(`${newName} is already in your contacts`)
      return false
    }

    const newContact = {
      name: newName,
      phoneNumber: newPhoneNumber
    }
    
    const savedContact = await contactService.addContact(newContact)
    setContacts([...contacts, savedContact])
    return true
  }

  const handleDelete = async (contactId) => {
    const existingContact = contacts.find(contact => contact.id === contactId)
    if (!existingContact) {
      alert('contact not found!')
      return
    }

    if (window.confirm(`Delete ${existingContact.name}`)) {
      await contactService.deleteContact(existingContact.id)
      setContacts(contacts.filter(contact => contact.id !== contactId))

    }
  }

  return (
    <>
      { matches && (
        <>
          <h1>Phonebook</h1>
          <Filter 
            searchQuery={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <h2>Add New Contact</h2>
          <NewContactForm addContact={addContact} />
          <h2>Contacts</h2>
          <Contacts 
            contacts={matches} 
            onClick={handleDelete}
          />
        </>   
      )}    
    </>
  )
}

export default App