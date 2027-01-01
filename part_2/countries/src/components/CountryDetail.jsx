import { useState, useEffect } from 'react'
import weatherService from '../service/weather'

const CountryDetail = ({ country }) => {
  const [currentWeather, setCurrentWeather] = useState(null)

  useEffect(() => {
    const fetchWeatherData = async () => {
      const captial = country.capital[0]
      const weatherData = await weatherService.getWeatherData(captial)
      setCurrentWeather(weatherData)
    }

    fetchWeatherData()
  }, [country])

  return (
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
      {currentWeather && (
        <>
          <h2>Weather in {currentWeather.location.name}</h2>
          <p>Temp: {currentWeather.current.temp_c}°C</p>
          <img 
            src={currentWeather.current.condition.icon}
            alt={currentWeather.current.condition.text}
          />
          <p>Wind speed: {Math.round(currentWeather.current.wind_mph / 2.237, 2)} m/s</p>
        </>
      )}
    </>
  )
}

export default CountryDetail