import { useState } from 'react'

const App = () => {
  const [contacts, setContacts] = useState([
    { name: 'Arto Hellas' }
  ])
  const [contactName, setContactName] = useState('')

  return (
    <>
      <div>
        <h2>Phonebook</h2>
        <form>
          <div>
            <label htmlFor='contactName'>
              Name:
            </label>
            <input 
              type='text' 
              name='contactName' 
              id='contactName' 
            />
          </div>
          <div>
            <button type='submit'>Add</button>
          </div>
        </form>
      </div>
      <div>
        <h2>Numbers</h2>
      </div>
    </>
  )
}

export default App