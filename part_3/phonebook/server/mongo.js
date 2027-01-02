import mongoose from 'mongoose'

if (process.argv.length < 3) {
  console.log('Please enter your MongoDB password')
  process.exit(1)
}

const dbPassword = process.argv[2]
const mongoUrl = `mongodb+srv://kimarimt:${dbPassword}@cluster0.of2o7.mongodb.net/`

const contactSchema = new mongoose.Schema({
  name: String,
  phoneNumber: String
})

const Contact = mongoose.model('Contact', contactSchema)

mongoose.set('strictQuery', false)
await mongoose.connect(mongoUrl, { family: 4 })

if (process.argv.length > 3) {
  const [name, phoneNumber] = process.argv.slice(3)
  const contact = new Contact({ name, phoneNumber })

  contact.save().then(savedContact => {
    console.log(`Added ${savedContact.name} number ${savedContact.phoneNumber} to phonebook`)
    mongoose.connection.close()
  })
} else if (process.argv.length === 3) {
  console.log('Phonebook:')
  
  Contact
    .find({})
    .then(contacts => {
      contacts.forEach(contact => {
        console.log(`${contact.name} ${contact.phoneNumber}`)
      })
    })
  
  mongoose.connection.close()
}