import React from 'react';
import './LocationModal.css'; 

function LocationModal({ show, onClose }) {
  if (!show) return null; 

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h5>Your Location</h5>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>
        <input type="text" placeholder="Search a new address" />
        <div className="current-loc-box">
          <p>📍 Use My Current Location</p>
          <button className="enable-btn">Enable</button>
        </div>
      </div>
    </div>
  );
}
export default LocationModal;