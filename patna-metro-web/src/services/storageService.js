const STORAGE_KEYS = {
  recentJourneys: 'patna-metro-recent-journeys',
  favourites: 'patna-metro-favourites',
  accessibility: 'patna-metro-accessibility',
}

export function saveRecentJourney(journey) {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEYS.recentJourneys) || '[]')
  const next = [journey, ...current.filter((item) => item.from !== journey.from || item.to !== journey.to)].slice(0, 5)
  localStorage.setItem(STORAGE_KEYS.recentJourneys, JSON.stringify(next))
  return next
}

export function getRecentJourneys() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.recentJourneys) || '[]')
  } catch {
    return []
  }
}

export function getFavourites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.favourites) || '[]')
  } catch {
    return []
  }
}

export function saveFavourites(favourites) {
  localStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(favourites))
  return favourites
}

export function getAccessibilityMode() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.accessibility) || '{"mode":"standard"}')
  } catch {
    return { mode: 'standard' }
  }
}

export function saveAccessibilityMode(mode) {
  localStorage.setItem(STORAGE_KEYS.accessibility, JSON.stringify({ mode }))
  return mode
}
