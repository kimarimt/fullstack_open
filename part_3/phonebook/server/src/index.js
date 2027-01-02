import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

const port = process.env.PORT || 3001
const app = express()

app.use(express.json())
app.use(cors())

morgan.token('body', (req, res) => {
  return JSON.stringify(req.body)
})

app.use(morgan('tiny', {
  skip: (req, res) => { return req.method === 'POST' }
}))

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body', {
  skip: (req, res) => { return req.method !== 'POST' }
}))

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

const generateId = () => {
  const maxId = contacts.length > 0 
    ? Math.max(...contacts.map(c => Number(c.id)))
    : 0

  return String(maxId + 1)
}

app.get('/info', (req, res) => {
  res.send(`
Phonebook has info for ${contacts.length} people
${new Date().toString()}
`)
})

app.post('/api/contacts', (req, res) => {
  const { name, phoneNumber } = req.body
  if (!name) {
    return res.status(400).json({ error: 'contact name is missing' })
  }

  if (!phoneNumber) {
    return res.status(400).json({ error: 'contact phone number is missing' })
  }

  if (contacts.find(c => c.name === name)) {
    return res.status(400).json({ error: 'contact name must be unique' })
  }

  const contact = {
    id: generateId(),
    name,
    phoneNumber
  }

  contacts = contacts.concat(contact)
  res.status(201).json(contact)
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