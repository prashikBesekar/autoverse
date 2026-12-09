import { useState } from "react"
import { vehicles } from "./data/vehicles"
import VehicleCard from "./components/VehicleCard"

export default function App() {
  const [search, setSearch] = useState("")
  const [type, setType] = useState("all")

  const filtered = vehicles.filter(v => {
    const matchesText = v.name.toLowerCase().includes(search.toLowerCase())
    const matchesType = type === "all" || v.type === type
    return matchesText && matchesType
  })

  return (
    <div>
      <h1 className="title">AutoVerse</h1>
      <p className="subtitle">Cars and bikes, all in one place.</p>

      <input
        id="search"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search vehicles..."
      />
      <select id="typeFilter" value={type} onChange={e => setType(e.target.value)}>
        <option value="all">All</option>
        <option value="car">Cars</option>
        <option value="bike">Bikes</option>
      </select>

      <p id="count">{filtered.length} vehicles found</p>

      <div className="card-list">
        {filtered.map(v => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </div>
  )
}