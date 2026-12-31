const SearchBar = ({ searchQuery, onChange }) => (
  <div>
    <label htmlFor='searchQuery'>
      Find Countries: 
    </label>
    {' '}
    <input 
      id='searchQuery'
      type='text'
      value={searchQuery}
      onChange={onChange} 
    />
  </div>
)

export default SearchBar