import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplet, Shield, Sparkles } from 'lucide-react';
import { fragrances } from '../mock';

export const Home = () => {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            SMELL BOLD.<br />LIVE CLEAN.
          </h1>
          <p className="hero-subtitle">
            Premium laundry detergent designed for men who demand excellence.
            Cologne-quality fragrances that make your clothes smell as bold as you live.
          </p>
          <Link to="/waitlist" className="btn-primary hero-cta">
            Be the First to Try Alpha Wash
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Droplet size={32} />
            </div>
            <h3 className="feature-title">Premium Pods</h3>
            <p className="feature-description">
              40 premium laundry pods per container. Concentrated power that cleans deep and protects fabric.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Sparkles size={32} />
            </div>
            <h3 className="feature-title">Cologne-Quality Scents</h3>
            <p className="feature-description">
              Fragrances crafted like premium cologne. Your clothes will smell bold and masculine all day.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Shield size={32} />
            </div>
            <h3 className="feature-title">Powerful Clean</h3>
            <p className="feature-description">
              Advanced formula removes tough stains while keeping colors vibrant and fabrics strong.
            </p>
          </div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="preview-section">
        <h2 className="section-title">OUR FRAGRANCES</h2>
        <div className="products-grid">
          {fragrances.map((fragrance) => (
            <div key={fragrance.id} className="product-preview-card">
              <div className="product-image-wrapper">
                <img 
                  src={fragrance.image} 
                  alt={fragrance.name} 
                  className="product-image"
                />
              </div>
              <h3 className="product-name">{fragrance.subtitle}</h3>
              <p className="product-scent">{fragrance.name}</p>
              <p className="product-description">{fragrance.description}</p>
            </div>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/fragrances" className="btn-secondary">
            Explore All Fragrances
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">READY TO UPGRADE YOUR LAUNDRY?</h2>
          <p className="cta-description">
            Join the waitlist and be the first to experience Alpha Wash when we launch.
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