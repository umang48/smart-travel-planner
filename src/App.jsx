import { useState, useCallback, useEffect } from 'react'
import Map from './components/Map'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import { calculateDistance, calculateTotalStats } from './utils/calculations'
import { saveToLocalStorage, loadFromLocalStorage } from './utils/storage'
import './App.css'

function App() {
  const [stops, setStops] = useState(() => loadFromLocalStorage('stops') || [])
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060])
  const [mapZoom, setMapZoom] = useState(12)
  const [routeMode, setRouteMode] = useState(() => loadFromLocalStorage('routeMode') || 'driving')
  const [showRoute, setShowRoute] = useState(true)
  const [savedTrips, setSavedTrips] = useState(() => loadFromLocalStorage('savedTrips') || [])

  const addStop = useCallback((lat, lng, name = '') => {
    const newStop = {
      id: Date.now().toString(),
      lat,
      lng,
      name: name || `Stop ${stops.length + 1}`,
      timestamp: new Date().toISOString()
    }
    setStops(prev => [...prev, newStop])
  }, [stops.length])

  const removeStop = useCallback((id) => {
    setStops(prev => prev.filter(stop => stop.id !== id))
  }, [])

  const updateStop = useCallback((id, updates) => {
    setStops(prev => prev.map(stop => 
      stop.id === id ? { ...stop, ...updates } : stop
    ))
  }, [])

  const reorderStops = useCallback((newStops) => {
    setStops(newStops)
  }, [])

  const clearAllStops = useCallback(() => {
    if (stops.length > 0 && !window.confirm('Clear all stops?')) return
    setStops([])
  }, [stops.length])

  const saveTrip = useCallback((name) => {
    const trip = {
      id: Date.now().toString(),
      name,
      stops,
      routeMode,
      createdAt: new Date().toISOString()
    }
    const updated = [...savedTrips, trip]
    setSavedTrips(updated)
    saveToLocalStorage('savedTrips', updated)
    return trip
  }, [stops, routeMode, savedTrips])

  const loadTrip = useCallback((trip) => {
    setStops(trip.stops)
    setRouteMode(trip.routeMode)
    if (trip.stops.length > 0) {
      setMapCenter([trip.stops[0].lat, trip.stops[0].lng])
    }
  }, [])

  const deleteTrip = useCallback((id) => {
    const updated = savedTrips.filter(t => t.id !== id)
    setSavedTrips(updated)
    saveToLocalStorage('savedTrips', updated)
  }, [savedTrips])

  const exportTrip = useCallback(() => {
    const data = {
      stops,
      routeMode,
      stats: calculateTotalStats(stops, routeMode),
      exportedAt: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `trip-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [stops, routeMode])

  const importTrip = useCallback((file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        if (data.stops && Array.isArray(data.stops)) {
          setStops(data.stops)
          if (data.routeMode) setRouteMode(data.routeMode)
        }
      } catch (error) {
        alert('Invalid trip file')
      }
    }
    reader.readAsText(file)
  }, [])

  const reverseRoute = useCallback(() => {
    setStops([...stops].reverse())
  }, [stops])

  // Auto-save to localStorage
  useEffect(() => {
    saveToLocalStorage('stops', stops)
  }, [stops])

  useEffect(() => {
    saveToLocalStorage('routeMode', routeMode)
  }, [routeMode])

  const optimizeRoute = useCallback(() => {
    if (stops.length < 3) return
    
    const optimized = [...stops]
    const start = optimized[0]
    
    let remaining = optimized.slice(1)
    let current = start
    const result = [start]
    
    while (remaining.length > 0) {
      let nearest = remaining[0]
      let nearestIndex = 0
      let minDistance = calculateDistance(current, nearest)
      
      for (let i = 1; i < remaining.length; i++) {
        const distance = calculateDistance(current, remaining[i])
        if (distance < minDistance) {
          minDistance = distance
          nearest = remaining[i]
          nearestIndex = i
        }
      }
      
      result.push(nearest)
      current = nearest
      remaining.splice(nearestIndex, 1)
    }
    
    setStops(result)
  }, [stops])

  const stats = calculateTotalStats(stops, routeMode)

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar
          stops={stops}
          onRemoveStop={removeStop}
          onUpdateStop={updateStop}
          onReorderStops={reorderStops}
          onClearAll={clearAllStops}
          onOptimize={optimizeRoute}
          onReverse={reverseRoute}
          onSaveTrip={saveTrip}
          onExportTrip={exportTrip}
          onImportTrip={importTrip}
          savedTrips={savedTrips}
          onLoadTrip={loadTrip}
          onDeleteTrip={deleteTrip}
          stats={stats}
          routeMode={routeMode}
          onRouteModeChange={setRouteMode}
          showRoute={showRoute}
          onShowRouteChange={setShowRoute}
        />
        <Map
          stops={stops}
          onAddStop={addStop}
          onUpdateStop={updateStop}
          center={mapCenter}
          zoom={mapZoom}
          showRoute={showRoute}
        />
      </div>
    </div>
  )
}

export default App
