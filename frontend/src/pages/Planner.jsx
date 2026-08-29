import { useEffect, useState } from 'react'
import { ArrowRightLeft, CalendarDays, Clock3, MapPinned, Search, TrainFront } from 'lucide-react'
import { fetchRoute, fetchStations } from '../services/metroService.js'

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

function Planner() {
  const [stationCatalog, setStationCatalog] = useState(defaultStations)
  const [source, setSource] = useState('Bhoothnath')
  const [destination, setDestination] = useState('Zero Mile')
  const [routeMode, setRouteMode] = useState('shortest')
  const [routeResult, setRouteResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadStations = async () => {
      try {
        const stations = await fetchStations()
        if (stations.length > 0) {
          setStationCatalog(stations)
          if (!stations.includes(source)) setSource(stations[0])
          if (!stations.includes(destination)) setDestination(stations[1] || stations[0])
        }
      } catch (error) {
        setStationCatalog(defaultStations)
      }
    }
    loadStations()
  }, [])

  const handleSwap = () => {
    setSource(destination)
    setDestination(source)
  }

  const handlePlan = async () => {
    if (!source || !destination || source === destination) {
      setError('Choose two different stations.');
      return;
    }

    setLoading(true)
    setError('')

    try {
      const result = await fetchRoute(source, destination, routeMode)
      setRouteResult(result)
    } catch (err) {
      setError(err?.message || 'Route unavailable. Please retry.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrap">
      <section className="planner-page card-surface">
        <div className="section-header no-gap">
          <h2>Plan Your Journey</h2>
        </div>

        <div className="planner-box">
          <div className="field-group">
            <label htmlFor="planner-source">FROM</label>
            <select id="planner-source" value={source} onChange={(event) => setSource(event.target.value)}>
              {stationCatalog.map((station) => (
                <option key={station} value={station}>{station}</option>
              ))}
            </select>
          </div>

          <button type="button" className="swap-button plain" onClick={handleSwap} aria-label="Swap source and destination">
            <ArrowRightLeft size={16} />
          </button>

          <div className="field-group">
            <label htmlFor="planner-destination">TO</label>
            <select id="planner-destination" value={destination} onChange={(event) => setDestination(event.target.value)}>
              {stationCatalog.map((station) => (
                <option key={station} value={station}>{station}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="planner-options">
          <div className="mini-info"><CalendarDays size={15} /> 16 Feb 2024</div>
          <div className="mini-info"><Clock3 size={15} /> 10:21 AM</div>
        </div>

        <div className="planner-filters">
          <label><input type="radio" name="route" checked={routeMode === 'shortest'} onChange={() => setRouteMode('shortest')} /> Shortest</label>
          <label><input type="radio" name="route" checked={routeMode === 'fastest'} onChange={() => setRouteMode('fastest')} /> Fastest</label>
        </div>

        <button type="button" className="primary-button" onClick={handlePlan} disabled={loading}>
          {loading ? 'Searching...' : 'PLAN JOURNEY'}
        </button>

        {error && <div className="message error">{error}</div>}

        {routeResult && (
          <div className="route-result">
            <div className="route-head">Route Result</div>
            <div className="route-flow">
              <div className="route-station"><MapPinned size={14} />{routeResult.source}</div>
              <div className="route-arrow">→</div>
              <div className="route-station"><MapPinned size={14} />{routeResult.destination}</div>
            </div>
            <div className="summary-metrics">
              <div><TrainFront size={15} /> {routeResult.time || '12 min'}</div>
              <div><Search size={15} /> {routeResult.distance || '12 km'}</div>
              <div><MapPinned size={15} /> ₹{routeResult.fare || '15'}</div>
            </div>
            <div className="timeline-list">
              {(routeResult.path || []).map((station, index) => (
                <div key={`${station}-${index}`} className="timeline-item">
                  <span className="timeline-dot" />
                  <span>{station}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default Planner
