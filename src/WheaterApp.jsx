import React, {useState} from 'react'

export const WheaterApp = () => {

  const urlBase = 'https://api.openweathermap.org/data/2.5/weather?q='
  const API_KEY = 'd102eeed77a327eb6405ec2a86158f72'

  const [ciudad, setCiudad] = useState('')
  const [dataClima, setdataClima] = useState(null)
  const difKelvin = 273.15 

  const handleCambioCiudad = (e) => {
    setCiudad(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (ciudad.length > 0) fetchClima()
  }

  const fetchClima = async () =>{
    try{
      const response = await fetch(`${urlBase}${ciudad}&appid=${API_KEY}`)
      const data = await response.json()
      console.log('icon code:', data?.weather?.[0]?.icon)
      setdataClima(data)
    } catch (error) {
      console.error('Ocurrió el siguiente problema:  ', error)
    }
  }

  return (
    <div className='container'>
      <h1>Aplicación del clima</h1>
      <form onSubmit={handleSubmit}>
        <input 
        type="text" 
        value={ciudad}
        onChange={handleCambioCiudad}/>
        <button type='submit'>Buscar</button>
      </form>
      {
        dataClima && (
          <div>
            <h2>{dataClima.name}</h2>
            <p>temperatura: {parseInt(dataClima?.main?.temp - difKelvin)}°C</p>
            <p>Condicion meteorológica: {dataClima?.weather?.[0]?.description}</p>
            <img src={`https://openweathermap.org/img/wn/${dataClima?.weather?.[0]?.icon}@2x.png`} className='img-clima'/>
          </div>
        )
      }
    </div>
  )
}
