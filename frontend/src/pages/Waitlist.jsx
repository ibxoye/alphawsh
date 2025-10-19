import React, { useState } from 'react';
import { CheckCircle, Loader } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Waitlist = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API}/waitlist`, {
        name: formData.name,
        email: formData.email
      });
      
      if (response.data.success) {
        setSuccess(true);
        setFormData({ name: '', email: '' });
      }
    } catch (err) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (success) {
    return (
      <div className="page-container">
        <section className="success-section">
          <div className="success-content">
            <CheckCircle size={64} className="success-icon" />
            <h1 className="success-title">YOU'RE ON THE LIST!</h1>
            <p className="success-message">
              Welcome to the Alpha Wash family. We'll notify you as soon as we launch.
            </p>
            <button 
              onClick={() => setSuccess(false)} 
              className="btn-secondary"
            >
              Add Another Email
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 className="page-title">JOIN THE WAITLIST</h1>
        <p className="page-subtitle">
          Be the first to know when Alpha Wash drops. Get exclusive early access and launch day deals.
        </p>
      </section>

      <section className="waitlist-section">
        <div className="waitlist-container">
          <div className="waitlist-benefits">
            <h2 className="benefits-title">What You'll Get</h2>
            <ul className="benefits-list">
              <li className="benefit-item">
                <span className="benefit-bullet">•</span>
                <span>Early access to Alpha Wash before public launch</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-bullet">•</span>
                <span>Exclusive launch day discount</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-bullet">•</span>
                <span>First look at new fragrances and products</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-bullet">•</span>
                <span>Behind-the-scenes updates and content</span>
              </li>
            </ul>
          </div>

          <div className="waitlist-form-container">
            <form onSubmit={handleSubmit} className="waitlist-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="John Alpha"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>

              {error && <p className="form-error">{error}</p>}

              <button 
                type="submit" 
                className="btn-primary form-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader size={20} className="spinner" />
                    Joining...
                  </>
                ) : (
                  'Join the Waitlist'
                )}
              </button>
            </form>

            <p className="form-note">
              We respect your privacy. No spam, just updates about Alpha Wash.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};