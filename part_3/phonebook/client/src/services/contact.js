import axios from 'axios'

const baseUrl = 'http://localhost:3001/api/contacts'

const addContact = async (newContact) => {
  const response = await axios.post(baseUrl, newContact)
  return response.data
}

const getContacts = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const editContact = async (contactId, updatedContact) => {
  const response = await axios.put(`${baseUrl}/${contactId}`, updatedContact)
  return response.data
}

const deleteContact = async (contactId) => {
  await axios.delete(`${baseUrl}/${contactId}`)
}

export default {
  addContact,
  getContacts,
  editContact,
  deleteContact
}