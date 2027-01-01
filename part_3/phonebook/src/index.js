import express from 'express'

const port = 3001
const app = express()

let contacts = [
  {
    id: '1',
    name: 'Arto Hellas',
    phoneNumber: '213-564-7645',
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    phoneNumber: '645-324-1243',
  },
  {
    id: '3',
    name: 'Dan Abramov',
    phoneNumber: '432-657-3214',
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    phoneNumber: '786-098-5467',
  },
]

app.get('/info', (req, res) => {
  res.send(`
Phonebook has info for ${contacts.length} people
${new Date().toString()}
`)
})

app.get('/api/contacts', (req, res) => {
  res.json(contacts)
})

app.get('/api/contacts/:id', (req, res) => {
  const contactId = req.params.id
  const existingContact = contacts.find(contact => contact.id === contactId)
  if (!existingContact) {
    return res.status(404).send(`Contact with id ${contactId} not found`)
  }

  res.json(existingContact)
})

app.delete('/api/contacts/:id', (req, res) => {
  const contactId = req.params.id
  const existingContact = contacts.find(contact => contact.id === contactId)
  if (!existingContact) {
    return res.status(404).send(`Contact with id ${contactId} not found`)
  }

  contacts = contacts.filter(contact => contact.id !== contactId)
  res.status(204).end()
})

app.listen(port, () => {
  console.log(`[server] Listening on port ${port}`)
})