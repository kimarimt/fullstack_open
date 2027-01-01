const Contacts = ({ contacts, onClick }) => (
  <>
    {contacts.map(contact => 
      <p key={contact.id}>
        {contact.name} {contact.phoneNumber}
        <button onClick={() => onClick(contact.id)}>
          delete
        </button>
      </p>
    )}
  </>
)

export default Contacts