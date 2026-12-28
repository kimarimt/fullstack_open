const Filter = ({ searchQuery, onChange }) => (
  <>
    <label htmlFor='searchQuery'>
      Search Contacts:
    </label>
    <input 
      id='searchQuery'
      type='text'
      value={searchQuery}
      onChange={onChange}
    />
  </>
)

export default Filter