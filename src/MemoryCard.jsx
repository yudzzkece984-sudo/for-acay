import React from 'react';
import './App.css'; // Kita gunakan CSS yang sama agar konsisten

function MemoryCard({ title, date, description, imageSrc, onBackClick }) {
  return (
    <div className="card-glass memory-card fade-in">
      <div className="card-accent"></div>
      <div className="memory-card-header">
        <div className="heart-icon small-heart">❤️</div>
        <h1>Our Memory</h1>
      </div>
      
      <div className="divider"></div>

      {imageSrc && (
        <div className="memory-image-container">
          <img src={imageSrc} alt={`Kenangan ${title}`} className="memory-image" />
        </div>
      )}

      <div className="memory-details">
        <h3>{title}</h3>
        <span className="memory-date">{date}</span>
        <p className="main-text">{description}</p>
      </div>

      <button className="btn-glow small-btn" onClick={onBackClick}>
        Kembali
      </button>
    </div>
  );
}

export default MemoryCard;