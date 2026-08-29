import { stations, stationMap } from '../data/stations.js'
import { routes, routeMap } from '../data/routes.js'
import { fareRules } from '../data/fareRules.js'

export function getStations() {
  return stations
}

export function getStationById(id) {
  return stationMap[id] || null
}

export function getStationByName(name) {
  return stations.find((station) => station.name.toLowerCase() === name.toLowerCase()) || null
}

export function calculateDistance(from, to) {
  const fromStation = getStationById(from)
  const toStation = getStationById(to)

  if (!fromStation || !toStation) return 0

  const graph = new Map()
  routes.forEach((route) => {
    if (!graph.has(route.from)) graph.set(route.from, [])
    if (!graph.has(route.to)) graph.set(route.to, [])
    graph.get(route.from).push({ to: route.to, distance: route.distance, time: route.time })
    graph.get(route.to).push({ to: route.from, distance: route.distance, time: route.time })
  })

  const queue = [{ station: from, distance: 0 }]
  const visited = new Set()

  while (queue.length) {
    queue.sort((a, b) => a.distance - b.distance)
    const current = queue.shift()
    if (visited.has(current.station)) continue
    visited.add(current.station)
    if (current.station === to) return current.distance

    for (const next of graph.get(current.station) || []) {
      if (!visited.has(next.to)) {
        queue.push({ station: next.to, distance: current.distance + next.distance })
      }
    }
  }

  return 0
}

export function calculateFare(from, to, passengerType = 'regular') {
  const distance = calculateDistance(from, to)
  const discountRate = fareRules.discounts[passengerType] || 0
  const baseFare = fareRules.baseDistanceBands.find((band) => distance <= band.max)?.fare || fareRules.baseDistanceBands.at(-1).fare

  const finalFare = Math.round(baseFare * (1 - discountRate))

  return {
    distance,
    baseFare,
    discountRate,
    totalFare: finalFare,
    passengerType,
  }
}

export function findRoute(from, to, preference = 'fastest') {
  const start = getStationById(from)
  const end = getStationById(to)

  if (!start || !end) {
    return null
  }

  const graph = new Map()
  routes.forEach((route) => {
    if (!graph.has(route.from)) graph.set(route.from, [])
    if (!graph.has(route.to)) graph.set(route.to, [])
    graph.get(route.from).push({ to: route.to, distance: route.distance, time: route.time, line: route.line })
    graph.get(route.to).push({ to: route.from, distance: route.distance, time: route.time, line: route.line })
  })

  const queue = [{ station: from, cost: 0, path: [from], time: 0 }]
  const visited = new Map()

  while (queue.length) {
    queue.sort((a, b) => {
      const scoreA = preference === 'shortest' ? a.cost : a.time
      const scoreB = preference === 'shortest' ? b.cost : b.time
      return scoreA - scoreB
    })

    const current = queue.shift()

    if (visited.has(current.station) && visited.get(current.station).cost <= current.cost) {
      continue
    }

    visited.set(current.station, { cost: current.cost, time: current.time })

    if (current.station === to) {
      const finalStations = current.path.map((stationId) => getStationById(stationId)?.name).filter(Boolean)
      return {
        stations: finalStations,
        distance: Number(current.cost.toFixed(2)),
        time: Number(current.time.toFixed(2)),
        fare: calculateFare(from, to).totalFare,
        lines: [...new Set(current.path.map((stationId) => getStationById(stationId)?.line).filter(Boolean))],
        interchanges: current.path.length > 0 ? 1 : 0,
      }
    }

    for (const next of graph.get(current.station) || []) {
      if (current.path.includes(next.to)) continue
      queue.push({
        station: next.to,
        cost: current.cost + next.distance,
        path: [...current.path, next.to],
        time: current.time + next.time,
      })
    }
  }

  return null
}

export function getStationDetails(stationId) {
  const station = getStationById(stationId)
  if (!station) return null

  const connected = routeMap.get(stationId) || []
  return {
    ...station,
    connectedStations: connected.map((route) => ({
      stationId: route.to,
      name: stationMap[route.to]?.name,
      line: route.line,
    })),
    previous: connected[0]?.to || null,
    next: connected[connected.length - 1]?.to || null,
  }
}
