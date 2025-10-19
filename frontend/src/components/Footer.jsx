import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Music, Youtube, Mail } from 'lucide-react';
import { socialLinks } from '../mock';

export const Footer = () => {
  const iconMap = {
    Instagram: Instagram,
    Music: Music,
    Youtube: Youtube
  };

  return (
    <footer className="dark-footer">
      <div className="footer-content">
        <div className="footer-section">
          <img 
            src="https://customer-assets.emergentagent.com/job_clean-alpha/artifacts/of9d2c3t_IMG_1136.png" 
            alt="Alpha Wash Logo" 
            className="footer-logo"
          />
          <p className="footer-tagline">Smell Bold. Live Clean.</p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links">
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/fragrances" className="footer-link">Fragrances</Link>
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/videos" className="footer-link">Videos</Link>
            <Link to="/waitlist" className="footer-link">Join Waitlist</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="social-links">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <a 
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  <Icon size={24} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact</h4>
          <a href="mailto:info@alphawash.com" className="footer-link contact-email">
            <Mail size={18} />
            info@alphawash.com
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()} Alpha Wash. All rights reserved.
        </p>
      </div>
    </footer>
  );
};