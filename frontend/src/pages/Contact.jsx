import React, { useState } from 'react';
import { Send, Loader, CheckCircle, Instagram, Music, Youtube, Mail } from 'lucide-react';
import { socialLinks } from '../mock';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API}/contact`, {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });
      
      if (response.data.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const iconMap = {
    Instagram: Instagram,
    Music: Music,
    Youtube: Youtube
  };

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 className="page-title">GET IN TOUCH</h1>
        <p className="page-subtitle">
          Questions, collaborations, or just want to talk Alpha? We're here.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <h2 className="contact-info-title">Connect With Us</h2>
            <p className="contact-info-text">
              Have questions about Alpha Wash? Want to partner with us? Looking for wholesale opportunities? Drop us a message and we'll get back to you.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <Mail size={24} />
                <div>
                  <h3 className="contact-detail-label">Email</h3>
                  <a href="mailto:info@alphawash.com" className="contact-detail-value">
                    info@alphawash.com
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <h3 className="contact-socials-title">Follow Our Journey</h3>
              <div className="contact-social-links">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a 
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      aria-label={social.name}
                    >
                      <Icon size={24} />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            {success && (
              <div className="contact-success">
                <CheckCircle size={24} />
                <span>Message sent successfully!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="form-textarea"
                  placeholder="Tell us more..."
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
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};