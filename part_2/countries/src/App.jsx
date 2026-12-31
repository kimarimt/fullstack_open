import { useState, useEffect } from 'react'
import countryService from './service/country'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import CountryDetail from './components/CountryDetail'

const App = () => {
  const [countries, setCountries] = useState(null)
  const [selected, setSelected] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const searchResults = countries && countries.filter(country => 
    country.name.common.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const fetchCountries = async () => {
      const countriesData = await countryService.getAll()
      setCountries(countriesData)
    }

    fetchCountries()
  }, [])

  const handleSelected = (country) => {
    setSelected(country)
  }

  return (
    <>
      {searchResults && (
        <>
          {!selected && (
            <>
              <SearchBar 
                searchQuery={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <div>
                {searchResults.length === 0 &&
                  <p>No results found!</p>
                }
                {searchResults.length === 1 &&
                  <CountryDetail country={searchResults[0]} />
                }
                {searchResults.length > 1 && searchResults.length < 11 &&
                  <SearchResults 
                    results={searchResults}
                    onClick={handleSelected}
                  />
                }
                {searchResults.length > 10 && 
                  <p>Too many results, specify another filter</p>
                }
              </div>
            </>
          )}
          {selected && (
            <>
              <CountryDetail country={selected} />
              <br />
              <button onClick={() => setSelected(null)}>
                Back
              </button>
            </>
          )}
        </>
      )}
    </>
  )
}

export default App