import axios from 'axios'

const baseUrl = 'http://api.weatherapi.com/v1/current.json'
const apiKey = import.meta.env.VITE_WEATHER_KEY

const getWeatherData = async (capital) => {
  const params = {
    key: apiKey,
    q: capital
  }

  const response = await axios.get(baseUrl, { 
    params 
  })
  return response.data
}

export default {
  getWeatherData
}