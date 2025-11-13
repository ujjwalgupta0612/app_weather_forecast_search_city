import React, { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('')

  function submit(e) {
    e.preventDefault()
    const trimmed = q.trim()
    if (!trimmed) return
    onSearch(trimmed)
    setQ('')
  }

  return (
    <form onSubmit={submit} className="w-full max-w-xl flex gap-2">
      <input
        className="flex-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-300"
        placeholder="Enter city (e.g. Vancouver, London)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="city"
      />
      <button type="submit" className="px-4 py-3 rounded-lg bg-sky-600 text-white">Search</button>
    </form>
  )
}