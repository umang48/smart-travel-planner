import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMapEvents, useMap } from 'react-leaflet'
import { Icon } from 'leaflet'
import { Search, Navigation, X } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import './Map.css'

const createNumberedIcon = (number) => {
  return new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42">
        <defs>
          <linearGradient id="grad${number}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <path d="M16 0C7.2 0 0 7.2 0 16c0 12 16 26 16 26s16-14 16-26C32 7.2 24.8 0 16 0z" 
              fill="url(#grad${number})" stroke="white" stroke-width="2"/>
        <circle cx="16" cy="16" r="10" fill="white"/>
        <text x="16" y="21" font-size="12" font-weight="bold" text-anchor="middle" fill="#667eea">${number}</text>
      </svg>
    `)}`,
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -42]
  })
}

function MapClickHandler({ onAddStop }) {
  useMapEvents({
    click: (e) => {
      onAddStop(e.latlng.lat, e.latlng.lng)
    }
  })
  return null
}

function LocationSearch({ onLocationSelect, onUpdateStop }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const map = useMap()

  const searchLocation = async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`
      )
      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (result) => {
    const lat = parseFloat(result.lat)
    const lng = parseFloat(result.lon)
    onLocationSelect(lat, lng, result.display_name)
    map.flyTo([lat, lng], 13)
    setQuery('')
    setResults([])
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          map.flyTo([latitude, longitude], 13)
          onLocationSelect(latitude, longitude, 'Current Location')
        },
        (error) => {
          alert('Unable to get your location')
        }
      )
    }
  }

  return (
    <div className="location-search">
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search location..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            searchLocation(e.target.value)
          }}
          className="search-input"
        />
        {query && (
          <button
            className="clear-search"
            onClick={() => {
              setQuery('')
              setResults([])
            }}
          >
            <X size={16} />
          </button>
        )}
        <button
          className="location-btn"
          onClick={getCurrentLocation}
          title="Use current location"
        >
          <Navigation size={18} />
        </button>
      </div>
      
      {results.length > 0 && (
        <div className="search-results">
          {results.map((result, index) => (
            <div
              key={index}
              className="search-result-item"
              onClick={() => handleSelect(result)}
            >
              <Search size={14} />
              <span>{result.display_name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Map({ stops, onAddStop, onUpdateStop, center, zoom, showRoute }) {
  const positions = stops.map(stop => [stop.lat, stop.lng])

  return (
    <div className="map-container">
      <div className="map-instructions">
        <span className="instruction-badge">💡 Click map to add stops or search locations</span>
      </div>
      <MapContainer
        center={center}
        zoom={zoom}
        className="map"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onAddStop={onAddStop} />
        <LocationSearch onLocationSelect={onAddStop} onUpdateStop={onUpdateStop} />
        
        {stops.map((stop, index) => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lng]}
            icon={createNumberedIcon(index + 1)}
          >
            <Popup>
              <div className="popup-content">
                <h3>{stop.name}</h3>
                <p className="popup-coords">
                  📍 {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
        
        {showRoute && positions.length > 1 && (
          <Polyline
            positions={positions}
            color="#667eea"
            weight={4}
            opacity={0.7}
            dashArray="10, 10"
          />
        )}
      </MapContainer>
    </div>
  )
}

export default Map
