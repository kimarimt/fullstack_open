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
    const existingContact = contacts
      .find(contact => contact.name === newName)

    if (existingContact) {
      await editContact(existingContact, newPhoneNumber)
      return
    }

    const newContact = {
      name: newName,
      phoneNumber: newPhoneNumber
    }
    
    const savedContact = await contactService.addContact(newContact)
    setContacts([...contacts, savedContact])
  }

  const editContact = async (existingContact, newPhoneNumber) => {
    if (window.confirm(`${existingContact.name} is already in your contacts. Would you like to update their phone number?`)) {
      const newContact = {
        ...existingContact,
        phoneNumber: newPhoneNumber
      }

      const updatedContact = await contactService.editContact(newContact.id, newContact)
      setContacts(contacts
        .map(contact => contact.id === updatedContact.id ? updatedContact : contact))
    }
  }

  const deleteContact = async (contactId) => {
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
          <NewContactForm 
            addContact={addContact} 
          />
          <h2>Contacts</h2>
          <Contacts 
            contacts={matches} 
            onClick={deleteContact}
          />
        </>   
      )}    
    </>
  )
}

export default App