import { useEffect, useState } from 'react'
import { ArrowRightLeft, MapPinned, Route, Search, TrainFront, Clock3 } from 'lucide-react'
import { fetchStations, fetchRoute } from '../services/metroService.js'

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

const popularRoutes = [
  { label: 'Bhoothnath → Zero Mile', source: 'Bhoothnath', destination: 'Zero Mile' },
  { label: 'Patna Junction → Gandhi Maidan', source: 'Patna Junction', destination: 'Gandhi Maidan' },
  { label: 'Danapur Cantonment → Patna Junction', source: 'Danapur Cantonment', destination: 'Patna Junction' },
  { label: 'Rajendra Nagar → New ISBT', source: 'Rajendra Nagar', destination: 'New ISBT' },
]

function Home() {
  const [stations, setStations] = useState(defaultStations)
  const [source, setSource] = useState('Bhoothnath')
  const [destination, setDestination] = useState('Zero Mile')
  const [routeMode, setRouteMode] = useState('shortest')
  const [route, setRoute] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadStations = async () => {
      try {
        const data = await fetchStations()
        if (data.length > 0) setStations(data)
      } catch (error) {
        setStations(defaultStations)
      }
    }
    loadStations()
  }, [])

  const handlePlanJourney = async () => {
    if (!source || !destination || source === destination) {
      setError('Select two different stations to plan a journey.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await fetchRoute(source, destination, routeMode)
      setRoute(result)
    } catch (err) {
      setError(err?.message || 'Metro service unavailable. Please retry.')
      setRoute(null)
    } finally {
      setLoading(false)
    }
  }

  const swapStations = () => {
    setSource(destination)
    setDestination(source)
  }

  return (
    <div className="page-wrap">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">PATNA METRO</span>
          <h1>Move through Patna.<br />Without the guesswork.</h1>
          <p>Plan your journey across the Patna Metro network with real route calculations and fare data.</p>
        </div>

        <div className="journey-card">
          <div className="field-group">
            <label htmlFor="source">FROM</label>
            <select id="source" value={source} onChange={(event) => setSource(event.target.value)}>
              {stations.map((station) => <option key={station} value={station}>{station}</option>)}
            </select>
          </div>

          <button type="button" className="swap-button" onClick={swapStations} aria-label="Swap stations">
            <ArrowRightLeft size={16} />
          </button>

          <div className="field-group">
            <label htmlFor="destination">TO</label>
            <select id="destination" value={destination} onChange={(event) => setDestination(event.target.value)}>
              {stations.map((station) => <option key={station} value={station}>{station}</option>)}
            </select>
          </div>

          <div className="planner-filters compact">
            <label><input type="radio" name="route-mode-home" checked={routeMode === 'shortest'} onChange={() => setRouteMode('shortest')} /> Shortest</label>
            <label><input type="radio" name="route-mode-home" checked={routeMode === 'fastest'} onChange={() => setRouteMode('fastest')} /> Fastest</label>
          </div>

          <button type="button" className="primary-button" onClick={handlePlanJourney} disabled={loading}>
            {loading ? 'Planning...' : 'PLAN JOURNEY'}
          </button>

          {error && <div className="message error">{error}</div>}
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">Network</span>
          <strong>{stations.length} Stations</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Lines</span>
          <strong>2 Lines</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Average Time</span>
          <strong>12 min</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Status</span>
          <strong>Live Data</strong>
        </article>
      </section>

      <section className="feature-strip">
        <article className="feature-card">
          <strong>Smart trip planning</strong>
          <span>Find the shortest route between stations using the Java route engine.</span>
        </article>
        <article className="feature-card">
          <strong>Fare transparency</strong>
          <span>Get quick fare estimates and passenger-category-based pricing.</span>
        </article>
        <article className="feature-card">
          <strong>Service status</strong>
          <span>Metro is running smoothly with regular service updates and commuter-friendly trip suggestions.</span>
        </article>
      </section>

      <section className="quick-routes-panel">
        <div className="section-header no-gap">
          <h2>Popular Commuter Routes</h2>
        </div>
        <div className="quick-routes-grid">
          {popularRoutes.map((route) => (
            <button
              key={route.label}
              type="button"
              className="quick-route-card"
              onClick={() => {
                setSource(route.source)
                setDestination(route.destination)
                setRoute(null)
              }}
            >
              <span className="quick-route-label">{route.label}</span>
              <span className="quick-route-meta">Quick plan</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Explore Patna Metro</h2>
          <a href="/map">View map</a>
        </div>
        <div className="map-preview-panel">
          <div className="map-preview-base" />
          <div className="map-bubble source">{source}</div>
          <div className="map-bubble destination">{destination}</div>
          <div className="map-legend">
            <span><i className="legend-dot blue" /> Blue Line</span>
            <span><i className="legend-dot orange" /> Orange Line</span>
          </div>
        </div>
      </section>

      {route && (
        <section className="route-summary card-surface journey-summary-panel">
          <div className="section-header no-gap">
            <h2>Your Journey</h2>
          </div>
          <div className="journey-summary-row">
            <div className="route-station"><MapPinned size={14} />{route.source || source}</div>
            <div className="route-arrow">→</div>
            <div className="route-station"><MapPinned size={14} />{route.destination || destination}</div>
          </div>

          <div className="summary-metrics">
            <div><Clock3 size={15} /> {route.time || '12 min'}</div>
            <div><Route size={15} /> {route.distance || '12 km'}</div>
            <div><TrainFront size={15} /> ₹{route.fare || '15'}</div>
          </div>

          <div className="trip-details-grid">
            <div className="trip-detail-card">
              <span className="trip-detail-label">Journey type</span>
              <strong>{routeMode === 'fastest' ? 'Fastest route' : 'Shortest route'}</strong>
            </div>
            <div className="trip-detail-card">
              <span className="trip-detail-label">Stops</span>
              <strong>{Array.isArray(route.path) ? route.path.length : 2}</strong>
            </div>
            <div className="trip-detail-card">
              <span className="trip-detail-label">Service</span>
              <strong>On time</strong>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home
