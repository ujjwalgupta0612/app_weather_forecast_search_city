import React from 'react'

export default function WeatherCard({ data, units }) {
    if (!data) return null
    const t = Math.round(data.main.temp)
    const feels = Math.round(data.main.feels_like)
    const icon = data.weather?.[0]?.icon
    const desc = data.weather?.[0]?.description
    const wind = data.wind?.speed
    const humidity = data.main?.humidity

    return (
        <div className="bg-white p-6 rounded-2xl card-shadow w-full max-w-2xl mx-auto mt-6">
            <div className="flex items-center gap-6">
                <div className="flex-1">
                    <h2 className="text-3xl font-bold">{data.name}, {data.sys?.country}</h2>
                    <p className="capitalize text-slate-600">{desc}</p>

                    <div className="mt-4 flex items-baseline gap-6">
                        <div>
                            <div className="text-6xl font-extrabold">{t}°</div>
                            <div className="text-sm text-slate-500">Feels like {feels}°</div>
                        </div>
                        <div className="text-sm text-slate-700">
                            <div>Humidity: {humidity}%</div>
                            <div>Wind: {wind} {units === 'metric' ? 'm/s' : 'mph'}</div>
                        </div>
                    </div>
                </div>

                <div className="w-28 h-28 flex items-center justify-center">
                    {icon ? (
                        <img
                            src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
                            alt={desc}
                            className="w-full h-full object-contain"
                        />
                    ) : (
                        <div className="text-3xl">🌤️</div>
                    )}
                </div>
            </div>
        </div>
    )
}