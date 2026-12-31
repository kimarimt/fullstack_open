const SearchResults = ({ results, onClick }) => (
  <>
    {results.map(result => 
      <p key={result.cca2}>
        {result.name.common}
        {' '}
        <button onClick={() => onClick(result)}>
          Show
        </button>
      </p>
    )}
  </>
)

export default SearchResults