import { useState, useEffect } from 'react'
import axios from 'axios'

const countriesUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'
const weatherApiKey = import.meta.env.VITE_WEATHER_KEY

const Filter = ({value, handler}) => {
  return <div> find countries <input type='text' value={value} onChange={handler} /> </div>
}

const CountryDetails = ({country}) => {
  const [weatherData, setWeatherData] = useState(null)
  
  useEffect(() => {
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?lat=${country.latlng[0]}&lon=${country.latlng[1]}&appid=${weatherApiKey}`)
      .then(response => setWeatherData(response.data))
  },[])
  
  return (
    <>
      <h1>{country.name.common}</h1>
      
      <p>Capital: {country.capital[0]}</p>
      <p>Area: {country.area}</p>
      
      <h2>Languages</h2>
      {Object.values(country.languages).map(language => <p key={language}>{language}</p>)}
      <img src={country.flags.png} alt={`Flag of ${country.name.common}`} width='150' />
      
      {weatherData && (
        <>
          <h2>Weather in {country.capital[0]}</h2>
          <p>Temperature: {weatherData.main.temp} Celcius</p>
          <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt={weatherData.weather[0].description} />
          <p>Wind: {weatherData.wind.speed} m/s</p>
        </>
      )}
    </>
  )
}

const CountryItem = ({country}) => {
  const [show, setShow] = useState(false)
  
  if(show){
    return (
      <>
        <button onClick={() => setShow(false)} >Hide</button>
        <CountryDetails country={country} />
      </>
    )
  }else{
    return <p>{country.name.common} <button onClick={() => setShow(true) } >Show</button></p>
  }
}

const CountryList = ({countries}) => {
  return countries.map(country => <CountryItem key={country.name.common} country={country} />)
}

const Countries = ({countries, filter}) => {
  if(countries){
    let filteredCountries = countries.filter(country => (country.name.common.toLowerCase().includes(filter.toLowerCase()) && filter!=='') )
  
    if(filteredCountries.length > 10){
      return <p>Too many matches, specify another filter</p>
    }else if(filteredCountries.length === 1){
      return <CountryDetails country={filteredCountries[0]} />
    }else if(filteredCountries.length <= 10){
      return <CountryList countries={filteredCountries} />
    }
  }
}




function App() {
  const [countries, setCountries] = useState(null)
  const [newFilter, setNewFilter] = useState('')
  
  useEffect(() => {
    axios
    .get(countriesUrl)
    .then(response => setCountries(response.data))
  },[])
  
  const handleFilterChange = e => setNewFilter(e.target.value)
  
  return (
    <>
      <Filter value={newFilter} handler={handleFilterChange} />
      <Countries countries={countries} filter={newFilter} />
    </>
  )
  
}

export default App
