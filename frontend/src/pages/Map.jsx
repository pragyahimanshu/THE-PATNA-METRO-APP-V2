import { useEffect, useState } from 'react'
import { MapPinned } from 'lucide-react'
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

const stationLookup = [
  { name: 'Danapur Cantonment', x: 72, y: 420 },
  { name: 'Saguna More', x: 125, y: 510 },
  { name: 'RPS More', x: 195, y: 555 },
  { name: 'Patliputra', x: 280, y: 540 },
  { name: 'Rukanpura', x: 355, y: 480 },
  { name: 'Raja Bazar', x: 450, y: 430 },
  { name: 'Patna Zoo', x: 520, y: 390 },
  { name: 'Vikas Bhawan', x: 620, y: 360 },
  { name: 'Vidyut Bhawan', x: 700, y: 350 },
  { name: 'Akashvani', x: 788, y: 295 },
  { name: 'Patna Junction', x: 850, y: 225 },
  { name: 'Mithapur', x: 905, y: 330 },
  { name: 'Ramkrishna Nagar', x: 960, y: 370 },
  { name: 'Jaganpur', x: 1025, y: 430 },
  { name: 'Khemni Chak', x: 1095, y: 470 },
  { name: 'Gandhi Maidan', x: 850, y: 120 },
  { name: 'PMCH', x: 940, y: 120 },
  { name: 'Patna University', x: 1015, y: 120 },
  { name: 'Moin Ul Haq Stadium', x: 1100, y: 215 },
  { name: 'Rajendra Nagar', x: 1110, y: 320 },
  { name: 'Malahi Pakri', x: 1090, y: 420 },
  { name: 'Bhoothnath', x: 1010, y: 470 },
  { name: 'Zero Mile', x: 1085, y: 520 },
  { name: 'New ISBT', x: 1195, y: 580 },
]

const stationMap = Object.fromEntries(stationLookup.map((station) => [station.name, station]))

function MapPage() {
  const [stations, setStations] = useState(defaultStations)
  const [source, setSource] = useState('Bhoothnath')
  const [destination, setDestination] = useState('Zero Mile')
  const [route, setRoute] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const list = await fetchStations()
        if (list.length > 0) {
          setStations(list)
          if (!list.includes(source)) setSource(list[0])
          if (!list.includes(destination)) setDestination(list[1] || list[0])
        }
      } catch (error) {
        setStations(defaultStations)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const requestRoute = async () => {
      try {
        const result = await fetchRoute(source, destination, 'shortest')
        setRoute(Array.isArray(result?.path) ? result.path : [])
      } catch (error) {
        setRoute([])
      }
    }
    if (source && destination && source !== destination) {
      requestRoute()
    }
  }, [source, destination])

  const highlighted = new Set(route)
  const visibleRouteStations = route.length > 0 ? route : [source, destination]
  const visibleRoutePoints = visibleRouteStations
    .map((name) => stationMap[name])
    .filter(Boolean)
    .map((station) => `${station.x},${station.y}`)
    .join(' ')
  const routeColor = route.length > 0 ? '#ff3b30' : '#4d9dff'

  return (
    <div className="page-wrap map-page-wrap">
      <div className="map-network-header">
        <div className="map-brand-mark">
          <span>🚇</span>
        </div>
        <div className="map-brand-copy">
          <div className="map-brand-name">MPM</div>
        </div>
      </div>

      <h1 className="metro-map-title">Metro Network in Patna</h1>

      <div className="map-controls-inline">
        <label>
          From
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            {stations.map((station) => (
              <option key={station} value={station}>{station}</option>
            ))}
          </select>
        </label>
        <label>
          To
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            {stations.map((station) => (
              <option key={station} value={station}>{station}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="map-surface-map">
        <svg className="network-svg" viewBox="0 0 1200 660" preserveAspectRatio="xMidYMid meet" aria-label="Patna Metro network map">
          <path d="M 70 420 Q 140 530, 190 560 Q 270 540, 330 510 Q 390 470, 470 430 Q 540 390, 630 360 Q 700 350, 770 300 Q 840 240, 900 220 Q 970 280, 1040 470 Q 1090 460, 1160 560" fill="none" stroke="#e63946" strokeWidth="12" strokeLinecap="round" opacity="0.9" />
          <path d="M 630 350 Q 720 340, 780 300 Q 840 250, 900 220 Q 952 220, 1030 215 Q 1090 250, 1120 320 Q 1090 420, 1080 470" fill="none" stroke="#4d9dff" strokeWidth="12" strokeLinecap="round" opacity="0.9" />

          {visibleRoutePoints && (
            <polyline
              points={visibleRoutePoints}
              fill="none"
              stroke={routeColor}
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.95"
            />
          )}

          {stationLookup.map((station) => {
            const isActive = highlighted.has(station.name)
            const hasRoute = highlighted.size > 0
            return (
              <g key={station.name}>
                <circle
                  cx={station.x}
                  cy={station.y}
                  r={isActive && hasRoute ? 10 : 8}
                  fill={isActive && hasRoute ? '#ff4d4d' : '#ffffff'}
                  stroke={isActive && hasRoute ? '#ff4d4d' : '#111111'}
                  strokeWidth={isActive && hasRoute ? 2 : 2.5}
                />
                <circle cx={station.x} cy={station.y} r={isActive && hasRoute ? 6 : 4} fill={isActive && hasRoute ? '#ff4d4d' : '#111111'} />
                <text x={station.x + 14} y={station.y - 10} fontSize="16" fill="#111111" fontWeight="500">{station.name}</text>
              </g>
            )
          })}

          <g>
            <circle cx="850" cy="220" r="12" fill="#ffffff" stroke="#111111" strokeWidth="3" />
            <circle cx="850" cy="220" r="5" fill="#111111" />
            <circle cx="1120" cy="560" r="12" fill="#ffffff" stroke="#111111" strokeWidth="3" />
            <circle cx="1120" cy="560" r="5" fill="#111111" />
          </g>
        </svg>

        <div className="legend-box">
          <div className="legend-header">Line</div>
          <div className="legend-row"><span className="legend-color red" /> Line 1</div>
          <div className="legend-row"><span className="legend-color blue" /> Line 2</div>
          <div className="legend-row"><span className="legend-color black" /> Elevated/Underground Station</div>
          <div className="legend-row"><span className="legend-color white" /> Elevated/Underground Interchange</div>
        </div>
      </div>

      <div className="map-footer-caption">My Patna Metro: Travel with EASE</div>

      <div className="card-surface route-summary">
        <div className="route-head">Live route path</div>
        <div className="route-flow">
          {visibleRouteStations.map((station, index) => (
            <div key={`${station}-${index}`} className="route-station">
              <MapPinned size={14} /> {station}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MapPage
