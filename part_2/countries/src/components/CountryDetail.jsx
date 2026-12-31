const CountryDetail = ({ country }) => (
  <>
    <h1>{country.name.common}</h1>
    <p>Capital: {country.capital[0]}</p>
    <p>Area: {country.area}m²</p>
    <h2>Languages</h2>
    <ul>
      {Object.keys(country.languages).map(lang => 
        <li key={lang}>{country.languages[lang]}</li>
      )}
    </ul>
    <img 
      src={country.flags.png}
      alt={country.flags.alt}
    />
  </>
)

export default CountryDetail