import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Shield, Zap } from 'lucide-react';
import { brandStory } from '../mock';

export const About = () => {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 className="page-title">ABOUT ALPHA WASH</h1>
        <p className="page-subtitle mission-statement">
          {brandStory.mission}
        </p>
      </section>

      <section className="about-story">
        <div className="story-content">
          <h2 className="story-title">The Alpha Standard</h2>
          <p className="story-text">{brandStory.description}</p>
          <p className="story-text">
            From the gym to the office, from date night to game day — Alpha Wash ensures your clothes carry the confidence you bring to every moment. We've engineered each pod with the same attention to detail you'd expect from a luxury cologne house.
          </p>
        </div>
      </section>

      <section className="values-section">
        <h2 className="section-title">WHAT SETS US APART</h2>
        <div className="values-grid">
          {brandStory.values.map((value, index) => {
            const icons = [Target, Shield, Zap];
            const Icon = icons[index];
            return (
              <div key={value.title} className="value-card">
                <div className="value-icon">
                  <Icon size={32} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="philosophy-section">
        <div className="philosophy-content">
          <h2 className="philosophy-title">Built for the Modern Man</h2>
          <p className="philosophy-text">
            Alpha Wash isn't just about clean clothes. It's about owning your space, commanding respect, and never compromising on quality. We believe that every detail matters — even your laundry detergent should reflect who you are and who you're becoming.
          </p>
          <p className="philosophy-text">
            This is more than detergent. This is your daily ritual upgraded. This is Alpha.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">BE PART OF THE ALPHA MOVEMENT</h2>
          <p className="cta-description">
            Join the waitlist and get exclusive early access when we launch.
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