import React from 'react'

//  function to format a UNIX timestamp into a readable 
function dayFromDt(dt) {
    return new Date(dt * 1000).toLocaleDateString(undefined, { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
    })
}

// Forecast component: displays a 7 days weather
export default function Forecast({ forecast, units }) {
    if (!forecast?.list) return null

    const map = new Map()
    for (const item of forecast.list) {
        const date = new Date(item.dt * 1000).toISOString().split('T')[0]
        const hour = new Date(item.dt * 1000).getUTCHours()
        if (!map.has(date)) map.set(date, item)
        else {
            const cur = map.get(date)
            const curHour = new Date(cur.dt * 1000).getUTCHours()
            if (Math.abs(hour - 12) < Math.abs(curHour - 12)) map.set(date, item)
        }
    }

    // Take only the next 7 days
    const days = Array.from(map.values()).slice(0, 7)


   return (
        <div className="max-w-4xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-5 gap-3">
            {days.map((d) => (
                <div key={d.dt} className="bg-white p-4 rounded-xl card-shadow text-center">
                    
                    <div className="font-semibold">{dayFromDt(d.dt)}</div>

                    // icon weather
                    <img 
                        src={`https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`} 
                        alt="icon" 
                        className="mx-auto" 
                    />

                    // temperature
                    <div className="mt-2 text-lg">{Math.round(d.main.temp)}°</div>

                    // weather description
                    <div className="text-sm text-slate-500">{d.weather[0].description}</div>
                </div>
            ))}
        </div>
    )
}