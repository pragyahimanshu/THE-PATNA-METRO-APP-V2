import { api } from './api.js'

function normalizeStationName(station) {
  if (!station) return ''
  if (typeof station === 'string') return station
  if (typeof station === 'object') {
    return station.name || station.stationName || station.label || ''
  }
  return String(station)
}

export async function fetchStations() {
  try {
    const data = await api.getStations()
    const list = Array.isArray(data) ? data : data?.stations || []
    return list.map(normalizeStationName).filter(Boolean)
  } catch (error) {
    return []
  }
}

export async function fetchRoute(source, destination, preference = 'shortest') {
  try {
    const data = await api.planRoute({ source, destination, preference })
    return data
  } catch (error) {
    throw error
  }
}

export async function fetchFare(source, destination, passengerType = 'regular', passengers = 1) {
  try {
    const data = await api.calculateFare({ source, destination, passengerType, passengers })
    return data
  } catch (error) {
    throw error
  }
}
