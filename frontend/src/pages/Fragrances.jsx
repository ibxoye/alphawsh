import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { fragrances } from '../mock';

export const Fragrances = () => {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 className="page-title">FRAGRANCE LINEUP</h1>
        <p className="page-subtitle">
          Two bold scents designed for the modern man. Choose your signature or alternate between both.
        </p>
      </section>

      <section className="fragrances-section">
        {fragrances.map((fragrance, index) => (
          <div 
            key={fragrance.id} 
            className={`fragrance-detail ${index % 2 === 1 ? 'reverse' : ''}`}
          >
            <div className="fragrance-image-container">
              <img 
                src={fragrance.image} 
                alt={fragrance.name} 
                className="fragrance-image"
              />
            </div>

            <div className="fragrance-info">
              <div className="fragrance-badge">{fragrance.subtitle}</div>
              <h2 className="fragrance-name">{fragrance.name}</h2>
              <p className="fragrance-tagline">{fragrance.description}</p>
              <p className="fragrance-description">{fragrance.fullDescription}</p>
              
              <div className="fragrance-notes">
                <h3 className="notes-title">Scent Notes</h3>
                <div className="notes-list">
                  {fragrance.notes.map((note) => (
                    <div key={note} className="note-item">
                      <Check size={16} />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="fragrance-specs">
                <div className="spec-item">
                  <span className="spec-label">Pods per Container:</span>
                  <span className="spec-value">{fragrance.pods}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">For:</span>
                  <span className="spec-value">Men</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">GET NOTIFIED WHEN WE LAUNCH</h2>
          <p className="cta-description">
            Be among the first to experience these premium fragrances.
          </p>
          <Link to="/waitlist" className="btn-primary">
            Join the Waitlist
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};