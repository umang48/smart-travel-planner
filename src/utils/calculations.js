// Haversine formula to calculate distance between two coordinates
export function calculateDistance(point1, point2) {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(point2.lat - point1.lat)
  const dLon = toRad(point2.lng - point1.lng)
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(point1.lat)) *
    Math.cos(toRad(point2.lat)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  
  return distance
}

function toRad(degrees) {
  return degrees * (Math.PI / 180)
}

// Calculate total distance for all stops
export function calculateTotalDistance(stops) {
  if (stops.length < 2) return 0
  
  let total = 0
  for (let i = 0; i < stops.length - 1; i++) {
    total += calculateDistance(stops[i], stops[i + 1])
  }
  
  return total
}

// Calculate estimated travel time based on mode
export function calculateTravelTime(distance, mode) {
  // Average speeds in km/h
  const speeds = {
    driving: 60,
    cycling: 20,
    walking: 5
  }
  
  const speed = speeds[mode] || speeds.driving
  const hours = distance / speed
  
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`
  } else if (hours < 24) {
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return m > 0 ? `${h}h ${m}m` : `${h}h`
  } else {
    const days = Math.floor(hours / 24)
    const h = Math.round(hours % 24)
    return h > 0 ? `${days}d ${h}h` : `${days}d`
  }
}

// Calculate total statistics
export function calculateTotalStats(stops, mode) {
  const distance = calculateTotalDistance(stops)
  const time = calculateTravelTime(distance, mode)
  
  return {
    distance: distance.toFixed(1),
    time,
    stops: stops.length
  }
}

// Format coordinates for display
export function formatCoordinates(lat, lng) {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`
}
