import { useState, useRef } from 'react'
import { Route, Trash2, Sparkles, MapPin, Car, Bike, Footprints, Eye, EyeOff, Save, Download, Upload, ArrowUpDown, Clock } from 'lucide-react'
import StopItem from './StopItem'
import SavedTrips from './SavedTrips'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import './Sidebar.css'

function Sidebar({
  stops,
  onRemoveStop,
  onUpdateStop,
  onReorderStops,
  onClearAll,
  onOptimize,
  onReverse,
  onSaveTrip,
  onExportTrip,
  onImportTrip,
  savedTrips,
  onLoadTrip,
  onDeleteTrip,
  stats,
  routeMode,
  onRouteModeChange,
  showRoute,
  onShowRouteChange
}) {
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [tripName, setTripName] = useState('')
  const [showSavedTrips, setShowSavedTrips] = useState(false)
  const fileInputRef = useRef(null)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over.id) {
      const oldIndex = stops.findIndex(stop => stop.id === active.id)
      const newIndex = stops.findIndex(stop => stop.id === over.id)
      onReorderStops(arrayMove(stops, oldIndex, newIndex))
    }
  }

  const handleSaveTrip = () => {
    if (tripName.trim()) {
      onSaveTrip(tripName.trim())
      setTripName('')
      setShowSaveDialog(false)
      setShowSavedTrips(true)
    }
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      onImportTrip(file)
    }
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">
          <Route size={24} />
          Trip Itinerary
        </h2>
        
        <div className="controls">
          <div className="control-group">
            <button
              className="btn btn-primary"
              onClick={onOptimize}
              disabled={stops.length < 3}
              title="Optimize route for shortest distance"
            >
              <Sparkles size={16} />
              Optimize
            </button>
            <button
              className="btn btn-secondary"
              onClick={onReverse}
              disabled={stops.length < 2}
              title="Reverse route order"
            >
              <ArrowUpDown size={16} />
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => onShowRouteChange(!showRoute)}
              title="Toggle route visibility"
            >
              {showRoute ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>

          <div className="control-group">
            <button
              className="btn btn-success"
              onClick={() => setShowSaveDialog(true)}
              disabled={stops.length === 0}
              title="Save trip"
            >
              <Save size={16} />
              Save
            </button>
            <button
              className="btn btn-info"
              onClick={() => setShowSavedTrips(!showSavedTrips)}
              title="View saved trips"
            >
              <Clock size={16} />
              {savedTrips.length > 0 && <span className="badge">{savedTrips.length}</span>}
            </button>
          </div>

          <div className="control-group">
            <button
              className="btn btn-secondary"
              onClick={onExportTrip}
              disabled={stops.length === 0}
              title="Export trip as JSON"
            >
              <Download size={16} />
              Export
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => fileInputRef.current?.click()}
              title="Import trip from JSON"
            >
              <Upload size={16} />
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </div>
          
          <button
            className="btn btn-danger"
            onClick={onClearAll}
            disabled={stops.length === 0}
          >
            <Trash2 size={16} />
            Clear All
          </button>

          <div className="toggle-group">
            <button
              className={`toggle-btn ${routeMode === 'driving' ? 'active' : ''}`}
              onClick={() => onRouteModeChange('driving')}
            >
              <Car size={14} style={{ display: 'inline', marginRight: '4px' }} />
              Drive
            </button>
            <button
              className={`toggle-btn ${routeMode === 'cycling' ? 'active' : ''}`}
              onClick={() => onRouteModeChange('cycling')}
            >
              <Bike size={14} style={{ display: 'inline', marginRight: '4px' }} />
              Bike
            </button>
            <button
              className={`toggle-btn ${routeMode === 'walking' ? 'active' : ''}`}
              onClick={() => onRouteModeChange('walking')}
            >
              <Footprints size={14} style={{ display: 'inline', marginRight: '4px' }} />
              Walk
            </button>
          </div>
        </div>
      </div>

      <div className="stops-list">
        {showSaveDialog && (
          <div className="save-dialog">
            <h3>Save Trip</h3>
            <input
              type="text"
              placeholder="Enter trip name..."
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveTrip()}
              autoFocus
            />
            <div className="dialog-actions">
              <button className="btn btn-primary" onClick={handleSaveTrip}>
                Save
              </button>
              <button className="btn btn-secondary" onClick={() => setShowSaveDialog(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {showSavedTrips && (
          <SavedTrips
            trips={savedTrips}
            onLoad={onLoadTrip}
            onDelete={onDeleteTrip}
            onClose={() => setShowSavedTrips(false)}
          />
        )}

        {stops.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🗺️</div>
            <p className="empty-text">
              No stops added yet.<br />
              Click on the map to start planning your journey!
            </p>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={stops.map(s => s.id)}
              strategy={verticalListSortingStrategy}
            >
              {stops.map((stop, index) => (
                <StopItem
                  key={stop.id}
                  stop={stop}
                  index={index}
                  onRemove={onRemoveStop}
                  onUpdate={onUpdateStop}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

      {stops.length > 0 && (
        <div className="stats-panel">
          <div className="stats-title">📊 Trip Statistics</div>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Total Stops</div>
              <div className="stat-value">{stops.length}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Distance</div>
              <div className="stat-value">{stats.distance} km</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Est. Time</div>
              <div className="stat-value">{stats.time}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Mode</div>
              <div className="stat-value">
                {routeMode === 'driving' && '🚗'}
                {routeMode === 'cycling' && '🚴'}
                {routeMode === 'walking' && '🚶'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar
