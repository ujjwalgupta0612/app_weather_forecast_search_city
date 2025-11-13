import React, { useState, useEffect } from 'react'
import SearchBar from './components/WeatherSearchBar'
import WeatherCard from './components/WeatherCard'
import Forecast from './components/WeatherForecast'

function App() {
    const [query, setQuery] = useState('')
    const [current, setCurrent] = useState(null)
    const [forecast, setForecast] = useState([])
    const [units, setUnits] = useState('metric')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const API_KEY = import.meta.env.VITE_OWM_API_KEY

    // Fetch weather by city
    const fetchWeatherByCity = async (city) => {
        if (!city) return
        setLoading(true)
        setError(null)
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${units}&appid=${API_KEY}`
            )
            if (!res.ok) throw new Error('City not found')
            const data = await res.json()
            setCurrent(data)
            setQuery(city)

            // Forecast
            const fcRes = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${units}&appid=${API_KEY}`
            )
            const fcData = await fcRes.json()
            setForecast(fcData.list || [])
        } catch (err) {
            setError(err.message)
            setCurrent(null)
            setForecast([])
        } finally {
            setLoading(false)
        }
    }

    // Weather by coordinates
    const fetchWeatherByCoords = async (lat, lon) => {
        if (!lat || !lon) return
        setLoading(true)
        setError(null)
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
            )
            const data = await res.json()
            setCurrent(data)
            setQuery(data.name)

            const fcRes = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
            )
            const fcData = await fcRes.json()
            setForecast(fcData.list || [])
        } catch (err) {
            setError(err.message)
            setCurrent(null)
            setForecast([])
        } finally {
            setLoading(false)
        }
    }

    // Convert Celsius to Fahrenheit
    const toggleUnits = () => setUnits(units === 'metric' ? 'imperial' : 'metric')

  
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeatherByCoords(position.coords.latitude, position.coords.longitude)
                },
                () => {
                    fetchWeatherByCity('Toronto')
                }
            )
        } else {
            fetchWeatherByCity('Toronto')
        }
      
    }, [])

  
    useEffect(() => {
        if (!query) return
        if (current?.coord) fetchWeatherByCoords(current.coord.lat, current.coord.lon)
        else fetchWeatherByCity(query)

    }, [units])

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white pb-12">
            <header className="py-8">
                <h1 className="text-center text-4xl font-extrabold">App Weather Forecast!!!</h1>
                <p className="text-center text-slate-600 mt-2">
                    Automatically shows your local weather on load — or search any city.
                </p>
            </header>

            <main className="px-4">
                <div className="flex items-center justify-between max-w-4xl mx-auto gap-4">
                    <SearchBar onSearch={fetchWeatherByCity} />
                    <div className="flex items-center gap-2">
                        <label className="text-sm text-slate-600 mr-2">Units</label>
                        <button
                            className="px-3 py-2 rounded-lg border bg-white hover:bg-slate-50"
                            onClick={toggleUnits}
                        >
                            {units === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
                        </button>
                    </div>
                </div>

                {loading && (
                    <div className="max-w-2xl mx-auto mt-6 text-center">Loading...</div>
                )}

                {error && (
                    <div className="max-w-2xl mx-auto mt-6 bg-red-50 border border-red-200 p-4 rounded">{error}</div>
                )}

                {!loading && !error && current && (
                    <>
                        <WeatherCard data={current} units={units} />
                        <Forecast forecast={forecast} units={units} />
                    </>
                )}

                {!loading && !current && !error && (
                    <div className="max-w-2xl mx-auto mt-6 text-center text-slate-500">
                        No data — try searching for a city.
                    </div>
                )}
            </main>

            <footer className="mt-10 text-center text-sm text-slate-500">
                Data provided by OpenWeatherMap
            </footer>
        </div>
    )
}

export default App
