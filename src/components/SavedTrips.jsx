import { X, MapPin, Calendar, Trash2 } from 'lucide-react'
import './SavedTrips.css'

function SavedTrips({ trips, onLoad, onDelete, onClose }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="saved-trips-overlay">
      <div className="saved-trips-modal">
        <div className="modal-header">
          <h3>Saved Trips</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="trips-list">
          {trips.length === 0 ? (
            <div className="no-trips">
              <MapPin size={48} />
              <p>No saved trips yet</p>
            </div>
          ) : (
            trips.map(trip => (
              <div key={trip.id} className="trip-card">
                <div className="trip-info">
                  <h4>{trip.name}</h4>
                  <div className="trip-meta">
                    <span>
                      <MapPin size={14} />
                      {trip.stops.length} stops
                    </span>
                    <span>
                      <Calendar size={14} />
                      {formatDate(trip.createdAt)}
                    </span>
                  </div>
                </div>
                <div className="trip-actions">
                  <button
                    className="btn-load"
                    onClick={() => {
                      onLoad(trip)
                      onClose()
                    }}
                  >
                    Load
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(trip.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default SavedTrips
