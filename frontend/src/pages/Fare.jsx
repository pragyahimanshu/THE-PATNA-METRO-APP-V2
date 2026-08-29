import { useEffect, useState } from 'react'
import { fetchFare, fetchStations } from '../services/metroService.js'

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

function FarePage() {
  const [stations, setStations] = useState(defaultStations)
  const [source, setSource] = useState('Bhoothnath')
  const [destination, setDestination] = useState('Zero Mile')
  const [passengerType, setPassengerType] = useState('regular')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadStations = async () => {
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
    loadStations()
  }, [])

  const handleCalculate = async () => {
    setError('')
    try {
      const data = await fetchFare(source, destination, passengerType, 1)
      setResult(data)
    } catch (err) {
      setError(err?.message || 'Fare calculation unavailable.')
    }
  }

  return (
    <div className="page-wrap">
      <section className="page-header">
        <div>
          <span className="eyebrow">PATNA METRO</span>
          <h2>Fare</h2>
        </div>
      </section>

      <div className="card-surface fare-box">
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

        <label>
          Passenger
          <select value={passengerType} onChange={(event) => setPassengerType(event.target.value)}>
            <option value="regular">Regular</option>
            <option value="student">Student</option>
            <option value="senior">Senior</option>
          </select>
        </label>

        <button type="button" className="primary-button" onClick={handleCalculate}>Calculate Fare</button>
        {error && <div className="message error">{error}</div>}
      </div>

      {result && (
        <div className="card-surface fare-summary">
          <h3>Fare Summary</h3>
          <div className="fare-row"><span>Base Fare</span><strong>₹{result.baseFare || 20}</strong></div>
          <div className="fare-row"><span>Discount</span><strong>{result.discount || 0}%</strong></div>
          <div className="fare-row"><span>Final Fare</span><strong>₹{result.finalFare || result.totalFare || 20}</strong></div>
        </div>
      )}
    </div>
  )
}

export default FarePage
