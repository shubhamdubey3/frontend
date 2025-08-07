import React, { useState } from 'react';
import { Edit, Trash2, Star } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete, onRate }) => {
  const [showRating, setShowRating] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in-progress':
        return 'status-in-progress';
      case 'completed':
        return 'status-completed';
      default:
        return 'status-pending';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'in-progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return 'Pending';
    }
  };

  const handleRate = (rating) => {
    onRate(task._id, rating);
    setShowRating(false);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className="star"
          onClick={() => handleRate(i)}
          style={{ cursor: 'pointer' }}
        >
          {i <= (task.rating || 0) ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="task-item">
      <div className="task-header">
        <div style={{ flex: 1 }}>
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
            <span className={`status-badge ${getStatusColor(task.status)}`}>
              {getStatusText(task.status)}
            </span>
            <span style={{ color: '#666', fontSize: '12px' }}>
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <div className="task-actions">
          {task.rating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginRight: '12px' }}>
              <Star size={14} style={{ color: '#ffd700' }} />
              <span style={{ fontSize: '12px', color: '#666' }}>
                {task.rating}/5
              </span>
            </div>
          )}
          
          <button
            onClick={() => setShowRating(!showRating)}
            className="btn btn-secondary"
            style={{ padding: '6px 10px', fontSize: '12px' }}
          >
            <Star size={14} />
            Rate
          </button>
          
          <button
            onClick={() => onEdit(task)}
            className="btn btn-secondary"
            style={{ padding: '6px 10px', fontSize: '12px' }}
          >
            <Edit size={14} />
            Edit
          </button>
          
          <button
            onClick={() => onDelete(task._id)}
            className="btn btn-danger"
            style={{ padding: '6px 10px', fontSize: '12px' }}
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {showRating && (
        <div style={{ marginTop: '12px', padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '14px', color: '#666' }}>Rate this task:</span>
            <div className="rating-stars">
              {renderStars()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem; 