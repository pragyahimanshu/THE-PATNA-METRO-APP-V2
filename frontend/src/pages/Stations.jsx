import { useEffect, useState } from 'react'
import { Search, Star } from 'lucide-react'
import { fetchStations } from '../services/metroService.js'

const defaultStations = [
  'Danapur Cantonment',
  'Saguna More',
  'RPS More',
  'Patliputra',
  'Rukanpura',
  'Raja Bazar',
  'Patna Zoo',
  'Vikas Bhawan',
  'Vidyut Bhawan',
  'Akashvani',
  'Patna Junction',
  'Mithapur',
  'Ramkrishna Nagar',
  'Jaganpur',
  'Khemni Chak',
  'Gandhi Maidan',
  'PMCH',
  'Patna University',
  'Moin Ul Haq Stadium',
  'Rajendra Nagar',
  'Malahi Pakri',
  'Bhoothnath',
  'Zero Mile',
  'New ISBT',
]

function StationsPage() {
  const [stations, setStations] = useState(defaultStations)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchStations()
        if (data.length > 0) setStations(data)
      } catch (error) {
        setStations(defaultStations)
      }
    }
    load()
  }, [])

  const filteredStations = stations.filter((station) => station.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="page-wrap">
      <section className="page-header">
        <div>
          <span className="eyebrow">PATNA METRO</span>
          <h2>Stations</h2>
        </div>
      </section>

      <div className="search-box">
        <Search size={16} />
        <input type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search station" />
      </div>

      <div className="station-grid">
        {filteredStations.map((station) => (
          <button type="button" key={station} className="station-card">
            <div className="station-card-top">
              <span>{station}</span>
              <Star size={16} />
            </div>
            <div className="station-card-meta">Blue Line</div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default StationsPage
