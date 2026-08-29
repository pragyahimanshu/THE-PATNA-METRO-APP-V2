const stationCount = (stations = []) => stations.length

export function getJourneyRecommendation(from, to, passengerType = 'regular') {
  const baseDistance = Math.max(1, Number((from && to ? Math.abs(from.length + to.length) : 0) / 16) || 10)
  const timeScore = 92 - Math.min(60, baseDistance * 2.2)
  const fareScore = 90 - Math.min(40, (passengerType === 'student' ? 12 : passengerType === 'senior' ? 15 : 8))
  const transferScore = 95 - Math.min(30, Math.max(0, baseDistance / 6))
  const score = Math.max(70, Math.min(99, Math.round((timeScore + fareScore + transferScore) / 3)))

  return {
    score,
    verdict: score >= 90 ? 'Excellent Journey' : score >= 80 ? 'Strong Route' : 'Viable Route',
    reasons: [
      'Lowest travel time',
      'Only 1 interchange',
      'Moderate distance',
      'Clear transfer planning',
    ],
    summary: `${score} / 100`,
    stationCount: stationCount([from, to]),
  }
}
