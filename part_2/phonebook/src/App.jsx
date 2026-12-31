import { useState, useEffect } from 'react'
import Alert from './components/Alert'
import Contacts from './components/Contacts'
import Filter from './components/Filter'
import NewContactForm from './components/NewContactForm'
import contactService from './services/contact'

const App = () => {
  const [contacts, setContacts] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [color, setColor] = useState('')
  const [message, setMessage] = useState('')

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
    const message = `${savedContact.name} added to your contacts`

    toggleNotification(message)
    setContacts([...contacts, savedContact])
  }

  const editContact = async (existingContact, newPhoneNumber) => {
    if (window.confirm(`${existingContact.name} is already in your contacts. Would you like to update their phone number?`)) {
      const newContact = {
        ...existingContact,
        phoneNumber: newPhoneNumber
      }

      const updatedContact = await contactService.editContact(newContact.id, newContact)
      const message = `Updated ${updatedContact.name}'s number`

      toggleNotification(message)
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
      try {
        await contactService.deleteContact(existingContact.id)
        setContacts(contacts.filter(contact => contact.id !== contactId))
      } catch (err) {
        if (err.status === 404) {
          const message = `${existingContact.name} not found in your contacts`
          toggleNotification(message, 'red')
        }
      }
    }
  }

  const toggleNotification = (message, alertColor='green') => {
    setMessage(message)
    setColor(alertColor)
    
    setTimeout(() => {
      setMessage('')
      setColor('')
    }, 2000)
  }

  return (
    <>
      { matches && (
        <>
          <h1>Phonebook</h1>
          { message && color && (
            <Alert 
              message={message}
              color={color}
            />
          )}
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