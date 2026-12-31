const SearchResults = ({ results }) => (
  <>
    {results.map(result => 
      <p key={result.cca2}>{result.name.common}</p>
    )}
  </>
)

export default SearchResults