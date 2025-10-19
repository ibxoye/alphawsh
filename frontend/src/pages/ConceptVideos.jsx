import React from 'react';
import { Play } from 'lucide-react';
import { conceptVideos } from '../mock';

export const ConceptVideos = () => {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 className="page-title">CONCEPT VIDEOS</h1>
        <p className="page-subtitle">
          Watch Alpha Wash come to life. See our vision for the future of men's laundry care.
        </p>
      </section>

      <section className="videos-section">
        <div className="videos-grid">
          {conceptVideos.map((video) => (
            <div key={video.id} className="video-card">
              <div className="video-wrapper">
                <video 
                  controls 
                  className="video-player"
                  poster={video.thumbnail || undefined}
                >
                  <source src={video.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              <div className="video-info">
                <div className="video-header">
                  <h3 className="video-title">{video.title}</h3>
                  {video.date && <span className="video-date">{video.date}</span>}
                </div>
                <p className="video-description">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {conceptVideos.length === 0 && (
          <div className="no-videos">
            <Play size={64} className="no-videos-icon" />
            <p className="no-videos-text">No concept videos yet. Check back soon!</p>
          </div>
        )}
      </section>

      <section className="video-note-section">
        <div className="video-note">
          <h3 className="video-note-title">Want to See More?</h3>
          <p className="video-note-text">
            We're constantly creating new content to show you the Alpha Wash experience. 
            Follow us on social media to stay updated with the latest videos, behind-the-scenes 
            content, and exclusive previews.
          </p>
        </div>
      </section>
    </div>
  );
};
