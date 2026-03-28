import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { initScrollReveal } from '../utils/animations.js';

export default function Landing() {
  useEffect(() => {
    // Initializing the intersection observer
    initScrollReveal();
  }, []);

  return (
    <div className="landing-page">
      <style>{`
        @keyframes float3D1 {
          0% { transform: translateY(0) rotateX(0deg) rotateY(0deg) scale(1); }
          50% { transform: translateY(-30px) rotateX(15deg) rotateY(15deg) scale(1.05); }
          100% { transform: translateY(0) rotateX(0deg) rotateY(0deg) scale(1); }
        }
        @keyframes float3D2 {
          0% { transform: translateY(0) rotateX(0deg) rotateY(0deg) scale(1); }
          50% { transform: translateY(40px) rotateX(-20deg) rotateY(-20deg) scale(0.95); }
          100% { transform: translateY(0) rotateX(0deg) rotateY(0deg) scale(1); }
        }
        .clay-blob-1 {
          position: absolute; top: 10%; left: 5%; width: 120px; height: 120px;
          background: linear-gradient(135deg, var(--clay-accent-light), var(--bg-card));
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          box-shadow: var(--shadow-sm), var(--shadow-inset-deep);
          animation: float3D1 8s ease-in-out infinite; z-index: -1;
        }
        .clay-blob-2 {
          position: absolute; bottom: 15%; right: 10%; width: 180px; height: 180px;
          background: linear-gradient(135deg, var(--rose-soft), var(--bg-card));
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          box-shadow: var(--shadow-md), var(--shadow-inset-deep);
          animation: float3D2 12s ease-in-out infinite; z-index: -1;
        }
        .clay-sphere {
          position: absolute; top: 30%; right: 15%; width: 80px; height: 80px;
          border-radius: 50%;
          background: var(--bg-card);
          box-shadow: 20px 20px 60px rgba(166, 177, 225, 0.4), -20px -20px 60px #ffffff, inset 10px 10px 20px rgba(166, 177, 225, 0.3), inset -10px -10px 20px #ffffff;
          animation: float3D1 10s ease-in-out infinite reverse; z-index: -1;
        }
        .hero {
          min-height: 80vh;
          display: flex;
          align-items: center;
          padding-top: calc(var(--nav-height) + var(--space-2xl));
          position: relative;
        }
        
        .hero-content {
          max-width: 800px;
          position: relative;
          z-index: 2;
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(224, 180, 183, 0.2);
          border-radius: var(--radius-pill);
          color: var(--rose-soft-dark);
          font-weight: 600;
          font-size: var(--fs-sm);
          margin-bottom: var(--space-xl);
          backdrop-filter: blur(4px);
        }
        
        .hero h1 {
          font-size: clamp(3rem, 6vw, 5rem);
          line-height: 1.1;
          margin-bottom: var(--space-lg);
          letter-spacing: -0.02em;
        }
        
        .hero p {
          font-size: clamp(1.1rem, 2vw, 1.25rem);
          color: var(--text-secondary);
          max-width: 600px;
          margin-bottom: var(--space-2xl);
          line-height: 1.6;
        }
        
        .hero-actions {
          display: flex;
          gap: var(--space-md);
          align-items: center;
        }
        
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
          padding: var(--space-4xl) 0;
          border-top: 1px solid rgba(224, 180, 183, 0.3);
          margin-top: var(--space-4xl);
        }
        
        .stat-card {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          text-align: center;
          transition: transform 0.3s ease;
        }
        
        .stat-card:hover { transform: translateY(-10px); }
        .stat-value {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: var(--space-xs);
          background: linear-gradient(135deg, var(--clay-accent-light), var(--blue-muted));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .stat-label { color: var(--text-secondary); font-weight: 500; }
        
        @media (max-width: 768px) {
          .hero-actions { flex-direction: column; align-items: stretch; }
          .stats-row { grid-template-columns: 1fr; }
        }
      `}</style>
      
      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <div className="hero-badge reveal">
              <span className="pulse-dot"></span>
              Join 10,000+ volunteers making a difference
            </div>
            
            <h1 className="reveal reveal-delay-1">
              Find Your Purpose.<br />
              <span style={{
                background: 'linear-gradient(135deg, var(--clay-accent-dark), var(--peach-dark))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>Change the World.</span>
            </h1>
            
            <p className="reveal reveal-delay-2">
              Connect with local NGOs, discover meaningful opportunities, and track your true impact—all in one beautiful platform.
            </p>
            
            <div className="hero-actions reveal reveal-delay-3">
              <Link to="/login" className="clay-btn clay-btn-primary" style={{padding: '16px 32px', fontSize: '1.1rem'}}>
                Start Volunteering Today
              </Link>
              <Link to="/impact" className="clay-btn clay-btn-secondary" style={{padding: '16px 32px', fontSize: '1.1rem'}}>
                See Our Impact
              </Link>
            </div>
          </div>
        </section>
        
        <section className="reveal">
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-value">500+</div>
              <div className="stat-label">Active NGOs</div>
            </div>
            <div className="stat-card reveal-delay-1">
              <div className="stat-value">50k</div>
              <div className="stat-label">Hours Volunteered</div>
            </div>
            <div className="stat-card reveal-delay-2">
              <div className="stat-value">10k+</div>
              <div className="stat-label">Lives Impacted</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
