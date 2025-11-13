//  URL for OpenWeatherMap API

const BASE = 'https://api.openweathermap.org/data/2.5'

// API key information uising from .env file
const KEY = import.meta.env.VITE_OWM_API_KEY

async function fetchJSON(url) {
    const res = await fetch(url)
    if (!res.ok) {
        const txt = await res.text()
        throw new Error(`${res.status} ${res.statusText} - ${txt}`)
    }
    return res.json()
}

// Current Weather by City
export async function getCurrentWeatherByCity(q, units = 'metric') {
    const url = `${BASE}/weather?q=${encodeURIComponent(q)}&units=${units}&appid=${KEY}`
    return fetchJSON(url)
}


export async function getForecastByCity(q, units = 'metric') {
    const url = `${BASE}/forecast?q=${encodeURIComponent(q)}&units=${units}&appid=${KEY}`
    return fetchJSON(url)
}

// Weather by Co-ordinates
export async function getWeatherByCoords(lat, lon, units = 'metric') {
    const url = `${BASE}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${KEY}`
    return fetchJSON(url)
}

// Forecast by co=ordinates
export async function getForecastByCoords(lat, lon, units = 'metric') {
    const url = `${BASE}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${KEY}`
    return fetchJSON(url)
}