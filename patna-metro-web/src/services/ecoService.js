export function calculateEcoImpact(distanceKm = 0) {
  const estimatedKg = Number((distanceKm * 0.14).toFixed(2))
  return {
    estimatedCo2Saved: estimatedKg,
    label: 'Estimated environmental impact',
    message: 'Choosing metro for this journey can reduce estimated emissions compared with a private-car trip.',
  }
}
