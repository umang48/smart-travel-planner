import { useState } from 'react'
import { GripVertical, X, Edit2, Check, FileText } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import './StopItem.css'

function StopItem({ stop, index, onRemove, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(stop.name)
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState(stop.notes || '')

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(stop.id, { name: editName.trim() })
    }
    setIsEditing(false)
  }

  const handleSaveNotes = () => {
    onUpdate(stop.id, { notes })
    setShowNotes(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSave()
    } else if (e.key === 'Escape') {
      setEditName(stop.name)
      setIsEditing(false)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`stop-item ${isDragging ? 'dragging' : ''}`}
    >
      <div className="stop-number">{index + 1}</div>
      
      <div className="stop-content">
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSave}
            className="stop-input"
            autoFocus
          />
        ) : (
          <div className="stop-info">
            <div className="stop-name">
              {stop.name}
              {stop.notes && <span className="has-notes" title="Has notes">📝</span>}
            </div>
            <div className="stop-coords">
              {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
            </div>
          </div>
        )}
        
        {showNotes && (
          <div className="notes-editor">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this stop..."
              className="notes-textarea"
              rows={3}
            />
            <div className="notes-actions">
              <button className="btn-save-notes" onClick={handleSaveNotes}>
                Save Notes
              </button>
              <button className="btn-cancel-notes" onClick={() => setShowNotes(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="stop-actions">
        <button
          className="action-btn notes-btn"
          onClick={() => setShowNotes(!showNotes)}
          title="Add notes"
        >
          <FileText size={16} />
        </button>
        
        {isEditing ? (
          <button
            className="action-btn save-btn"
            onClick={handleSave}
          >
            <Check size={16} />
          </button>
        ) : (
          <button
            className="action-btn edit-btn"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 size={16} />
          </button>
        )}
        
        <button
          className="action-btn delete-btn"
          onClick={() => onRemove(stop.id)}
        >
          <X size={16} />
        </button>
        
        <div
          className="drag-handle"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={18} />
        </div>
      </div>
    </div>
  )
}

export default StopItem
