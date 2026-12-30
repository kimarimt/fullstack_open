import { useState } from 'react'

const NewContactForm = ({ addContact }) => {
  const [contactName, setContactName] = useState('')
  const [contactNumber, setContactNumber] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const success = await addContact(contactName, contactNumber)
    if (success) {
      setContactName('')
      setContactNumber('')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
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
  )
}

export default NewContactForm