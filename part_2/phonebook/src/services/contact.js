import axios from 'axios'

const baseUrl = 'http://localhost:3001/contacts'

const getContacts = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

export default {
  getContacts
}